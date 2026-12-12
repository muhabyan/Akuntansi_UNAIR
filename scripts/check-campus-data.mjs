import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function fingerprint() {
  const hash = createHash('sha256');
  for (const folder of ['src','public','scripts','api','lib','.github/workflows']) {
    const paths = await readdir(folder, { recursive:true, withFileTypes:true });
    for (const name of paths.filter(f=>f.isFile()).map(f=>join(f.parentPath,f.name).replaceAll('\\','/')).sort()) {
      hash.update(name).update(await readFile(name));
    }
  }
  for(const name of ['package.json','package-lock.json','index.html','vite.config.ts','tsconfig.json','vercel.json']) hash.update(await readFile(name));
  return hash.digest('hex');
}
const snapshot = await fingerprint();
const { outputFiles } = await build({
  stdin:{resolveDir:process.cwd(),loader:'ts',contents:`
    export { teachingNumber, sourceNumber } from './src/lib/meetingNumber';
    export { SEMESTERS } from './src/data/courseData';
    export { publishedMeetingCount } from './src/data/courses/readingPublication';
    export { getQuiz } from './src/data/quizzes';
    export { getFlashcards } from './src/data/flashcards/registry';
    export { getBankSoal, getBankSoalCount } from './src/data/banksoal';
    export { loadCourseContent } from './src/data/courses/courseRegistry';
    export { lessonByKey } from './src/components/concept-labs/lessons';
  `}, loader:{'.md':'text'},bundle:true,write:false,format:'esm',platform:'node',logLevel:'silent'
});
const api = await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'));
// Currency prefixes and grouping marks in the teaching material follow both
// Indonesian and English conventions. Leave algebraic examples for review.
function cents(input) {
  if (input == null || input === '') return 0;
  if (typeof input === 'number') return Math.round(input * 100);
  const text = input.trim().replace(/^(?:Rp|R\$|HKD|IDR|USD|GBP|EUR|[$\u20ac\u00a3\u00a5])\s*/i, '');
  if (!/^\d+(?:[.,]\d{3})*(?:[.,]\d{1,2})?$/.test(text)) return null;
  const decimal = text.match(/[.,](\d{1,2})$/)?.[1] ?? '';
  const value = Number(text.replace(/[.,]/g,'')) * (10 ** (2 - decimal.length));
  assert.ok(Number.isSafeInteger(value), 'Unsafe journal value ' + input);
  return value;
}
const journals = { numeric: 0, symbolic: 0 };
function auditJournals(value, code) {
  if (!value || typeof value !== 'object') return;
  if (value.kind !== 'journal' && value.kind !== 'journal-builder') {
    for (const child of Object.values(value)) auditJournals(child, code);
    return;
  }
  const entry = value.spec ?? value;
  const label = code + ' ' + (entry.title ?? entry.caption ?? 'journal');
  const money = entry.lines.map(line => [cents(line.debit), cents(line.credit)]);
  if (money.some(pair => pair.includes(null))) {
    journals.symbolic++;
    return;
  }
  const sum = side => money.reduce((total, pair) => total + pair[side], 0);
  assert.ok(sum(0) > 0, label + ' missing debit');
  assert.equal(sum(0), sum(1), label + ' unbalanced');
  journals.numeric++;
}
const rows=[],problems=[];
const priority = ['MNU108','MNK102','MNU307','AKA201','AKK203'];
for(const sem of api.SEMESTERS) for(const group of sem.groups) for(const course of group.courses){
  const code=course.code;
  if(!api.publishedMeetingCount(course))continue;
  const {readings,reviews}=await api.loadCourseContent(code);
  const quizzes=api.getQuiz(code), flash=api.getFlashcards(code), cases=await api.getBankSoal(code);
  const meetings=[...course.materiTM1_7,...course.materiTM8_14];
  const expected = Array.from({length:14}, (_,i) => i+1);
  assert.equal(course.materiTM1_7.length,7,code+' before UTS');
  assert.equal(course.materiTM8_14.length,7,code+' after UTS');
  assert.deepEqual(meetings.map(m=>api.teachingNumber(code,m.tm)),expected,code+' meeting labels');
  assert.deepEqual(Object.keys(readings).map(Number),expected.map(n=>api.sourceNumber(code,n)),code+' reading keys');
  auditJournals([readings,reviews,quizzes,cases],code);
  const labs=meetings.filter(m=>api.lessonByKey(code+'/'+m.tm));
  const count=meetings.filter(m=>readings[m.tm]?.title && readings[m.tm]?.blocks?.length).length;
  if(count!==meetings.length)problems.push(code+' reading coverage '+count+'/'+meetings.length);
  if(api.getBankSoalCount(code)!==cases.length)problems.push(code+' bank registry '+api.getBankSoalCount(code)+' vs '+cases.length);
  if(priority.includes(code)){
    const after=course.materiTM8_14;
    if(after.length!==7||!after.every(m=>api.lessonByKey(code+'/'+m.tm)))problems.push(code+' labs');
  }
  if(sem.number<=2 && (!cases.length || !quizzes.length || !flash.length || count!==14))problems.push(code+' incomplete early semester coverage');
  rows.push({semester:sem.number,code,bacaan:count,kuis:quizzes.length,kartu:flash.length,kasus:cases.length,simulasi:labs.length});
}
console.table(rows);
console.log('Journal blocks',journals);
for(const code of priority)assert.ok(rows.find(row=>row.code===code),code);
assert.deepEqual(problems,[]);
assert.equal(snapshot,await fingerprint(),'Source changed during check. Repeat verification.');
console.log('Source SHA256 '+snapshot);

const checkpoint = 'docs/campus-checkpoint.json';
const record = { source: snapshot, rows };
if (process.argv.includes('--record')) {
  await writeFile(checkpoint, JSON.stringify(record,null,2)+'\n');
  console.log('Checkpoint written. Browser results are recorded separately.');
} else if (process.argv.includes('--verify')) {
  const last = JSON.parse(await readFile(checkpoint,'utf8'));
  assert.deepEqual(record,last,'Source or data changed. Recheck affected features before accepting a new checkpoint.');
  console.log('Checkpoint matches the source and loaded registries.');
}
