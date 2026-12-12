import { readFile, writeFile } from 'node:fs/promises';
import { collectFeed, MAX_FEED_BYTES, validFeed } from '../lib/opportunity-feed.mjs';

const [destination, previousPath] = process.argv.slice(2);
if (!destination) throw new Error('Usage: node scripts/update-opportunity-feed.mjs <output.json> [previous.json]');

const previous = previousPath ? JSON.parse(await readFile(previousPath, 'utf8')) : null;
if (previousPath && !validFeed(previous)) throw new Error('Invalid previous snapshot, refusing to reset update times');
const { listings } = JSON.parse(await readFile(new URL('../src/data/opportunitiesDaily.json', import.meta.url), 'utf8'));
if (!Array.isArray(listings)) throw new Error('Daily listings must be an array');
const snapshot = await collectFeed(previous, { listings });
if (!validFeed(snapshot)) throw new Error('Snapshot validation failed');
const json = JSON.stringify(snapshot, null, 2) + '\n';
if (Buffer.byteLength(json) > MAX_FEED_BYTES) throw new Error('Snapshot exceeds the API response limit');
await writeFile(destination, json, 'utf8');
for (const source of snapshot.sources) console.log(`${source.id}: ${source.status}, ${source.items.length} announcements`);
if (!snapshot.sources.some(source => source.status === 'fresh')) {
  console.warn('No source was refreshed. The most recent verified copies are carried forward.');
}
