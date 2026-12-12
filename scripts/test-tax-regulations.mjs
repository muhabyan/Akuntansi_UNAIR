import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baseline, jakartaDay, keepLatest, TAX_SOURCES, validTaxSnapshot } from '../lib/tax-data.mjs';
import { parseRegulations, refreshTax } from '../lib/tax-monitor.mjs';
import handler from '../api/tax-regulations.js';

// Minimal HTML fixtures based on the visible list and history fields of the three official pages.
const day = '2026-12-13';
const djp = (date = '27 November 2026') => [
  '<script>let template = "<h2>invalid</h2>"</script>',
  '<li><h2><a href="/id/peraturan/o0lEWpO1DZ-57-mk-ef-2-2026">Keputusan Menteri Keuangan Nomor 57/MK/EF.2/2026</a></h2>',
  '<p>TENTANG TARIF BUNGA &amp; IMBALAN BUNGA PERIODE 1 DESEMBER SAMPAI DENGAN 31 DESEMBER 2026</p>',
  '<ul><li>Keputusan Menteri Keuangan</li><li>' + date + '</li></ul>Baca Selengkapnya</li>',
  '<li><a href="/id/peraturan/nolNNpol5y-56-mk-ef-2-2026"><h2>Keputusan Menteri Keuangan Nomor 56/MK/EF.2/2026</h2></a>',
  '<p>TENTANG KURS PAJAK</p><li>Keputusan Menteri Keuangan</li><li>24 November 2026</li>Baca Selengkapnya</li>',
].join('\n');
const history = (source, stamp, id, slug) => [
  '<div>Kode</div><p>' + source + '</p><h3>Riwayat Dokumen (8)</h3>',
  '<ol><li><time>' + stamp + '</time><b>Diubah Terbaru</b><p>Dokumen ini diubah oleh</p>',
  '<a href="/dok/' + slug + '">' + id + '</a></li>',
  '<li>20 Des 2022 Mencabut Dokumen ini mencabut <a href="/dok/pp-18-tahun-2009">PP 18 TAHUN 2009</a></li></ol>',
].join('\n');
const fixtures = {
  [TAX_SOURCES.djp]: djp(),
  [TAX_SOURCES.PJK201]: history('PMK 81 TAHUN 2024', '22 Jan 2026', 'PMK 1 TAHUN 2026', 'pmk-1-tahun-2026'),
  [TAX_SOURCES.PJK301]: history('PP 55 TAHUN 2022', '22 Apr 2026', 'PP 20 TAHUN 2026', 'pp-20-tahun-2026'),
};
const html = body => new Response(body, { headers: { 'Content-Type': 'text/html; charset=UTF-8' } });
const request = async url => html(fixtures[url]);
const warn = () => {};

test('DJP uses the indexed date, not the period in the title, handles nested anchors and deduplicates numbers', () => {
  const items = parseRegulations(djp() + djp(), 'djp', day);
  assert.deepEqual(items.map(item => item.number), ['KMK 57/MK/EF.2/2026', 'KMK 56/MK/EF.2/2026']);
  assert.equal(items[0].date, '2026-11-27');
  assert.match(items[0].title, /TARIF BUNGA & IMBALAN BUNGA/);
  assert.equal(items[1].url, baseline.sources.djp.items[1].url);
});

test('JDIH keeps the direction, date and regulation number of the first relation for each course', async () => {
  const data = await refreshTax(baseline, { request, today: day, warn });
  assert.ok(validTaxSnapshot(data, day));
  assert.ok(Object.values(data.sources).every(row => row.status === 'fresh'));
  assert.equal(data.sources.PJK201.items[0].title, 'PMK 81/2024 diubah oleh PMK 1/2026');
  assert.equal(data.sources.PJK301.items[0].title, 'PP 55/2022 diubah oleh PP 20/2026');
  assert.equal(data.sources.PJK301.items[0].date, '2026-04-22');
  assert.throws(() => parseRegulations(fixtures[TAX_SOURCES.PJK201], 'PJK301', day));
});

test('reject broken pages, dates and nonofficial redirects or script URLs', () => {
  for (const source of ['blocked', djp('31 Februari 2026'), djp('30 Desember 2026'), djp().replace('/id/peraturan', '//evil.test/id/peraturan'), djp().replace('/id/peraturan', 'javascript:void(0)')]) {
    assert.throws(() => parseRegulations(source, 'djp', day));
  }
  assert.equal(jakartaDay(new Date('2026-12-12T17:00:00Z')), day);
  const invalid = structuredClone(baseline);
  invalid.sources.djp.items[0].url = 'https://www.pajak.go.id.evil.test/id/peraturan/example';
  assert.ok(!validTaxSnapshot(invalid, day));
  assert.ok(!validTaxSnapshot(baseline, '2026-12-11'));
});

test('an outage, malformed response, size limit or outdated index preserves the last known results per source', async () => {
  const prior = await refreshTax(baseline, { today: day, request, warn });
  for (const fail of [
    () => { throw new Error('timeout'); },
    () => html('No result'), () => new Response('Bad Gateway', { status: 502 }),
    () => html(djp('12 Oktober 2026')), () => html('x'.repeat(4_000_001)), () => new Response(djp()),
  ]) {
    const current = await refreshTax(prior, {
      today: '2026-12-14', warn, request: url => url === TAX_SOURCES.djp ? fail() : request(url),
    });
    assert.deepEqual(current.sources.djp, { ...prior.sources.djp, status: 'saved' });
    assert.equal(current.sources.PJK201.status, 'fresh');
    assert.equal(current.sources.PJK301.status, 'fresh');
    assert.equal(keepLatest(baseline, current).sources.PJK201.asOf, '2026-12-14');
  }
});

test('Vercel API rejects writes and independently checks all official sources on a missing archive', async t => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push(url);
    assert.equal(options.redirect, 'error');
    return fixtures[url] ? request(url) : new Response('No archive', { status: 404 });
  });
  const response = {
    headers: {}, setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; }, end() {}, json(body) { this.body = body; },
  };
  await handler({ method: 'POST' }, response);
  assert.equal(response.code, 405);
  assert.equal(calls.length, 0);
  await handler({ method: 'GET' }, response);
  assert.equal(response.code, 200);
  assert.ok(validTaxSnapshot(response.body));
  assert.equal(calls.length, 4);
  assert.ok(Object.values(response.body.sources).every(row => row.status === 'fresh'));
  await handler({ method: 'GET' }, response);
  assert.equal(calls.length, 4);
});
