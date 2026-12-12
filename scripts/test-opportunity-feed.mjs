import assert from 'node:assert/strict';
import { test } from 'node:test';
import opportunityAnnouncements from '../api/opportunity-announcements.js';
import { collectFeed, findPublicationDay, findRegistrationDeadline, parseSourceIndex, readBounded, SOURCES, validFeed } from '../lib/opportunity-feed.mjs';

const now = new Date('2026-12-10T22:17:00Z');
const [scholarship, competition] = SOURCES;
const first = 'https://feb.unair.ac.id/pengumuman/beasiswa-mahasiswa/';
const second = 'https://feb.unair.ac.id/agenda/lomba-akuntansi/';
const index = (url, title) => `<h2><a href="${url}">${title}</a></h2>`;
const detail = '<article><p>Batas akhir pendaftaran: 18 Desember 2026.</p></article>';
const html = (markup, status = 200) => new Response(markup, { status, headers: { 'content-type': 'text/html; charset=utf-8' } });

test('article links must be genuine FEB pages; reject lookalike domains and award notices', () => {
  const page = index('https://feb.unair.ac.id.evil.example/pengumuman/try', 'Beasiswa palsu') +
    index(first + '?utm_source=example', 'Beasiswa Riset &amp; Akuntansi') +
    index(first + '#main', 'Beasiswa Riset &amp; Akuntansi') +
    index('/pengumuman/pemenang/', 'Beasiswa Pengumuman Penerima');
  assert.deepEqual(parseSourceIndex(page, scholarship), [{ title: 'Beasiswa Riset & Akuntansi', url: first }]);
  assert.throws(() => parseSourceIndex('<h2>Akses sementara</h2>', scholarship));
  assert.deepEqual(parseSourceIndex(index(first, 'Wisuda Fakultas Ekonomi'), scholarship), []);
});

test('ambiguous, impossible, and unrelated dates never become deadlines', () => {
  assert.equal(findRegistrationDeadline(detail), '2026-12-18');
  assert.equal(findRegistrationDeadline('<article>Pendaftaran ditutup 31 Februari 2027.</article>'), null);
  assert.equal(findRegistrationDeadline('<article>Pengumuman dipublikasikan 18 Desember 2026.</article>'), null);
  assert.equal(findRegistrationDeadline(detail.replace('</article>', 'Pendaftaran ditutup 19 Desember 2026.</article>')), null);
  assert.equal(findRegistrationDeadline('<footer>Batas akhir pendaftaran 18 Desember 2026.</footer>'), null);
  assert.equal(findPublicationDay('<meta content="2026-12-09T10:00:00+07:00" property="article:published_time"/>'), '2026-12-09');
  assert.equal(findPublicationDay('<article><time datetime="2026-12-10">10 Desember</time></article>'), '2026-12-10');
  assert.equal(findPublicationDay(detail), null);
});

test('collect, retain snapshots per source on errors, and keep a changed deadline', async () => {
  const pages = new Map([
    [scholarship.url, index(first, 'Beasiswa Riset Akuntansi')],
    [competition.url, index(second, 'Lomba Akuntansi Nasional')],
    [first, detail],
    [second, '<article>Pengumuman lomba.</article>'],
  ]);
  const fetcher = async url => pages.has(url) ? html(pages.get(url)) : html('Not available', 503);
  const initial = await collectFeed(null, { fetcher, now });
  assert.equal(initial.checkedOn, '2026-12-11');
  assert.ok(validFeed(initial));
  assert.equal(initial.sources[0].items[0].deadline, '2026-12-18');
  assert.equal(initial.sources[1].items[0].deadline, null);
  pages.delete(scholarship.url);
  pages.set(second, detail.replace('18', '20'));
  const next = await collectFeed(initial, { fetcher, now: new Date('2026-12-11T22:17:00Z') });
  assert.ok(validFeed(next));
  assert.equal(next.sources[0].status, 'stale');
  assert.equal(next.sources[0].latestSuccess, '2026-12-11');
  assert.deepEqual(next.sources[0].items, initial.sources[0].items);
  assert.equal(next.sources[1].items[0].deadline, '2026-12-20');
});

test('bounded responses and snapshots cannot deliver unexpected links', async () => {
  await assert.rejects(() => readBounded(html('overflow'), 'text/html', 2));
  assert.equal(validFeed({ version: 1, checkedOn: '2026-12-11', sources: [null, null] }), false);
  const snapshot = {
    version: 1, checkedOn: '2026-12-11', sources: SOURCES.map(source => ({
      id: source.id, status: 'fresh', latestSuccess: '2026-12-11',
      items: [{ title: 'Fake scholarship', url: 'https://example.com/pengumuman/fake/', deadline: null }],
    })),
  };
  assert.equal(validFeed(snapshot), false);
});

test('stamp new content, keep identical or unavailable copies, and reset only edited records', async () => {
  const title = 'Beasiswa Riset Akuntansi';
  const pages = new Map([
    [scholarship.url, index(first, title)], [first, detail],
    [competition.url, index(second, 'Lomba Akuntansi Nasional')], [second, detail],
  ]);
  const fetcher = async url => pages.has(url) ? html(pages.get(url)) : html('error', 503);
  const daily = { id: 'daily-riset', title, checked: '2026-12-10', registration: { opens: '', closes: '2026-12-18' } };
  const initial = await collectFeed(null, { now, fetcher, listings: [daily] });
  assert.ok(validFeed(initial));
  const stamp = now.toISOString();
  assert.equal(initial.sources[0].items[0].updatedAt, stamp);
  assert.equal(initial.listings[0].updatedAt, stamp);

  const later = new Date('2026-12-11T22:17:10Z');
  pages.delete(first);
  const same = await collectFeed(initial, { now: later, fetcher, listings: [{
    ...daily, title: '  Beasiswa  Riset Akuntansi ', checked: '2026-12-11', registration: { closes: '2026-12-18', opens: '' },
  }] });
  assert.deepEqual(same.sources[0].items, initial.sources[0].items);
  assert.equal(same.sources[1].items[0].updatedAt, stamp);
  assert.equal(same.listings[0].updatedAt, stamp);

  pages.set(first, detail.replace('18', '19'));
  const changed = await collectFeed(same, { now: later, fetcher, listings: [{ ...daily, title: title + ' Nasional' }] });
  assert.equal(changed.sources[0].items[0].updatedAt, later.toISOString());
  assert.equal(changed.sources[1].items[0].updatedAt, stamp);
  assert.equal(changed.listings[0].updatedAt, later.toISOString());
  delete changed.sources[1].items[0].updatedAt;
  const migrated = await collectFeed(changed, { now: later, fetcher });
  assert.equal(migrated.sources[1].items[0].updatedAt, undefined);
  migrated.sources[1].items[0].updatedAt = '2026-12-11';
  assert.equal(validFeed(migrated), false);
});

test('API passes through per-item timestamps, independent of the time of the GET', async t => {
  const fetcher = async url => html(url === scholarship.url ? index(first, 'Beasiswa Akuntansi') :
    url === competition.url ? index(second, 'Lomba Akuntansi Nasional') : detail);
  const snapshot = await collectFeed(null, { fetcher, now, listings: [{ id: 'daily-abc' }] });
  t.mock.method(globalThis, 'fetch', async () => new Response(JSON.stringify(snapshot), { headers: { 'content-type': 'text/plain' } }));
  const result = await opportunityAnnouncements({ method: 'GET' }, {
    setHeader() {}, status(code) { assert.equal(code, 200); return this; }, json(data) { return data; },
  });
  assert.equal(result.items[0].updatedAt, now.toISOString());
  assert.equal(result.listings[0].updatedAt, now.toISOString());
});

