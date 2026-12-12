import assert from 'node:assert/strict';
import { test } from 'node:test';
import { build } from 'esbuild';
import { JSDOM } from 'jsdom';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { createRequire } from 'node:module';

test('open directory refreshes without losing filters and removes only the badge at exactly 24 hours', async t => {
  const { outputFiles } = await build({
    entryPoints: ['src/components/OpportunitiesView.tsx'], bundle: true, format: 'cjs',
    packages: 'external', jsx: 'automatic', write: false, loader: { '.css': 'empty' },
  });
  const exports = {};
  new Function('module', 'require', outputFiles[0].text)(exports, createRequire(import.meta.url));
  const View = exports.exports.default;
  const { window } = new JSDOM('<div id="root"></div>', { pretendToBeVisual: true });
  const { document } = window;
  Object.assign(globalThis, { window, document, IS_REACT_ACT_ENVIRONMENT: true });
  const t0 = Date.parse('2026-12-12T15:21:40.350Z');
  t.mock.timers.enable({ apis: ['Date', 'setInterval', 'setTimeout'], now: t0 });
  Object.assign(window, { setInterval, setTimeout, clearInterval, clearTimeout });
  const root = createRoot(document.getElementById('root'));
  t.after(() => {
    act(() => root.unmount());
    window.close();
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.IS_REACT_ACT_ENVIRONMENT;
  });
  const updatedAt = new Date(t0 - 86_400_000 + 32_123).toISOString();
  const daily = {
    id: 'daily-xyz', kind: 'beasiswa', checked: '2026-12-12', title: 'Beasiswa Uji',
    organization: 'Uji', category: 'Uji', participants: 'Mahasiswa', description: 'Deskripsi',
    requirements: ['Syarat'], preparation: ['Berkas'], source: 'https://example.org/',
    registration: { opens: '', closes: '2026-12-13' }, updatedAt,
  };
  const campus = { kind: 'beasiswa', url: 'https://feb.unair.ac.id/beasiswa/uji/', title: 'Beasiswa Kampus', updatedAt };
  let payload = { items: [] };
  t.mock.method(globalThis, 'fetch', async () => ({ ok: !!payload, json: async () => payload }));
  await act(async () => root.render(createElement(View)));
  const filter = document.querySelector('[aria-labelledby="opportunity-kind-label"]');
  await act(async () => {
    filter.value = 'beasiswa';
    filter.dispatchEvent(new window.Event('change', { bubbles: true }));
  });
  const directory = () => document.querySelector('.directory-result .opportunity-new');
  const sidebar = () => document.querySelector('.opportunity-campus-list .opportunity-new');
  assert.equal(directory(), null);
  payload = { items: [campus], listings: [daily, { ...daily, id: 'daily-bad', source: 'javascript:alert(1)', title: 'Bad URL' }] };
  await act(async () => t.mock.timers.tick(15_000));
  assert.equal(directory().textContent, 'Baru');
  assert.equal(sidebar().textContent, 'Baru');
  assert.doesNotMatch(document.body.textContent, /Bad URL/);
  assert.equal(filter.value, 'beasiswa');

  payload = null;
  await act(async () => t.mock.timers.tick(17_122));
  assert.match(document.body.textContent, /Pembaruan tertunda/);
  assert.equal(directory().textContent, 'Baru');
  assert.equal(sidebar().textContent, 'Baru');
  await act(async () => t.mock.timers.tick(1));
  assert.equal(document.querySelector('.opportunity-new'), null);
  assert.match(document.body.textContent, /Beasiswa Uji/);
  assert.match(document.body.textContent, /Beasiswa Kampus/);

  payload = { items: [{ ...campus, title: 'Beasiswa Diperbarui', updatedAt: new Date().toISOString() }], listings: [daily] };
  await act(async () => window.dispatchEvent(new window.Event('focus')));
  assert.equal(sidebar().textContent, 'Baru');
  assert.equal(directory(), null);
  assert.match(document.body.textContent, /Beasiswa Diperbarui/);
  assert.doesNotMatch(document.body.textContent, /Pembaruan tertunda/);
});
