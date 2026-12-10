import assert from 'node:assert/strict';
import { build } from 'esbuild';

const wrapper = [
  "export { PJK301_READINGS } from './src/data/pjk2/pjk2Data.ts';",
  "export { SII306_READINGS } from './src/data/sia/siaReadings.ts';",
  "export { AKK202_READINGS, AKM2_REVIEW_READINGS } from './src/data/akm2/akm2Data.ts';",
  "export { getBankSoal, getBankSoalSets } from './src/data/banksoal/nonPte.ts';",
  "export { getFlashcards } from './src/data/flashcards/registry.ts';",
  "export { getQuizSets } from './src/data/quizzes/index.ts';",
  "export { SEMESTERS } from './src/data/courseData.ts';",
].join('\n');
const bundle = await build({
  stdin: { contents: wrapper, resolveDir: process.cwd(), loader: 'ts' },
  bundle: true,
  write: false,
  platform: 'node',
  format: 'esm',
});
const data = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const courses = data.SEMESTERS.flatMap(semester => semester.groups.flatMap(group => group.courses));
const amount = text => Math.round(Number((text ?? '0').replace(',', '.')) * 1000);

function assertBalanced(journal) {
  let net = 0;
  for (const line of journal.lines) {
    if (line.date) {
      assert.equal(net, 0, journal.title);
      net = 0;
    }
    assert.notEqual(Boolean(line.debit), Boolean(line.credit), line.account);
    assert.equal(line.isCredit, Boolean(line.credit), line.account);
    net += amount(line.debit) - amount(line.credit);
  }
  assert.equal(net, 0, journal.title);
}

for (const code of ['PJK301', 'SII306', 'AKK202']) {
  const course = courses.find(item => item.code === code);
  const meetings = [...course.materiTM1_7, ...course.materiTM8_14];
  const readings = data[`${code}_READINGS`];
  const quiz = data.getQuizSets(code).find(set => set.id === 'all').items;
  const cards = data.getFlashcards(code);
  const bank = data.getBankSoal(code);
  assert.equal(meetings.length, 14);
  const expected = meetings.map(item => item.tm);
  assert.deepEqual(Object.keys(readings).map(Number).filter(tm => code !== 'PJK301' || tm !== 8), expected);
  assert.equal(cards.length, course.flashcardCount);
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length);
  for (const { tm } of meetings) {
    const context = `${code} TM ${tm}`;
    const [heading, example] = readings[tm].blocks.slice(-2);
    assert.equal(heading.kind, 'h2', context);
    assert.equal(example.kind, 'example', context);
    assert.equal(example.title, '', context + ' case facts belong in the body');
    assert.equal(example.blocks[0].kind, 'p', context + ' case facts');
    assert.ok(example.blocks[0].text.trim(), context + ' case facts');
    assert.ok(example.blocks.find(block => block.kind === 'ol')?.items.length >= 2, context);
    assert.match(example.blocks.at(-1).text, /Dasar hukum|Rujukan/, context);
    if (code === 'AKK202') {
      assert.match(example.blocks.at(-1).text, /https:\/\/www\.ifrs\.org\/issued-standards\//, context + ' link to applicable standard');
    }
    example.blocks.filter(block => block.kind === 'journal').forEach(assertBalanced);
    assert.ok(quiz.some(question => question.tm === tm), context + ' quiz');
    assert.ok(cards.some(card => card.tm === tm), context + ' flashcards');
    assert.ok(bank.some(item => item.scope?.startsWith(`TM ${tm}:`)), context + ' bank');
  }
}

const akmQuiz = data.getQuizSets('AKK202');
const akmBank = data.getBankSoalSets('AKK202');
assert.match(data.AKK202_READINGS[7].title, /Liabilitas Jangka Pendek/);
assert.doesNotMatch(JSON.stringify(akmQuiz.find(set => set.id === 'uts').items.filter(item => item.tm === 7)), /Foreman|Spencer/);
assert.doesNotMatch(JSON.stringify(data.AKM2_REVIEW_READINGS.uts), /Foreman|Spencer/);
assert.match(JSON.stringify(data.AKK202_READINGS[9]), /Foreman Cleaners.*Spencer plc/s);
assert.match(JSON.stringify(akmBank.find(set => set.id === 'uas').items), /Foreman Cleaners.*Spencer plc/s);
assert.match(JSON.stringify(data.PJK301_READINGS[7]), /PMK 192\/2018.*per jenis penghasilan/s);

const purchaseCase = data.SII306_READINGS[7].blocks.at(-1).blocks;
const receivingTable = purchaseCase.find(block => block.kind === 'table');
assert.deepEqual(receivingTable.rows.map(row => Number.parseInt(row[1], 10)), [100, 90, 100]);
assert.match(purchaseCase.find(block => block.kind === 'self-check').answer[0].text, /Rp4\.750\.000.*Rp250\.000/);

const bondCase = data.AKK202_READINGS[14].blocks.at(-1).blocks;
const amortisationTable = bondCase.find(block => block.kind === 'table');
const principal = 100;
const cashCoupon = 8;
const effectiveRate = 0.10;
const round = amount => Math.round(amount * 1_000);
let opening = cashCoupon / (1 + effectiveRate) + (principal + cashCoupon) / (1 + effectiveRate) ** 2;
for (const row of amortisationTable.rows) {
  const interest = opening * effectiveRate;
  const increase = interest - cashCoupon;
  const closing = opening + increase;
  assert.deepEqual(row.slice(1).map(amount), [opening, interest, cashCoupon, increase, closing].map(round));
  opening = closing;
}
assert.equal(round(opening), round(principal));
bondCase.find(block => block.kind === 'self-check').answer.filter(block => block.kind === 'journal').forEach(assertBalanced);
console.log('PASS: 42 worked examples, balanced journals by entry, all practice modes, and corrected syllabus alignment.');
