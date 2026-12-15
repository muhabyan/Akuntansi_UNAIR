import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from 'esbuild';
import { createEnterprisePolicyBlockError, isEnterprisePolicyBlock } from './e2e-policy.mjs';

const root = process.cwd();

/** The app's own exam-session key builder, bundled from src so the test never writes the key format by hand. */
async function loadExamSessionKey() {
  const bundle = await build({
    entryPoints: [path.join(root, 'src/data/quizSession.ts')],
    bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent',
  });
  return (await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`)).getExamSessionKey;
}
const EXAM_SECONDS = 90 * 60;
const host = process.env.E2E_SERVER_HOST ?? '127.0.0.1';
const browserHost = process.env.E2E_BROWSER_HOST ?? '127.0.0.1';
// Ports come from the environment when the default is taken (e.g. E2E_CDP_PORT=9333 npm run test:e2e).
const port = Number(process.env.E2E_PREVIEW_PORT ?? 4173);
const cdpPort = Number(process.env.E2E_CDP_PORT ?? 9222);
const baseUrl = `http://${browserHost}:${port}`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function start(command, args, options = {}) {
  return spawn(command, args, { cwd: root, stdio: ['ignore', 'pipe', 'pipe'], ...options });
}
async function waitFor(url, timeout = 20000) {
  const started = Date.now();
  let lastError;
  while (Date.now() - started < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) return response;
    } catch (error) { lastError = error; }
    await sleep(200);
  }
  throw new Error(`Timeout waiting for ${url}: ${lastError ?? ''}`);
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
  }
  async open() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) reject(new Error(message.error.message));
        else resolve(message.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() { this.ws.close(); }
}

async function evaluate(cdp, expression) {
  const result = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
async function readBrowserState(cdp) {
  return evaluate(cdp, `({ url: location.href, ready: document.readyState, body: document.body?.innerText ?? '' })`);
}
function assertNoEnterprisePolicyBlock(state) {
  if (isEnterprisePolicyBlock(state)) throw createEnterprisePolicyBlockError(state);
}
async function navigate(cdp, url, timeout = 12000) {
  const navigation = await cdp.send('Page.navigate', { url });
  assertNoEnterprisePolicyBlock({ url, errorText: navigation?.errorText });
  const started = Date.now();
  let state = { url: '', ready: '', body: '' };
  while (Date.now() - started < timeout) {
    state = await readBrowserState(cdp);
    assertNoEnterprisePolicyBlock(state);
    if (state.url === url && (state.ready === 'interactive' || state.ready === 'complete')) return;
    await sleep(150);
  }
  throw new Error(`Navigation timeout: ${url}; state=${JSON.stringify({ ...state, body: state.body.slice(0, 1200) })}`);
}
async function waitText(cdp, text, timeout = 12000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    const state = await readBrowserState(cdp);
    assertNoEnterprisePolicyBlock(state);
    if (state.body.toLowerCase().includes(text.toLowerCase())) return;
    await sleep(200);
  }
  const debug = await evaluate(cdp, `({ url: location.href, ready: document.readyState, body: document.body?.innerText.slice(0, 12000), html: document.documentElement?.outerHTML.slice(0, 1200) })`);
  assertNoEnterprisePolicyBlock(debug);
  throw new Error(`Text not found: ${text}; state=${JSON.stringify(debug)}`);
}
async function clickText(cdp, text) {
  const clicked = await evaluate(cdp, `(() => { const el = [...document.querySelectorAll('button,a')].find((node) => node.textContent.trim().includes(${JSON.stringify(text)})); if (!el) return false; el.click(); return true; })()`);
  if (!clicked) throw new Error(`Clickable text not found: ${text}`);
  await sleep(500);
}
async function waitForTestId(cdp, testId, timeout = 12000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    const found = await evaluate(cdp, `Boolean(document.querySelector('[data-testid=${JSON.stringify(testId)}]'))`);
    if (found) return;
    const state = await readBrowserState(cdp);
    assertNoEnterprisePolicyBlock(state);
    await sleep(150);
  }
  throw new Error(`Test id not found: ${testId}`);
}
async function testIdState(cdp, testId) {
  return evaluate(cdp, `(() => {
    const element = document.querySelector('[data-testid=${JSON.stringify(testId)}]');
    if (!element) return null;
    return {
      text: element.textContent ?? '',
      disabled: Boolean(element.disabled),
      count: document.querySelectorAll('[data-testid=${JSON.stringify(testId)}]').length,
      value: 'value' in element ? element.value : undefined,
    };
  })()`);
}
async function selectTestId(cdp, testId, value) {
  const changed = await evaluate(cdp, `(() => {
    const element = document.querySelector('[data-testid=${JSON.stringify(testId)}]');
    if (!(element instanceof HTMLSelectElement)) return false;
    const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value')?.set;
    setter?.call(element, ${JSON.stringify(value)});
    element.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  })()`);
  if (!changed) throw new Error(`Select test id not found: ${testId}`);
  await sleep(350);
}
async function inputTestId(cdp, testId, value) {
  const changed = await evaluate(cdp, `(() => {
    const element = document.querySelector('[data-testid=${JSON.stringify(testId)}]');
    if (!(element instanceof HTMLTextAreaElement) && !(element instanceof HTMLInputElement)) return false;
    const prototype = element instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, 'value')?.set;
    setter?.call(element, ${JSON.stringify(value)});
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  })()`);
  if (!changed) throw new Error(`Input test id not found: ${testId}`);
  await sleep(350);
}
async function clickTestId(cdp, testId) {
  const clicked = await evaluate(cdp, `(() => {
    const element = document.querySelector('[data-testid=${JSON.stringify(testId)}]');
    if (!(element instanceof HTMLElement)) return false;
    element.click();
    return true;
  })()`);
  if (!clicked) throw new Error(`Clickable test id not found: ${testId}`);
  await sleep(400);
}

let preview;
let chromium;
let cdp;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'pjk201-chromium-'));
try {
  preview = start(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), 'preview', '--host', host, '--port', String(port), '--strictPort']);
  await waitFor(baseUrl);

  const malformed = await fetch(`${baseUrl}/course/%E0%A4%A`);
  if (malformed.status !== 400) throw new Error(`Malformed route status ${malformed.status}, expected 400`);

  const chromiumPath = process.env.CHROMIUM_PATH ?? (process.platform === 'win32'
    ? path.join(process.env.ProgramFiles ?? 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe')
    : '/usr/bin/chromium');
  chromium = start(chromiumPath, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage',
    '--disable-extensions', '--no-first-run', '--no-default-browser-check', '--no-proxy-server',
    `--remote-debugging-port=${cdpPort}`, `--user-data-dir=${profile}`, 'about:blank',
  ]);
  await waitFor(`http://127.0.0.1:${cdpPort}/json/version`);
  const targets = await (await waitFor(`http://127.0.0.1:${cdpPort}/json/list`)).json();
  const pageTarget = targets.find((target) => target.type === 'page' && target.url === 'about:blank')
    ?? targets.find((target) => target.type === 'page');
  if (!pageTarget?.webSocketDebuggerUrl) throw new Error('Chromium page target tidak ditemukan');
  cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
  await cdp.open();
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  if (process.env.E2E_DIAG === '1') {
    const probe = await cdp.send('Page.navigate', { url: 'data:text/html,%3Ctitle%3EAKS-probe%3C/title%3E%3Cbody%3EAKS-data-probe%3C/body%3E' });
    await sleep(700);
    const state = await readBrowserState(cdp);
    console.log('Browser data URL preflight:', JSON.stringify({ navigation: probe, state }));
  }


  const assert = (ok, message) => { if (!ok) throw new Error(message); };
  const viewport = async (width,height) => cdp.send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});
  const fit = async label => {
    const dims = await evaluate(cdp, '({w:document.documentElement.clientWidth,sw:document.documentElement.scrollWidth,body:document.body.scrollWidth})');
    console.log(label, JSON.stringify(dims));
    assert(dims.sw<=dims.w+2 && dims.body<=dims.w+2,label+' horizontal overflow');
  };
  await viewport(1440,900);
  await navigate(cdp, baseUrl+'/course/AKA201');
  await waitText(cdp,'Pengauditan');
  await evaluate(cdp,"localStorage.setItem('theme','light')");
  await navigate(cdp,baseUrl+'/course/AKA201');
  await waitText(cdp,'Bank Soal');
  const tabClicked=await evaluate(cdp,"(() => {const t=[...document.querySelectorAll('button')].find(x=>/TM\\s*(8|9)\\s*[–-]\\s*(14|15)/.test(x.textContent));if(!t)return false;t.click();return true})()");
  assert(tabClicked,'Post-UTS tab not found');
  await waitText(cdp,'Crash Course & Last-Minute Revision');
  const reviewClicked=await evaluate(cdp,"(() => {const t=[...document.querySelectorAll('h3')].find(x=>x.textContent.includes('UAS PBR I'));if(!t)return false;t.click();return true})()");
  assert(reviewClicked,'Review card not found');
  await waitText(cdp,'Workshop 3');
  await waitText(cdp,'Last-Minute Revision');
  await fit('Desktop review/light');
  await viewport(390,844);
  await sleep(400);
  await fit('Mobile review/light');
  await evaluate(cdp,"localStorage.setItem('theme','dark')");
  await navigate(cdp,baseUrl+'/course/AKA201');
  await waitText(cdp,'Bank Soal');
  for(let i=0;i<40;i++){if(await evaluate(cdp,"document.documentElement.classList.contains('dark')"))break;await sleep(150);}
  assert(await evaluate(cdp,"document.documentElement.classList.contains('dark')"),'Dark theme not applied');
  await clickText(cdp,'Bank Soal');
  await waitText(cdp,'Persiapan UAS PBR I');
  await clickText(cdp,'10 simulasi UAS');
  await waitText(cdp,'Simulasi UAS · 110 menit');
  await clickText(cdp,'Mulai ujian');
  await waitText(cdp,'Akhiri dan buka pembahasan');
  assert(await evaluate(cdp,"!!document.querySelector('[role=timer]')"),'Timer missing');
  assert(!(await evaluate(cdp,"document.body.innerText.includes('Model jawaban ·')")),'Answer leaked');
  await fit('Mobile simulator/dark');
  await evaluate(cdp,'window.confirm=()=>true');
  await clickText(cdp,'Akhiri dan buka pembahasan');
  await waitText(cdp,'Model jawaban');
  await clickText(cdp,'Alat belajar');
  await waitText(cdp,'Allowable DR');
  await fit('Mobile calculator/dark');
  await viewport(1440,900);
  await fit('Desktop calculator/dark');
  console.log('AKA201 Chromium route/review/workshops/theme/mobile overflow/exam/calculator PASS');
} catch (error) {
  if (error?.code === 'E2E_ENVIRONMENT_POLICY_BLOCK' && process.env.ALLOW_E2E_SKIP === '1') {
    console.warn('Browser E2E SKIP (explicitly allowed): Chromium dibatasi kebijakan URL enterprise.');
  } else {
    throw error;
  }
} finally {
  try { cdp?.close(); } catch {
    // Best-effort cleanup; the browser process is terminated below.
  }
  for (const child of [chromium, preview]) {
    if (child && child.exitCode === null) child.kill('SIGTERM');
  }
  await sleep(500);
  for (const child of [chromium, preview]) {
    if (child && child.exitCode === null) child.kill('SIGKILL');
  }
  await sleep(300);
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
      break;
    } catch (error) {
      if (attempt === 4) console.warn(`Cleanup warning: ${error.message}`);
      await sleep(200);
    }
  }
}
