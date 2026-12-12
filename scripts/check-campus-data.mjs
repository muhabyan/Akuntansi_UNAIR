import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

async function fingerprint() {
  const hash = createHash('sha256');
  for (const folder of ['src','public','scripts']) {
    const paths = await readdir(folder, { recursive:true, withFileTypes:true });
    for (const name of paths.filter(f=>f.isFile()).map(f=>join(f.parentPath,f.name).replaceAll('\\','/')).sort()) {
      hash.update(name).update(await readFile(name));
    }
  }
  for(const name of ['package.json','package-lock.json','index.html','vite.config.ts','tsconfig.json']) hash.update(await readFile(name));
  return hash.digest('hex');
}
const snapshot = await fingerprint();
const { outputFiles } = await build({
  stdin:{resolveDir:process.cwd(),loader:'ts',contents:`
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
const rows=[],problems=[];
const priority = ['MNU108','MNK102','MNU307','AKA201','AKK203'];
for(const sem of api.SEMESTERS) for(const group of sem.groups) for(const course of group.courses){
  const code=course.code;
  if(!api.publishedMeetingCount(course))continue;
  const {readings}=await api.loadCourseContent(code);
  const quizzes=api.getQuiz(code), flash=api.getFlashcards(code), cases=await api.getBankSoal(code);
  const meetings=[...course.materiTM1_7,...course.materiTM8_14];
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
