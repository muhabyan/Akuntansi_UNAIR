// Shared reading frame (src/components/course/readingFrame.ts): layered readings (AKA201) and PJK301 keep their text
// clear of the floating launchers between 768 and 1375px. Prose tables stack below 1024px; numeric/comparison
// tables retain their columns. Renders the real
// CourseLayout with real course data in jsdom (which has no layout), so it checks the contract the browser relies on:
// the frame class on the reading layout, the CSS rules keyed to it, and a stacked or column-preserving view
// that keeps every header, cell and caption. A course outside the frame must not change.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const passes = [];
const failures = [];
function check(condition, label, detail = '') {
  if (condition) passes.push(label);
  else failures.push(detail ? `${label}: ${detail}` : label);
}

// --- CSS: the two inset rules exist, are keyed to the frame class and cover the agreed widths ---
const css = fs.readFileSync('src/index.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const rule = (min, max, prop) => new RegExp(String.raw`@media\s*\(min-width:\s*${min}px\)\s*and\s*\(max-width:\s*${max}px\)\s*\{\s*\.reading-layout--shared-frame\s*>\s*article\s*\{\s*${prop}:\s*3\.5rem;?\s*\}\s*\}`);
check(rule(768, 1375, 'padding-left').test(css), 'CSS: left inset 3.5rem on the frame between 768 and 1375px');
check(rule(768, 1023, 'padding-right').test(css), 'CSS: right inset 3.5rem on the frame between 768 and 1023px');
// Ink: body text, table values and card titles near-black / near-white, scoped to the frame.
const inkRule = (prefix, color) => new RegExp(String.raw`${prefix}\.reading-layout--shared-frame\s+\.reading-ink\s*,\s*${prefix}\.reading-layout--shared-frame\s+\.reading-ink\s+:is\(p,\s*li\)\s*\{\s*color:\s*${color};?\s*\}`, 'i');
check(inkRule('', '#111827').test(css), 'CSS: reading text in the frame is gray-900 in light mode');
check(inkRule(String.raw`html\.dark\s+`, '#f3f4f6').test(css), 'CSS: reading text in the frame is gray-100 in dark mode');
check(!/(^|[^-\w])\.reading-ink\s*[,{]/m.test(css.replace(/\.reading-layout--shared-frame\s+\.reading-ink/g, '')), 'CSS: the ink colour is never applied outside the frame');
check(!/:has\(\.layered-section\)\s*>\s*article\s*\{\s*padding-(left|right)/.test(css), 'CSS: the insets are no longer tied to AKA201 layered sections only');
check(/\.reading-layout--shared-frame\s+\.course-solution-surface\s+\.akbi-table-scroll\s*>\s*table\s*(,[^{]*)?\{\s*min-width:\s*max\(100%,\s*40rem\)/.test(css), 'CSS: a table in a pembahasan box in the frame may shrink to 40rem (fits at 1024px)');

let server;
let cacheDir;
let root;
const act = (callback) => globalThis.__act(callback);
try {
  cacheDir = fs.mkdtempSync(path.join(os.tmpdir(), 'reading-frame-vite-cache-'));
  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/course/PJK301' });
  const { window } = dom;
  for (const key of [
    'window', 'document', 'HTMLElement', 'SVGElement', 'Node', 'Event', 'FocusEvent', 'KeyboardEvent', 'MouseEvent', 'PopStateEvent',
    'localStorage', 'sessionStorage', 'MutationObserver', 'Element', 'HTMLButtonElement', 'HTMLAnchorElement', 'CustomEvent',
  ]) globalThis[key] = window[key];
  Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
  globalThis.getComputedStyle = window.getComputedStyle.bind(window);
  globalThis.requestAnimationFrame = (callback) => setTimeout(callback, 0);
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  class NoopObserver { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
  window.IntersectionObserver = globalThis.IntersectionObserver = NoopObserver;
  window.ResizeObserver = globalThis.ResizeObserver = NoopObserver;
  window.scrollTo = () => {};
  window.HTMLElement.prototype.scrollIntoView = () => {};
  window.matchMedia = window.matchMedia || (() => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} }));

  const { default: React, act: reactAct } = await import('react');
  const { createRoot } = await import('react-dom/client');
  globalThis.__act = reactAct;
  server = await createServer({ root: process.cwd(), cacheDir, appType: 'custom', server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true }, logLevel: 'silent' });
  const [{ default: CourseLayout }, { SEMESTERS }, { loadCourseContent }, { default: CourseBlockCard }, frame] = await Promise.all([
    server.ssrLoadModule('/src/components/course/CourseLayout.tsx'),
    server.ssrLoadModule('/src/data/courseData.ts'),
    server.ssrLoadModule('/src/data/courses/courseRegistry.ts'),
    server.ssrLoadModule('/src/components/course/CourseBlockCard.tsx'),
    server.ssrLoadModule('/src/components/course/readingFrame.ts'),
  ]);
  const courses = SEMESTERS.flatMap((semester) => semester.groups.flatMap((group) => group.courses));
  const course = (code) => courses.find((candidate) => candidate.code === code);
  const { document } = window;
  const settle = (ms = 40) => act(async () => { await new Promise((resolve) => setTimeout(resolve, ms)); });
  const waitFor = async (predicate, label, timeout = 10000) => {
    const start = Date.now();
    while (Date.now() - start < timeout) { if (predicate()) return true; await settle(); }
    failures.push(`timed out waiting for ${label}`);
    return false;
  };
  const decodeEntities = (text) => { const box = document.createElement('textarea'); box.innerHTML = text; return box.value; };
  const squash = (text) => String(text).replace(/[*_`#>|\\]/g, '').replace(/\$[^$]*\$/g, '').replace(/\s+/g, '');

  check(frame.SHARED_FRAME_COURSES.has('PJK301'), 'PJK301 opts into the shared frame');
  check(frame.usesSharedFrame({ layout: 'layered' }, 'ANY'), 'Every layered reading uses the shared frame');
  check(!frame.usesSharedFrame({}, 'SII306'), 'Other readings keep their layout');

  // --- Real course pages: prose cards or retained comparable columns ---
  const openReading = async (code, tm) => {
    if (root) await act(async () => root.unmount());
    root = createRoot(document.getElementById('root'));
    await act(async () => { root.render(React.createElement(CourseLayout, { course: course(code), initialTab: 'tm1-7', initialTm: tm, onBack() {} })); });
    return waitFor(() => Boolean(document.querySelector('.reading-document')), `${code} TM${tm} to open`);
  };
  const layoutState = () => {
    const layout = document.querySelector('.reading-layout');
    const tables = [...document.querySelectorAll('.reading-document table')];
    return {
      frame: layout?.classList.contains(frame.SHARED_FRAME_CLASS) ?? false,
      tables: tables.length,
      desktopHiddenBelowLg: tables.filter((t) => t.closest('.hidden.lg\\:block')).length,
      desktopHiddenBelowSm: tables.filter((t) => t.closest('.hidden.sm\\:block')).length,
      retainedColumns: tables.filter((t) => !t.closest('.hidden.lg\\:block, .hidden.sm\\:block') && (t.classList.contains('min-w-[520px]') || t.classList.contains('min-w-[840px]')) && t.closest('.akbi-table-scroll')).length,
      stacked: document.querySelectorAll('.layered-stacked-table').length,
      stackedHiddenFromLg: [...document.querySelectorAll('.layered-stacked-table')].filter((s) => s.closest('.lg\\:hidden')).length,
      stackedHiddenFromSm: [...document.querySelectorAll('.layered-stacked-table')].filter((s) => s.closest('.sm\\:hidden')).length,
    };
  };
  for (const [code, tm] of [['AKA201', 1], ['PJK301', 1], ['PJK301', 9], ['PJK301', 14]]) {
    if (!(await openReading(code, tm))) continue;
    await settle(80);
    const state = layoutState();
    const at = `${code} TM${tm}`;
    check(state.frame, `${at}: reading layout carries the shared frame class`);
    check(state.tables > 0 || code === 'PJK301', `${at}: has tables to check`, JSON.stringify(state));
    check(state.desktopHiddenBelowLg + state.desktopHiddenBelowSm + state.retainedColumns === state.tables, `${at}: every table has prose cards or retained columns in a local scroll region`, JSON.stringify(state));
    check(
      state.stacked === state.desktopHiddenBelowLg + state.desktopHiddenBelowSm &&
      state.desktopHiddenBelowLg === state.stackedHiddenFromLg && state.desktopHiddenBelowSm === state.stackedHiddenFromSm,
      `${at}: every responsive table has matching cards at the same breakpoint`,
      JSON.stringify(state),
    );
    // Stacked cards: labels shaped differently from values, a bolder title, values and prose marked as ink text.
    const has = (el, ...classes) => classes.every((c) => el.classList.contains(c));
    const labels = [...document.querySelectorAll('.layered-stacked-table dt')];
    const titles = [...document.querySelectorAll('.layered-stacked-table > div > dl')].map((dl) => dl.previousElementSibling);
    const values = [...document.querySelectorAll('.layered-stacked-table dd:not(.text-xs)')];
    if (state.stacked > 0) {
      check(labels.length > 0 && labels.every((el) => has(el, 'uppercase', 'text-[11px]', 'font-semibold', 'tracking-[0.08em]', 'text-gray-600')), `${at}: stacked labels are small, uppercase, letter-spaced, gray-600`, String(labels.length));
      check(titles.length > 0 && titles.every((el) => has(el, 'reading-ink', 'text-[17px]', 'font-bold')), `${at}: stacked card titles are 17px bold ink text`, String(titles.length));
      check(values.length > 0 && values.every((el) => has(el, 'reading-ink')), `${at}: stacked values are ink text`, String(values.length));
    }
    check(document.querySelectorAll('.reading-document .reading-ink').length > 20, `${at}: paragraphs, lists and callouts are marked as ink text`);
  }
  if (await openReading('SII306', 1)) {
    await settle(80);
    const state = layoutState();
    check(!state.frame && state.stacked === 0, 'SII306 (outside the frame): no frame class and no stacked tables', JSON.stringify(state));
  }

  // --- Both phone presentations keep every PJK301 header, cell and caption ---
  const pjk = await loadCourseContent('PJK301');
  const tables = [];
  const collect = (blocks, inBox) => blocks.forEach((block) => {
    if (block.kind === 'table') tables.push({ block, inBox });
    for (const nested of [block.blocks, block.answer]) if (Array.isArray(nested)) collect(nested, inBox || block.kind === 'solution-reveal');
  });
  Object.values(pjk.readings).forEach((reading) => collect(reading.blocks, false));
  check(tables.length >= 45, 'PJK301 tables found in all TMs, including rebuilt TM09-TM15', String(tables.length));
  for (const tm of [9, 10, 11, 12, 13, 14, 15]) check(pjk.readings[tm].blocks.some(block => block.kind === 'table'), `PJK301 TM${tm}: comparison table present`);
  const host = document.createElement('div');
  document.body.appendChild(host);
  const tableRoot = createRoot(host);
  let lost = 0;
  const examples = [];
  for (const { block } of tables) {
    await act(async () => {
      tableRoot.render(React.createElement(frame.SharedFrameContext.Provider, { value: true }, React.createElement(CourseBlockCard, { block, enableLegalStyling: true, enableEditorialReading: true })));
    });
    const presentation = host.querySelector('.layered-stacked-table')?.parentElement ?? host.querySelector('.course-table-card, .akk203-report-table');
    check(Boolean(presentation), 'PJK301: a complete phone presentation exists for this table');
    const text = squash(presentation?.textContent ?? '');
    for (const raw of [...block.headers, ...block.rows.flat(), block.caption ?? '']) {
      const piece = decodeEntities(raw); // e.g. &le; renders as ≤
      if (squash(piece) && !text.includes(squash(piece))) { lost += 1; if (examples.length < 3) examples.push(piece.slice(0, 50)); }
    }
  }
  check(lost === 0, 'PJK301 phone cards or retained columns keep every header, cell and caption', `${lost} missing, e.g. ${JSON.stringify(examples)}`);
  await act(async () => tableRoot.unmount());
} catch (error) {
  failures.push(`crashed: ${error?.stack ?? error}`);
} finally {
  try { if (root) await act(async () => root.unmount()); } catch { /* ignore */ }
  if (server) await server.close();
  if (cacheDir) fs.rmSync(cacheDir, { recursive: true, force: true });
}

const result = { pass: failures.length === 0, checks: passes.length + failures.length, passed: passes.length, failed: failures.length, failures };
console.log(JSON.stringify(result, null, 2));
process.exit(result.pass ? 0 : 1);
