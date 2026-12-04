const stopWords = /\b(penerima|awardees?|hasil seleksi|juara|sosialisasi|webinar|wisuda)\b/i;
const sources = [
  {
    label: 'Beasiswa FEB UNAIR',
    url: 'https://feb.unair.ac.id/category/mahasiswa/beasiswa/',
    eligible: /\b(beasiswa|scholarship|bantuan pendidikan)\b/i,
    exclude: /\b(s[23]|pascasarjana|doktoral|master degree)\b/i,
  },
  {
    label: 'Agenda HIMA S1 Akuntansi',
    url: 'https://feb.unair.ac.id/category/agenda-ormawa/agenda-hima-s1-akuntansi/',
    eligible: /\b(competition|lomba|kompetisi|olimpiade|case challenge)\b/i,
    exclude: /\b(pelantikan|penghargaan)\b/i,
  },
];

const maxPageSize = 2_000_000;
const basicEntities = { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ', ndash: '–', rsquo: '’' };

function plainText(value) {
  return value.replace(/<[^>]*>/g, ' ').replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (_, code) => {
    if (code[0] !== '#') return basicEntities[code.toLowerCase()] ?? ' ';
    const point = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return point >= 32 && point <= 0x10ffff ? String.fromCodePoint(point) : ' ';
  }).replace(/\s+/g, ' ').trim();
}

export function parseAnnouncements(html, source) {
  const cards = new Map();
  const base = new URL(source.url);
  const linksInHeadings = /<h[2-4]\b[^>]*>\s*<a\b[^>]*\bhref\s*=\s*(["'])([^"'<>]+)\1[^>]*>([\s\S]*?)<\/a>\s*<\/h[2-4]>/gi;
  const headingsInLinks = /<a\b[^>]*\bhref\s*=\s*(["'])([^"'<>]+)\1[^>]*>\s*<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>\s*<\/a>/gi;
  for (const pattern of [linksInHeadings, headingsInLinks]) {
    for (const [, , href, markup] of html.matchAll(pattern)) {
      const title = plainText(markup);
      if (title.length < 8 || title.length > 180 || !source.eligible.test(title) ||
        source.exclude.test(title) || stopWords.test(title)) continue;
      try {
        const link = new URL(href.replaceAll('&amp;', '&'), base);
        if (link.origin !== base.origin || link.username || link.password ||
          !/^\/(?:pengumuman|agenda|agenda-feb|agenda-ormawa|berita|berita-feb)\//.test(link.pathname)) continue;
        link.search = '';
        link.hash = '';
        if (!cards.has(link.href)) cards.set(link.href, { title, url: link.href, source: source.label });
        if (cards.size === 6) return [...cards.values()];
      } catch { /* Ignore malformed links. */ }
    }
  }
  return [...cards.values()];
}

async function readSource(source) {
  const result = await fetch(source.url, {
    headers: { accept: 'text/html', 'user-agent': 'AkuntansiHub/1.0 (+https://www.akuntansihub.my.id/peluang)' },
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  });
  if (!result.ok || !result.headers.get('content-type')?.includes('text/html') || !result.body) throw Error('Source response unavailable');
  const reader = result.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let html = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxPageSize) throw Error('Source exceeds size limit');
      html += decoder.decode(value, { stream: true });
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  const items = parseAnnouncements(html + decoder.decode(), source);
  if (!items.length) throw Error('Source format or inventory unavailable');
  return items;
}

export default async function opportunityAnnouncements(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).end();
  }
  const results = await Promise.allSettled(sources.map(readSource));
  const lists = results.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
  const items = [...new Map(lists.flat().map(item => [item.url, item])).values()];
  const complete = lists.length === sources.length;
  response.setHeader('Cache-Control', 'public, max-age=60');
  response.setHeader('Vercel-CDN-Cache-Control', complete
    ? 'public, s-maxage=86400, stale-while-revalidate=3600'
    : 'public, s-maxage=900, stale-while-revalidate=300');
  return response.status(lists.length ? 200 : 503).json({
    checkedAt: lists.length ? new Date().toISOString() : null,
    items,
    availableSources: lists.length,
    totalSources: sources.length,
  });
}
