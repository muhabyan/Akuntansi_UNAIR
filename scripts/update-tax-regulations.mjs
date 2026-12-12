import { readFile, writeFile } from 'node:fs/promises';
import { baseline, validTaxSnapshot } from '../lib/tax-data.mjs';
import { refreshTax } from '../lib/tax-monitor.mjs';

const [destination, previousPath] = process.argv.slice(2);
if (!destination) throw new Error('Specify output path');
const previous = previousPath ? JSON.parse(await readFile(previousPath, 'utf8')) : baseline;
if (!validTaxSnapshot(previous)) throw new Error('Invalid previous tax snapshot');
const result = await refreshTax(previous, { timeout: 25_000 });
for (const [key, row] of Object.entries(result.sources)) console.log(key, row.status, row.asOf, row.items.length);
if (!Object.values(result.sources).some(row => row.status === 'fresh')) {
  throw new Error('No source refreshed, retaining previous snapshot');
}
await writeFile(destination, JSON.stringify(result, null, 2) + '\n', 'utf8');
