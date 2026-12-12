import assert from 'node:assert/strict';
import { build } from 'esbuild';

const bundle = await build({
  stdin: {
    contents: [
      "export { getQuiz, getQuizSets } from './src/data/quizzes/index';",
      "export { MANSTRAT_READINGS } from './src/data/manstrat/manstratData';",
      "export { isQuizResponseCorrect } from './src/lib/quizExamIntegrity';",
    ].join('\n'),
    resolveDir: process.cwd(), loader: 'ts',
  },
  bundle: true, write: false, platform: 'node', format: 'esm', logLevel: 'silent',
});
const data = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));
const all = data.getQuiz('MNU307');
const sets = data.getQuizSets('MNU307');
const uts = sets.find(set => set.id === 'uts').items;
const uas = sets.find(set => set.id === 'uas').items;
assert.equal(uts.length, 132);
assert.ok(uts.every(q => q.tm >= 1 && q.tm <= 7));
assert.deepEqual(sets.filter(set => set.id.startsWith('tm')).flatMap(set => set.items), uts);
assert.equal(uas.length, 42);
assert.deepEqual(all, [...uts, ...uas]);
assert.equal(new Set(all.map(q => q.id)).size, all.length);
assert.equal(new Set(uas.map(q => q.q)).size, uas.length);

// Reviewed keys use student-facing option letters. Exercise every possible selection.
const cases = [
  [9, 'TheoryBridge.com', 'B A C D AD B'],
  [10, 'H&M', 'B C A D BC C'],
  [11, 'LVMH', 'D A B AC C D'],
  [12, 'Emirates', 'C A BD D A B'],
  [13, 'Samsung Electronics', 'B D C A AB B'],
  [14, 'Alibaba Group', 'C CD A B D C'],
  [15, 'Procter & Gamble', 'A D C AD B A'],
];
for (const [tm, topic, keys] of cases) {
  const reading = data.MANSTRAT_READINGS[tm];
  const [, number, pages] = reading.ref.replaceAll('–', '-').match(/Case (\d+) \[hal\. (C\d+-C\d+)\]/);
  const group = uas.filter(q => q.tm === tm);
  assert.equal(group.length, 6);
  assert.equal(group.filter(q => q.kind === 'multi-select').length, 1);
  for (const [index, question] of group.entries()) {
    const { id, options, kind, sourceRef, sourceAnchors } = question;
    assert.ok(id.startsWith(`mnu307-uas-${tm}-`), id);
    assert.equal(question.topic, topic, id);
    assert.ok(sourceRef.includes(`MNU307 TM ${tm} `) && sourceRef.includes(`kasus ${number}, hal. ${pages}.`), id);
    assert.ok(sourceAnchors.includes(topic) && sourceAnchors.includes(question.skill), id);
    assert.ok(question.explanation.trim().length >= 100, id);
    assert.equal(options.length, 4, id);
    assert.equal(new Set(options.map(o => o.trim())).size, 4, id);
    const expected = keys.split(' ')[index];
    assert.equal(kind, expected.length === 2 ? 'multi-select' : 'mcq', id);
    for (let mask = 0; mask < 16; mask++) {
      const choices = [0, 1, 2, 3].filter(i => mask & (1 << i));
      if (kind === 'mcq' && choices.length > 1) continue;
      const letters = choices.map(i => 'ABCD'[i]).join('');
      const response = kind === 'mcq' ? { pick: choices[0] } : { multi: choices.reverse() };
      assert.equal(data.isQuizResponseCorrect(question, response), letters === expected, id + ' ' + letters);
    }
  }
}

// Recompute selected results independently, checking the answer text as well as the index.
const amounts = {
  '9-konversi': (30 / 500 * 100) + '%',
  '10-cakupan': (60 / 200 * 100) + '%',
  '11-sinergi': '€' + (2 * (8 - 2) - 5) + ' juta',
  '12-impas': (360 / (2 - 0.5) / 300 * 100) + '%',
  '12-kargo': ((25 - 10) / (80 - 20) * 100) + '%',
  '13-komponen': 'Membuat menghemat Rp' + ((46000 - 40000) * 100000 / 1e6) + ' juta',
  '14-margin': 'Turun ' + (90 / 500 * 100 - 84 / 700 * 100) + ' poin persentase',
  '15-kanibalisasi': 'Rp' + (10 * 6 - 4 * 5 - 15) + ' juta',
  '15-normalisasi': (20 + 120 - 50) + '.000 unit',
};
for (const [suffix, expected] of Object.entries(amounts)) {
  const question = uas.find(q => q.id === 'mnu307-uas-' + suffix);
  assert.equal(question.options[question.answer], expected, suffix);
}
console.log('MNU307 quiz PASS. 132 UTS, 42 UAS, 7 cases, answer keys and scoring verified.');
