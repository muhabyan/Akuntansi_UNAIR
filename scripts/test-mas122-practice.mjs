import assert from 'node:assert/strict';
import { build } from 'esbuild';

const compiled = await build({
  stdin: {
    contents: `
      export { MAS122_QUIZ, MAS122_UAS_2024 } from './src/data/quizzes/mas122';
      export { getQuizSets } from './src/data/quizzes';
      export { getBankSoal, getBankSoalCount } from './src/data/banksoal';
    `,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
});
const { MAS122_QUIZ, MAS122_UAS_2024, getQuizSets, getBankSoal, getBankSoalCount } = await import(
  'data:text/javascript;base64,' + Buffer.from(compiled.outputFiles[0].text).toString('base64')
);

const first = MAS122_QUIZ.find(question => question.q.includes('kartu pertama merah'));
assert.equal(first?.options[first.answer], '13/51');
assert.equal((26 / 52) * (26 / 51), 13 / 51);

const production = MAS122_QUIZ.find(question => question.q.includes('merencanakan produksi'));
assert.equal(production?.options[production.answer], '100.000 putih dan 250.000 hijau');
assert.equal(Math.round(130 / 1300 * 1_000_000), 100_000);
assert.equal(Math.round(325 / 1300 * 1_000_000), 250_000);

const growth = MAS122_QUIZ.find(question => question.q.includes('hasil kumulatif sama'));
assert.equal(growth?.options[growth.answer], (100 * (Math.sqrt(1.12 * 1.14) - 1)).toFixed(2).replace('.', ',') + '%');

const prediction = MAS122_UAS_2024.find(question => question.skill === 'Prediction Interval');
const fitted = 2.169 + 1.179 * 3.5;
const margin = 2.069 * 2.143 * Math.sqrt(1 + 1 / 25 + (3.5 - 3.24) ** 2 / 58.02);
const [lower, upper] = [fitted - margin, fitted + margin].map(value => value.toFixed(2).replace('.', ','));
assert.equal(prediction?.options[prediction.answer], `${lower} sampai ${upper} juta rupiah`);

for (const group of getQuizSets('MAS122')) {
  if (group.id === 'uts' || group.id === 'uas') assert.match(group.label, new RegExp(`\\b${group.items.length} soal\\b`));
  for (const question of group.items) {
    assert.ok(question.options[question.answer]);
    assert.equal(new Set(question.options).size, question.options.length, question.q);
  }
}

const bank = await getBankSoal('MAS122');
assert.equal(bank.length, getBankSoalCount('MAS122'));
assert.deepEqual(bank.map(item => Number(item.scope?.match(/^TM (\d+):/)?.[1])), Array.from({ length: 14 }, (_, index) => index + 1));
assert.ok(bank.every(item => item.answerGuide.split('\n').length >= 3));
console.log('MAS122 PASS: corrected arithmetic and keys, quiz package labels, and guided practice for all 14 meetings.');
