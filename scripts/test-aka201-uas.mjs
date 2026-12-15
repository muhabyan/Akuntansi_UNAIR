import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';
import React from 'react';
import { createRoot } from 'react-dom/client';

async function bundle(entry) {
  const output = await build({entryPoints:[entry],bundle:true,write:false,platform:'node',format:'esm',logLevel:'silent'});
  return import('data:text/javascript;base64,'+Buffer.from(output.outputFiles[0].text).toString('base64'));
}
const a = await bundle('src/data/pbri/uasAssessment.ts');
const { UAS_MOCKS } = await bundle('src/data/pbri/uasMocks.ts');
const { UAS_EXPLANATIONS } = await bundle('src/data/pbri/uasExplanations.ts');
const { UAS_CORE } = await bundle('src/data/pbri/uasCore.ts');
const { UAS_WORKSHOPS } = await bundle('src/data/pbri/uasWorkshops.ts');
const { AKA201_READINGS, AKA201_REVIEW_READINGS } = await bundle('src/data/pbri/pbriData.ts');
assert.equal(a.UAS_ESSAYS.length,80);
assert.equal(a.UAS_ESSAY_BY_ID.size,80);
assert.equal(new Set(a.UAS_ESSAYS.map(x=>x.question)).size,80);
assert.deepEqual(['concept','calculation','table','case'].map(c=>a.UAS_ESSAYS.filter(x=>x.category===c).length),[25,20,20,15]);
assert.equal(a.UAS_BANK.length,80);
assert.equal(Object.keys(AKA201_READINGS).length,15);
assert.equal(AKA201_REVIEW_READINGS.uas.tm,16);
assert.match(AKA201_REVIEW_READINGS.uas.title,/Crash Course/);
assert.equal(UAS_CORE.blocks.filter(x=>/^TM\d/.test(x.title)).length,15);
assert.equal(UAS_WORKSHOPS.length,3);
assert.equal(Object.keys(UAS_EXPLANATIONS).length,80);
for (const item of a.UAS_ESSAYS) {
  const [tm, reasoning] = UAS_EXPLANATIONS[item.id];
  assert.ok(Number.isInteger(tm) && tm>=1 && tm<=15 && reasoning.length>60);
  if(item.category==='table') assert.ok(item.answer.split('\n').every(row=>row.split(' | ').length===4),item.id);
}
assert.ok(a.UAS_BANK.every(item=>/^TM \d+:/.test(item.scope)&&item.answerGuide.includes('Mengapa:')));
assert.equal(UAS_CORE.blocks.filter(x=>/^TM\d/.test(x.title)&&x.blocks.some(b=>b.kind==='h3'&&b.text==='Pahami dengan bahasa sederhana')).length,15);
assert.ok(UAS_WORKSHOPS.every(x=>x.blocks.find(b=>b.kind==='solution-reveal').blocks.some(b=>b.kind==='h3'&&b.text==='Contoh jawaban essay siap tulis')));

assert.equal(UAS_MOCKS.length,10);
assert.equal(new Set(UAS_MOCKS.flatMap(m=>m.ids)).size,50);
for (const mock of UAS_MOCKS) {
  const q=mock.ids.map(id=>a.UAS_ESSAY_BY_ID.get(id));
  assert.equal(q.reduce((sum,x)=>sum+x.points,0),100);
  assert.deepEqual(q[4].parts.map(x=>x.points),[10,15,20,15]);
  assert.equal(mock.minutes,110);
}
assert.equal(a.auditRiskResult(5,80,50),12.5);
assert.equal(a.auditRiskResult(5,80,80).toFixed(4),'7.8125');
assert.equal(a.auditRiskResult(5,0,50),null);
assert.equal(a.auditRiskResult(NaN,80,50),null);
assert.deepEqual(a.materialityResult(900,5,75),[45,33.75]);
assert.equal(a.materialityResult(900,5,100),null);
assert.equal(a.ratioResult(7300,1000,'days'),50);
assert.equal(a.ratioResult(1000,720,'margin').toFixed(2),'28.00');
assert.equal(a.ratioResult(1000,0,'margin'),100);
assert.equal(a.ratioResult(0,10,'margin'),null);
assert.equal(a.ratioResult(1,0,'ratio'),null);
assert.equal(a.opinionResult('known',true,true),'Adverse');
assert.equal(a.opinionResult('limited',true,true),'Disclaimer');
assert.equal(a.opinionResult('known',true,false),'Qualified');
assert.equal(a.opinionResult('limited',true,false),'Qualified');
assert.match(a.opinionResult('known',false,false),/^Unmodified/);
assert.equal(a.remainingSeconds(6600000,0),6600);
assert.equal(a.remainingSeconds(1000,1001),0);
console.log('AKA201 data/contract/calculator checks passed');

const {window}=new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:'http://localhost/'});
Object.assign(globalThis,{window,document:window.document,localStorage:window.localStorage,HTMLElement:window.HTMLElement,SVGElement:window.SVGElement,Node:window.Node,Event:window.Event,MouseEvent:window.MouseEvent,getComputedStyle:window.getComputedStyle.bind(window),IS_REACT_ACT_ENVIRONMENT:true});
Object.defineProperty(globalThis,'navigator',{configurable:true,value:window.navigator});
window.confirm=()=>true;window.scrollTo=()=>{};window.HTMLElement.prototype.scrollIntoView=()=>{};
const server=await createServer({appType:'custom',logLevel:'silent',server:{middlewareMode:true,hmr:false},optimizeDeps:{noDiscovery:true}});
const root=createRoot(window.document.getElementById('root'));
const doc=window.document;
const click=async label=>{
  const el=[...doc.querySelectorAll('button')].find(e=>e.textContent.trim()===label);
  assert.ok(el,'missing button '+label);
  await React.act(async()=>el.click());
};
const body=()=>doc.body.textContent;
try{
  const {default:Practice}=await server.ssrLoadModule('/src/components/Aka201UasPractice.tsx');
  const {ALL_COURSES}=await server.ssrLoadModule('/src/data/courseData.ts');
  const course=ALL_COURSES.find(entry=>entry.course.code==='AKA201')?.course;
  assert.ok(course);
  await React.act(async()=>root.render(React.createElement(Practice,{course})));
  assert.match(body(),/80 essay/);
  const firstTable = [...doc.querySelectorAll('.essay-question-card button')].find(el=>el.textContent.includes('T01 ·'));
  assert.ok(firstTable,'T01 card');
  await React.act(async()=>firstTable.click());
  const guide=firstTable.closest('.essay-question-card').querySelector('details');
  assert.ok(guide && !guide.open);
  await React.act(async()=>{guide.open=true;});
  assert.ok(guide.querySelector('[aria-label="Model jawaban tabel"]'));
  assert.match(guide.textContent,/Mengapa jawabannya demikian/);
  const tmFilter=doc.querySelector('select[aria-label="Pertemuan"]');
  assert.ok([...tmFilter.options].some(o=>o.value==='14'));
  await React.act(async()=>{tmFilter.value='14';tmFilter.dispatchEvent(new window.Event('change',{bubbles:true}));});
  assert.ok(doc.querySelectorAll('.essay-question-card').length<80);
  await click('10 simulasi UAS');
  assert.ok(!body().includes('Model jawaban'));
  await click('Mulai ujian');
  assert.ok(doc.querySelector('[role="timer"]'));
  assert.ok(!body().includes('Model jawaban'));
  assert.equal(doc.querySelectorAll('textarea').length,5);
  await click('Akhiri dan buka pembahasan');
  assert.match(body(),/Model jawaban/);
  assert.match(body(),/Mengapa jawabannya demikian/);
  assert.ok(doc.querySelector('[aria-label="Model jawaban tabel"]'));
  assert.equal(doc.querySelectorAll('textarea[readonly]').length,5);
  assert.equal(doc.querySelectorAll('input[type="number"]').length,5);
  await click('Pilih paket lain');
  assert.ok(!body().includes('Model jawaban'));
  await click('Mulai ujian');
  // Simulate clock advancing without waiting 110 minutes.
  const now=Date.now;
  Date.now=()=>now()+111*60*1000;
  try { await React.act(async()=>{await new Promise(resolve=>setTimeout(resolve,300));}); }
  finally { Date.now=now; }
  assert.match(body(),/Waktu habis/);
  assert.match(body(),/Model jawaban/);
  await click('Alat belajar');
  assert.match(body(),/Allowable DR: 12,5%/);
  assert.match(body(),/Audit opinion decision tree/);
  console.log('AKA201 actual React DOM: exam start, answer gate, manual end, reset, automatic expiry, calculator render PASS');
}finally{
  await React.act(async()=>root.unmount());
  await server.close();
  window.close();
}
