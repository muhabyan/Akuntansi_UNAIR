// Integration test on an isolated local origin. CHROMIUM_PATH overrides the default browser.
/* global document, window, sessionStorage */
import { build } from 'esbuild';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import assert from 'node:assert/strict';

const production = { 'process.env.NODE_ENV': '"production"', 'import.meta.env.PROD': 'true' };
const options = { bundle: true, write: false, minify: true, outdir: 'out', define: production };
const workers = await Promise.all([1, 2].map(async version => {
  const manifest = [{ url: 'index.html', revision: String(version) }, { url: 'assets/quiz-' + version + '.js', revision: null }];
  const worker = await build({ ...options, entryPoints: ['src/sw.js'], define: {
    ...production, 'self.__WB_MANIFEST': JSON.stringify(manifest),
  } });
  return worker.outputFiles[0].text;
}));

const app = await build({
  ...options,
  plugins: [{
    name: 'guest-session',
    setup(build) {
      build.onLoad({ filter: /AuthContext\.tsx$/ }, () => ({ contents: 'export function useAuth() { return { user: null, loading: false }; }' }));
    },
  }],
  stdin: { resolveDir: process.cwd(), loader: 'tsx', contents: `
    import { useState } from 'react';
    import { createRoot } from 'react-dom/client';
    import PWA from './src/components/PWAPrompt';
    import Update from './src/components/UpdateNotifier';
    import Bell from './src/components/CorporateNotifications';
    import { NotificationProvider } from './src/contexts/NotificationContext';
    import { LATEST_RELEASE } from './src/data/releaseNotes';
    window.release = LATEST_RELEASE;
    function Page() {
      const [open, setOpen] = useState(false);
      return <NotificationProvider>
        <PWA />
        <Update announce={location.pathname !== '/quiz'} />
        <Bell open={open} onOpenChange={setOpen} />
      </NotificationProvider>;
    }
    createRoot(document.querySelector('main')).render(<Page />);
  ` },
  jsx: 'automatic',
});

// Execute in the test page so all assertions exercise real workers, locks and caches.
async function exercise() {
  function check(value, message) { if (!value) throw Error(message); }
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const frame = async path => {
    const result = document.createElement('iframe');
    result.src = path;
    const ready = new Promise(resolve => { result.onload = resolve; });
    document.body.append(result);
    await ready;
    return result.contentDocument;
  };
  const report = value => fetch('/api/result', { method: 'POST', body: value });
  try {
    if (sessionStorage.started) throw Error('page unexpectedly reloaded');
    sessionStorage.started = '1';
    const registration = await navigator.serviceWorker.ready;
    while (!navigator.serviceWorker.controller) await sleep(50);
    document.querySelector('input').value = 'draft answer';
    await fetch('/api/deploy');
    const changed = new Promise(resolve => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }));
    await registration.update();
    await changed;
    check(document.querySelector('input').value === 'draft answer', 'quiz interrupted');
    check((await import('/assets/quiz-1.js')).default === 1, 'retired chunk unavailable');
    const [first, second] = await Promise.all([frame('/'), frame('/course')]);
    check(first.body.dataset.version === '2', 'new navigation received stale shell');
    await sleep(3600);
    check(!document.querySelector('.release-notice'), 'notice overlapped quiz');
    const notices = [first, second].flatMap(doc => [...doc.querySelectorAll('.release-notice')]);
    check(notices.length === 1, 'expected one notice, got ' + notices.length);
    const notice = notices[0];
    check(notice.textContent.includes(window.release.version) && notice.textContent.includes(window.release.headline), 'release copy missing');
    notice.querySelector('.notification-close').click();
    await sleep(100);
    check(!notice.isConnected, 'dismiss failed');
    document.querySelector('.notification-trigger').click();
    await sleep(120);
    check(!document.querySelector('.notification-item, .notification-badge'), 'duplicate notice in bell');
    const historyButton = [...document.querySelectorAll('.notification-panel button')]
      .find(button => button.textContent.includes('Riwayat pembaruan'));
    historyButton.click();
    await sleep(120);
    const history = document.querySelector('dialog[open]');
    check(history?.querySelector('details') && history.textContent.includes(window.release.notes[0]), 'history missing');
    history.close();
    await fetch('/api/offline');
    const offline = await frame('/course/offline');
    check(offline.body.dataset.version === '2', 'offline navigation failed');
    await sleep(3300);
    check(!offline.querySelector('.release-notice'), 'notice repeated');
    await report('PASS');
  } catch (error) {
    await report(String(error));
  }
}

let version = 1;
let offline = false;
let finish;
const result = new Promise(resolve => { finish = resolve; });
const server = createServer((req, res) => {
  const url = req.url;
  if (process.env.DEBUG_PWA) console.log(url);
  res.setHeader('Cache-Control', 'no-store');
  if (url === '/api/result') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => { res.end(); finish(body); });
    return;
  }
  if (url === '/api/deploy') { version = 2; return res.end(); }
  if (url === '/api/offline') { offline = true; return res.end(); }
  res.setHeader('Content-Type', 'application/javascript');
  if (url === '/sw.js') return res.end(workers[version - 1]);
  if (url === '/app.js') return res.end(app.outputFiles.find(item => item.path.endsWith('.js')).text);
  if (url === '/assets/quiz-' + version + '.js') return res.end('export default ' + version);
  if (url.startsWith('/assets/')) { res.statusCode = 404; return res.end(); }
  if (offline) { res.statusCode = 503; return res.end(); }
  res.setHeader('Content-Type', 'text/html');
  res.end('<body data-version="' + version + '"><input><main></main><script src="/app.js"></script>' +
    (url === '/quiz' ? '<script>(' + exercise.toString() + ')()</script>' : ''));
});

const profile = await mkdtemp(join(tmpdir(), 'ah-pwa-'));
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const chromium = process.env.CHROMIUM_PATH ?? (process.platform === 'win32'
  ? join(process.env.ProgramFiles, 'Google', 'Chrome', 'Application', 'chrome.exe')
  : '/usr/bin/chromium');
const browser = spawn(chromium, [
  '--headless=new', '--incognito', '--no-first-run', '--disable-extensions', '--disable-gpu', '--no-sandbox',
  '--user-data-dir=' + profile, 'http://127.0.0.1:' + server.address().port + '/quiz',
], { stdio: 'ignore', windowsHide: true });
const timeout = setTimeout(() => finish('timeout'), 35000);
try {
  browser.on('error', error => finish(error.message));
  browser.once('exit', code => finish('Browser exited with code ' + code));
  assert.equal(await result, 'PASS');
  console.log('PASS: no quiz reload, retired chunk, new and offline navigations, one notice, dismissal and history');
} finally {
  clearTimeout(timeout);
  server.close();
  server.closeAllConnections();
  if (browser.pid && browser.exitCode === null) {
    const stopped = once(browser, 'exit');
    browser.kill();
    await stopped;
  }
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 250 });
}
