/* global AbortSignal, Blob, Buffer, console, fetch, FormData, process */
// =============================================================
// api/report.js — Vercel Serverless Function proxy to Telegram Bot
// Pure JavaScript ES Module for 100% reliable Vercel Node runtime
// =============================================================

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000; // 1 minute
const RATE_LIMIT_MAX = 3; // max 3 requests per minute per IP
const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024;
const MAX_BASE64_LENGTH = 4 * Math.ceil(MAX_ATTACHMENT_BYTES / 3);
const MAX_JSON_BYTES = MAX_BASE64_LENGTH + 64 * 1024;
const TELEGRAM_TIMEOUT_MS = 8_000;

let nextCleanup = 0;

function isRateLimited(ip) {
  const now = Date.now();
  if (now >= nextCleanup) {
    for (const [key, times] of rateLimitMap) {
      if (now - times[times.length - 1] >= RATE_LIMIT_WINDOW_MS) rateLimitMap.delete(key);
    }
    nextCleanup = now + RATE_LIMIT_WINDOW_MS;
  }
  const timestamps = rateLimitMap.get(ip) ?? [];
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) return true;
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

const URGENCY_LABEL = {
  biasa: '🟢 Biasa',
  penting: '🟡 Penting',
  mendesak: '🔴 Mendesak',
};

const REPORT_TYPE_LABEL = {
  'request-materi': '📚 Minta Materi Tambahan',
  'laporkan-kesalahan': '🐛 Laporkan Kesalahan',
  'saran-perbaikan': '💡 Saran Perbaikan',
};

function readScreenshot(screenshot) {
  if (typeof screenshot !== 'string') return null;
  const prefix = /^data:image\/(png|jpeg|webp);base64,/.exec(screenshot);
  if (!prefix) return null;

  const base64 = screenshot.slice(prefix[0].length);
  const buffer = Buffer.from(base64, 'base64');
  if (buffer.length > MAX_ATTACHMENT_BYTES || buffer.toString('base64') !== base64) return null;

  const format = prefix[1];
  const signatureMatches = format === 'png' ? buffer.subarray(0, 8).toString('hex') === '89504e470d0a1a0a'
    : format === 'jpeg' ? buffer.subarray(0, 3).toString('hex') === 'ffd8ff'
    : buffer.toString('latin1', 0, 4) === 'RIFF' && buffer.toString('latin1', 8, 12) === 'WEBP';
  return signatureMatches ? { buffer, format } : null;
}

async function sendToTelegram(botToken, method, options) {
  const response = await fetch(`https://api.telegram.org/bot${botToken}/${method}`, {
    ...options,
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
  });

  if (!response.ok) {
    await response.body?.cancel();
    return false;
  }

  const result = await response.json();
  return result?.ok === true;
}

function hasSameOrigin(headers) {
  if (headers['sec-fetch-site'] === 'cross-site') return false;
  if (headers.origin === undefined) return true;
  if (typeof headers.origin !== 'string' || typeof headers.host !== 'string') return false;
  try {
    const origin = new URL(headers.origin);
    return origin.origin === headers.origin && origin.host === headers.host.toLowerCase() &&
      (origin.protocol === 'https:' || (process.env.VERCEL !== '1' && origin.protocol === 'http:'));
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!hasSameOrigin(req.headers)) {
    return res.status(403).json({ error: 'Kirim laporan dari halaman AkuntansiHub.' });
  }

  const requestSite = req.headers['sec-fetch-site'];
  if (requestSite === 'cross-site' || requestSite === 'same-site') {
    return res.status(403).json({ error: 'Buka formulir dari AkuntansiHub untuk mengirim laporan.' });
  }

  const contentType = req.headers['content-type'];
  if (typeof contentType !== 'string' || contentType.split(';', 1)[0].trim().toLowerCase() !== 'application/json') {
    return res.status(415).json({ error: 'Format laporan harus JSON.' });
  }

  if (Number(req.headers['content-length']) > MAX_JSON_BYTES ||
      (typeof req.body === 'string' && Buffer.byteLength(req.body) > MAX_JSON_BYTES)) {
    return res.status(413).json({ error: 'Ukuran laporan terlalu besar. Ukuran gambar maksimal 3 MB.' });
  }

  // Rate limiting
  const forwarded = process.env.VERCEL === '1' ? req.headers['x-vercel-forwarded-for'] : undefined;
  const ip = (typeof forwarded === 'string' && forwarded.split(',')[0].trim()) || req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(ip)) {
    res.setHeader('Retry-After', String(RATE_LIMIT_WINDOW_MS / 1000));
    return res
      .status(429)
      .json({ error: 'Terlalu banyak request. Silakan tunggu 1 menit sebelum mengirim lagi.' });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: 'Format laporan tidak terbaca.' });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Format laporan tidak terbaca.' });
  }
  const { courseCode, courseName, tm, reportType, description, urgency, screenshot } = body;
  if (typeof courseCode !== 'string' || !courseCode.trim() || courseCode.length > 40 ||
      (courseName != null && (typeof courseName !== 'string' || courseName.length > 200)) ||
      (tm != null && (!['string', 'number'].includes(typeof tm) || String(tm).length > 32)) ||
      typeof reportType !== 'string' || !Object.hasOwn(REPORT_TYPE_LABEL, reportType) ||
      typeof urgency !== 'string' || !Object.hasOwn(URGENCY_LABEL, urgency)) {
    return res.status(400).json({ error: 'Periksa mata kuliah, pertemuan, jenis laporan dan urgensi.' });
  }
  if (typeof description !== 'string' || description.trim().length < 10 || description.length > 3000) {
    return res.status(400).json({ error: 'Panjang deskripsi harus 10–3.000 karakter.' });
  }
  let attachment;
  if (screenshot != null && screenshot !== '') {
    if (typeof screenshot === 'string' && screenshot.length > MAX_BASE64_LENGTH + 24) {
      return res.status(413).json({ error: 'Ukuran gambar maksimal 3 MB.' });
    }
    attachment = readScreenshot(screenshot);
    if (!attachment) return res.status(400).json({ error: 'Pilih lampiran PNG, JPEG atau WebP yang valid.' });
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    return res.status(500).json({ error: 'Layanan laporan sedang tidak tersedia.' });
  }

  const now = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
  const text = [
    '📋 LAPORAN AKUNTANSIHUB',
    '',
    `Jenis: ${REPORT_TYPE_LABEL[reportType]}`,
    `Mata kuliah: ${courseName ? `${courseName} (${courseCode})` : courseCode}`,
    tm ? `Pertemuan: TM ${tm}` : null,
    `Urgensi: ${URGENCY_LABEL[urgency]}`,
    '',
    'Deskripsi:',
    description.trim(),
    '',
    `${now} WIB`,
  ].filter(line => line !== null).join('\n');

  try {
    const delivered = await sendToTelegram(botToken, 'sendMessage', {
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        link_preview_options: { is_disabled: true },
      }),
    });

    if (!delivered) {
      console.error('Report delivery rejected');
      return res.status(502).json({ error: 'Laporan belum terkirim. Silakan coba lagi.' });
    }
  } catch {
    console.error('Report delivery could not be confirmed');
    return res.status(502).json({ error: 'Status pengiriman laporan belum dapat dipastikan.' });
  }
  if (attachment) {
    try {
      const form = new FormData();
      form.append('chat_id', chatId);
      form.append('photo', new Blob([attachment.buffer], { type: 'image/' + attachment.format }), 'screenshot.' + attachment.format);
      form.append('caption', 'Lampiran ' + courseCode + (tm ? ' TM ' + tm : ''));
      if (!(await sendToTelegram(botToken, 'sendPhoto', { body: form }))) {
        return res.status(200).json({ success: true, message: 'Laporan teks sudah terkirim. Lampiran gambar gagal dikirim.' });
      }
    } catch {
      return res.status(200).json({ success: true, message: 'Laporan teks sudah terkirim. Status lampiran gambar belum dapat dipastikan.' });
    }
  }
  return res.status(200).json({ success: true, message: 'Laporan berhasil dikirim ke Telegram!' });
}
