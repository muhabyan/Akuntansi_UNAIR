import { FEED_URL, SOURCES, readBounded, validFeed } from '../lib/opportunity-feed.mjs';

export default async function opportunityAnnouncements(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).end();
  }

  try {
    const upstream = await fetch(FEED_URL, {
      redirect: 'error',
      signal: AbortSignal.timeout(3_000),
      headers: { accept: 'text/plain' },
    });
    const snapshot = JSON.parse(await readBounded(upstream, 'text/plain', 80_000));
    if (!validFeed(snapshot)) throw new Error('Snapshot is invalid');
    const items = new Map();
    for (const source of snapshot.sources) {
      const definition = SOURCES.find(known => known.id === source.id);
      for (const item of source.items) {
        if (!items.has(item.url) || (items.get(item.url).stale && source.status === 'fresh')) {
          items.set(item.url, { ...item, source: definition.label, kind: definition.kind, stale: source.status !== 'fresh' });
        }
      }
    }
    response.setHeader('Cache-Control', 'public, max-age=60');
    response.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=900, stale-while-revalidate=300');
    return response.status(200).json({
      checkedOn: snapshot.checkedOn,
      items: [...items.values()],
      availableSources: snapshot.sources.filter(source => source.status === 'fresh').length,
      totalSources: SOURCES.length,
    });
  } catch {
    response.setHeader('Cache-Control', 'no-store');
    return response.status(503).json({ checkedOn: null, items: [], availableSources: 0, totalSources: SOURCES.length });
  }
}
