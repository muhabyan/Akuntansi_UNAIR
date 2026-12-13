import { readFile, writeFile } from 'node:fs/promises';
import { collectFeed, validFeed } from '../lib/opportunity-feed.mjs';

const [destination, previousPath] = process.argv.slice(2);
if (!destination) throw new Error('Usage: node scripts/update-opportunity-feed.mjs <output.json> [previous.json]');

const previous = previousPath ? JSON.parse(await readFile(previousPath, 'utf8')) : null;
const snapshot = await collectFeed(previous);
if (!validFeed(snapshot)) throw new Error('Snapshot validation failed');
await writeFile(destination, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
for (const source of snapshot.sources) console.log(`${source.id}: ${source.status}, ${source.items.length} announcements`);
if (!snapshot.sources.some(source => source.status === 'fresh')) {
  console.warn('No source was refreshed. The most recent verified copies are carried forward.');
}
