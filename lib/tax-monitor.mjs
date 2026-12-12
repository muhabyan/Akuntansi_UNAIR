/* global URL, AbortSignal, fetch, console */
import { readBounded } from './opportunity-feed.mjs';
import { baseline, jakartaDay, keepLatest, TAX_REFERENCES, TAX_SOURCES, validTaxItem, validTaxSnapshot } from './tax-data.mjs';

const months = ['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember'];
const entities = { amp: '&', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', lt: '<', gt: '>' };

function clean(html) {
  return html.replace(/<!--[\s\S]*?-->|<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ');
}

function text(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (_, key) => {
    if (key[0] !== '#') return entities[key.toLowerCase()] ?? ' ';
    const point = Number(key.slice(1).replace(/^x/i, '0x'));
    return point >= 32 && point <= 0x10ffff ? String.fromCodePoint(point) : ' ';
  }).replace(/\s+/g, ' ').trim();
}

function findDates(value) {
  const dates = [];
  for (const match of value.matchAll(/\b(\d{1,2}) ([a-z]{3,9}) (20\d\d)\b/gi)) {
    const month = months.findIndex(name => [name, name.slice(0, 3)].includes(match[2].toLowerCase()));
    if (month < 0) continue;
    dates.push({ index: match.index, date: [match[3], String(month + 1).padStart(2, '0'), match[1].padStart(2, '0')].join('-') });
  }
  return dates;
}

function documentNumber(label) {
  return label.toUpperCase().replace(/^KEPUTUSAN MENTERI KEUANGAN /, 'KMK ')
    .replace(/^PERATURAN MENTERI KEUANGAN /, 'PMK ')
    .replace(/^PERATURAN DIREKTUR JENDERAL PAJAK /, 'PER ')
    .replace(/^PERATURAN PEMERINTAH /, 'PP ').replace(/^PERATURAN PRESIDEN /, 'PERPRES ')
    .replace(/^UNDANG[- ]UNDANG /, 'UU ').replace(/\bNOMOR\s+/, '')
    .replace(/\s+TAHUN\s+/, '/').replace(/\s*\/\s*/g, '/').replace(/^PER PER-/, 'PER-')
    .replace(/[–—]/g, '-').trim();
}

function href(tag, base) {
  const raw = /\shref\s*=\s*["']([^"'<>]+)["']/i.exec(tag)?.[1];
  if (!raw) throw new Error('Tautan dokumen kosong');
  const url = new URL(raw, base);
  url.hash = '';
  url.search = '';
  return url.href;
}

function parseDjp(html) {
  // The period mentioned in a regulation title is distinct from its date in the index.
  const headings = [...html.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
  const records = new Map();
  for (const [index, heading] of headings.entries()) {
    const label = text(heading[1]);
    if (!/\d{4}/.test(label)) continue;
    const number = documentNumber(label);
    const block = html.slice(heading.index + heading[0].length, headings[index + 1]?.index).split(/Baca\s+Selengkapnya|Muat\s+lainnya/i)[0];
    const content = text(block);
    const stamp = findDates(content).at(-1);
    const title = content.slice(0, stamp?.index).replace(/^tentang\s+/i, '')
      .replace(/\s+(?:Keputusan Menteri Keuangan|Peraturan (?:Menteri Keuangan|Direktur Jenderal Pajak|Pemerintah|Presiden)|Undang-Undang)$/i, '').trim();
    const anchor = heading[1].match(/<a\b[^>]*>/i)?.[0] ??
      html.slice(Math.max(0, heading.index - 1200), heading.index).match(/<a\b[^>]*>(?:(?!<\/a>)[\s\S])*$/i)?.[0]?.split('>')[0];
    const url = href(anchor ?? '', TAX_SOURCES.djp);
    records.set(number, { number, title, date: stamp?.date, url });
  }
  return [...records.values()].sort((a, b) => b.date?.localeCompare(a.date) ?? 0).slice(0, 5);
}

function parseHistory(html, key) {
  // Only the first dated JDIH history entry is reported, preserving the verbatim direction of the relation.
  const history = html.split(/Riwayat\s+Dokumen/i)[1];
  if (!history || !documentNumber(text(html)).includes(TAX_REFERENCES[key])) throw new Error('Riwayat tidak sesuai');
  const anchor = /<a\b[^>]*>([\s\S]*?)<\/a>/gi;
  for (const match of history.matchAll(anchor)) {
    const number = documentNumber(text(match[1]));
    if (!/\d{4}/.test(number)) continue;
    const before = text(history.slice(0, match.index));
    const relation = /Dokumen ini ([a-z ]{4,55})$/i.exec(before)?.[1];
    const stamp = findDates(before)[0];
    if (!relation || !stamp) throw new Error('Relasi atau tanggal JDIH tidak ditemukan');
    return [{ number, title: TAX_REFERENCES[key] + ' ' + relation + ' ' + number, date: stamp.date, url: href(match[0], TAX_SOURCES[key]) }];
  }
  return [];
}

export function parseRegulations(raw, key, today = jakartaDay()) {
  const html = clean(raw);
  const items = key === 'djp' ? parseDjp(html) : parseHistory(html, key);
  if (!items.length || !items.every(item => validTaxItem(item, key, today))) throw new Error('Daftar peraturan tidak valid');
  return items;
}

export async function refreshTax(previous = baseline, { request = fetch, today = jakartaDay(), timeout = 6500, warn = console.warn } = {}) {
  if (!validTaxSnapshot(previous, today)) throw new Error('Salinan sebelumnya tidak valid');
  const entries = await Promise.all(Object.entries(TAX_SOURCES).map(async ([key, url]) => {
    try {
      const response = await request(url, {
        signal: AbortSignal.timeout(timeout), redirect: 'error',
        headers: { accept: 'text/html', 'accept-language': 'id-ID', 'user-agent': 'AkuntansiHub/1.0 (+https://www.akuntansihub.my.id)' },
      });
      const items = parseRegulations(await readBounded(response, 'text/html', 4_000_000), key, today);
      if (items[0].date < previous.sources[key].items[0].date) throw new Error('Indeks lebih lama dari salinan');
      return [key, { status: 'fresh', asOf: today, items }];
    } catch (error) {
      warn(key + ': ' + error.message);
      return [key, { ...previous.sources[key], status: 'saved' }];
    }
  }));
  const snapshot = keepLatest({ version: 1, checkedOn: today, sources: Object.fromEntries(entries) }, previous);
  if (!validTaxSnapshot(snapshot, today)) throw new Error('Hasil pemantauan tidak valid');
  return snapshot;
}
