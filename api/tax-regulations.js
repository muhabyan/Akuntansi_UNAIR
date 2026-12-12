/* global AbortSignal, fetch, console */
import { baseline, jakartaDay, keepLatest, validTaxSnapshot } from '../lib/tax-data.mjs';
import { refreshTax } from '../lib/tax-monitor.mjs';
import { readBounded } from '../lib/opportunity-feed.mjs';

const archive = 'https://raw.githubusercontent.com/muhabyan/Akuntansi_UNAIR/tax-regulations/snapshot.json';
let last = baseline;
let inFlight;
let expires = 0;

async function load() {
  let current = last;
  try {
    const response = await fetch(archive, { signal: AbortSignal.timeout(2000), redirect: 'error' });
    const saved = JSON.parse(await readBounded(response, 'text/plain', 80_000));
    if (validTaxSnapshot(saved)) current = keepLatest(saved, current);
  } catch {
    // A first deployment, an inaccessible archive or unavailable Actions must not block live checks.
  }
  if (current.checkedOn !== jakartaDay() || Object.values(current.sources).some(row => row.status !== 'fresh')) {
    current = await refreshTax(current);
  }
  last = current;
  expires = Date.now() + (Object.values(last.sources).every(row => row.status === 'fresh') ? 3600_000 : 600_000);
  return current;
}

export default async function taxRegulations(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return response.status(405).end();
  }
  try {
    if (Date.now() >= expires || last.checkedOn !== jakartaDay()) {
      inFlight ??= load().finally(() => { inFlight = undefined; });
      await inFlight;
    }
    const fresh = Object.values(last.sources).every(row => row.status === 'fresh');
    response.setHeader('Cache-Control', 'public, max-age=120');
    response.setHeader('Vercel-CDN-Cache-Control', 'public, s-maxage=' + (fresh ? 10800 : 600) + ', stale-while-revalidate=300');
    return response.status(200).json(last);
  } catch (error) {
    console.warn('Tax monitor unavailable', error.message);
    response.setHeader('Cache-Control', 'no-store');
    return response.status(503).json({ error: 'Pemantauan belum tersedia' });
  }
}
