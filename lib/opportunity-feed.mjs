export const FEED_URL = 'https://raw.githubusercontent.com/muhabyan/Akuntansi_UNAIR/opportunity-feed/snapshot.json';
export const MAX_FEED_BYTES = 512_000;

export const SOURCES = [
  {
    id: 'feb-beasiswa',
    label: 'FEB UNAIR',
    kind: 'beasiswa',
    url: 'https://feb.unair.ac.id/beasiswa/',
    include: /\b(beasiswa|scholarship|bantuan pendidikan)\b/i,
  },
  {
    id: 'hima-akuntansi',
    label: 'HIMA Akuntansi UNAIR',
    kind: 'lomba',
    url: 'https://feb.unair.ac.id/category/agenda-ormawa/agenda-hima-s1-akuntansi/',
    include: /\b(competition|lomba|kompetisi|olimpiade|case challenge|accounting challenge)\b/i,
  },
];

const febOrigin = 'https://feb.unair.ac.id';
const postPath = /^\/(?:pengumuman|agenda|agenda-feb|agenda-ormawa|berita|berita-feb|beasiswa)\/[^/]/;
const excluded = /\b(penerima|awardees?|hasil seleksi|juara|sosialisasi|webinar|wisuda|pascasarjana|doktoral|pelantikan|penghargaan)\b/i;
const entities = { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ', ndash: '-', mdash: '-', rsquo: "'" };
const months = ['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember'];
const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' });

function plainText(value) {
  return value.replace(/<[^>]*>/g, ' ').replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (_, code) => {
    if (code[0] !== '#') return entities[code.toLowerCase()] ?? ' ';
    const point = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return point >= 32 && point <= 0x10ffff ? String.fromCodePoint(point) : ' ';
  }).replace(/\s+/g, ' ').trim();
}

function officialArticle(raw) {
  try {
    const url = new URL(raw.replaceAll('&amp;', '&'), febOrigin);
    if (url.origin !== febOrigin || url.username || url.password || !postPath.test(url.pathname)) return null;
    url.search = '';
    url.hash = '';
    return url.href;
  } catch {
    return null;
  }
}

export function parseSourceIndex(html, source) {
  const headingLink = /<h[2-4]\b[^>]*>\s*<a\b[^>]*\bhref\s*=\s*(["'])([^"'<>]+)\1[^>]*>([\s\S]*?)<\/a>\s*<\/h[2-4]>/gi;
  const linkedHeading = /<a\b[^>]*\bhref\s*=\s*(["'])([^"'<>]+)\1[^>]*>\s*<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>\s*<\/a>/gi;
  const matches = [...html.matchAll(headingLink), ...html.matchAll(linkedHeading)];
  const items = new Map();
  let anyArticle = false;
  for (const [, , rawUrl, markup] of matches) {
    const url = officialArticle(rawUrl);
    const title = plainText(markup);
    if (!url || title.length < 8 || title.length > 180) continue;
    anyArticle = true;
    if (!source.include.test(title) || excluded.test(title)) continue;
    if (!items.has(url)) items.set(url, { title, url });
    if (items.size >= 5) break;
  }
  if (!anyArticle) throw new Error('Tautan artikel tidak ditemukan pada struktur halaman yang dikenal');
  return [...items.values()];
}

function validDay(day) {
  return typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
}

export function findRegistrationDeadline(html) {
  const container = /<article\b[^>]*>([\s\S]*?)<\/article>/i.exec(html)?.[1] ??
    /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1];
  if (!container) return null;
  const document = plainText(container.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' '));
  const datePattern = `(\\d{1,2})\\s+(${months.join('|')})\\s+(20\\d{2})`;
  const markers = new RegExp(`(?:batas(?:\\s+akhir)?\\s+pendaftaran|pendaftaran\\s+(?:ditutup|berakhir))\\s*[:–-]?\\s*(?:pada\\s+)?${datePattern}\\b`, 'gi');
  const dates = new Set();
  for (const [, day, month, year] of document.matchAll(markers)) {
    const iso = `${year}-${String(months.indexOf(month.toLowerCase()) + 1).padStart(2, '0')}-${day.padStart(2, '0')}`;
    if (validDay(iso)) dates.add(iso);
  }
  return dates.size === 1 ? [...dates][0] : null;
}

export function findPublicationDay(html) {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    if (!/\b(?:property|name)\s*=\s*["']article:published_time["']/i.test(tag)) continue;
    const value = /\bcontent\s*=\s*["'](\d{4}-\d{2}-\d{2})[T"']/i.exec(tag)?.[1];
    if (validDay(value)) return value;
  }
  const article = /<article\b[^>]*>([\s\S]*?)<\/article>/i.exec(html)?.[1] ??
    /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1];
  const value = /<time\b[^>]*\bdatetime\s*=\s*["'](\d{4}-\d{2}-\d{2})[T"']/i.exec(article ?? '')?.[1];
  return validDay(value) ? value : null;
}

export async function readBounded(response, mime, maxBytes) {
  if (!response.ok || !response.body || !response.headers.get('content-type')?.includes(mime)) {
    throw new Error(`Respons tidak dapat dibaca (HTTP ${response.status})`);
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let contents = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return contents + decoder.decode();
      bytes += value.byteLength;
      if (bytes > maxBytes) throw new Error('Respons melebihi batas ukuran');
      contents += decoder.decode(value, { stream: true });
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
}

function validUpdate(value, checkedOn) {
  return typeof value === 'string' && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value &&
    dayFormat.format(new Date(value)) <= checkedOn;
}

// Compare content, ignoring verification metadata, key order and incidental whitespace.
function comparable(value) {
  if (Array.isArray(value)) return value.map(comparable);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, comparable(value[key])]));
  }
  return typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : value;
}

function stamp(item, previous, updatedAt) {
  const content = ({ checked, updatedAt, publishedOn, ...fields }) => JSON.stringify(comparable(fields));
  if (!previous || content(item) !== content(previous)) return { ...item, updatedAt };
  // Legacy snapshots without a timestamp are a baseline, not a fresh batch.
  const copy = { ...item };
  if (previous.updatedAt) copy.updatedAt = previous.updatedAt;
  else delete copy.updatedAt;
  return copy;
}

export function validFeed(value) {
  if (value?.version !== 1 || !validDay(value.checkedOn) || !Array.isArray(value.sources) ||
    value.sources.length !== SOURCES.length || new Set(value.sources.map(source => source?.id)).size !== SOURCES.length) return false;
  if (value.listings !== undefined && (!Array.isArray(value.listings) ||
    !value.listings.every(item => typeof item?.id === 'string' && /^daily-[a-z0-9-]{3,90}$/.test(item.id) &&
      validUpdate(item.updatedAt, value.checkedOn)))) return false;
  return value.sources.every(source => {
    if (!source || !SOURCES.some(definition => definition.id === source.id) ||
      !['fresh', 'stale', 'unavailable'].includes(source.status) ||
      (source.latestSuccess !== null && (!validDay(source.latestSuccess) || source.latestSuccess > value.checkedOn)) ||
      (source.status === 'fresh' && source.latestSuccess !== value.checkedOn) ||
      !Array.isArray(source.items) || source.items.length > 5) return false;
    return source.items.every(item => item && typeof item.title === 'string' && item.title.length >= 8 &&
      item.title.length <= 180 && typeof item.url === 'string' && item.url === officialArticle(item.url) &&
      (item.deadline === null || validDay(item.deadline)) &&
      (item.publishedOn == null || validDay(item.publishedOn)) &&
      (item.updatedAt === undefined || validUpdate(item.updatedAt, value.checkedOn)));
  });
}

export async function collectFeed(previous, { fetcher = fetch, now = new Date(), listings } = {}) {
  const checkedOn = dayFormat.format(now);
  const getHtml = async url => {
    const response = await fetcher(url, {
      redirect: 'error',
      signal: AbortSignal.timeout(9_000),
      headers: { accept: 'text/html', 'user-agent': 'AkuntansiHub/1.0 (+https://www.akuntansihub.my.id/peluang)' },
    });
    return readBounded(response, 'text/html', 2_000_000);
  };
  const verifiedPrevious = validFeed(previous) ? previous : null;
  const sources = await Promise.all(SOURCES.map(async definition => {
    const old = verifiedPrevious?.sources.find(source => source.id === definition.id);
    try {
      const index = parseSourceIndex(await getHtml(definition.url), definition);
      const items = [];
      for (const item of index) {
        const prior = old?.items.find(entry => entry.url === item.url);
        const detail = await getHtml(item.url).catch(() => '');
        // A failed detail request must not clear a deadline or simulate an edit.
        const deadline = detail ? findRegistrationDeadline(detail) : prior?.deadline ?? null;
        const publishedOn = detail ? findPublicationDay(detail) : prior?.publishedOn ?? null;
        items.push(stamp({ ...item, deadline, publishedOn }, prior, now.toISOString()));
      }
      return { id: definition.id, status: 'fresh', latestSuccess: checkedOn, items };
    } catch (error) {
      console.warn(`${definition.id}: ${error.message}`);
      return { id: definition.id, status: old?.latestSuccess ? 'stale' : 'unavailable', latestSuccess: old?.latestSuccess ?? null, items: old?.items ?? [] };
    }
  }));
  const snapshot = { version: 1, checkedOn, sources };
  if (listings !== undefined) {
    const prior = new Map(verifiedPrevious?.listings?.map(item => [item.id, item]));
    snapshot.listings = listings.map(item => stamp(item, prior.get(item.id), now.toISOString()));
  }
  return snapshot;
}
