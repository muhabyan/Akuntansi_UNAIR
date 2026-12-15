import { CONCEPT_ESSAYS } from './uasConcept';
import { CALCULATION_ESSAYS } from './uasCalculation';
import { TABLE_ESSAYS } from './uasTable';
import { CASE_ESSAYS } from './uasCases';
import { UAS_EXPLANATIONS } from './uasExplanations';
import type { UasEssay } from './uasEssayTypes';
import type { BankSoal } from '../../types';

export const UAS_ESSAYS: UasEssay[] = [...CONCEPT_ESSAYS, ...CALCULATION_ESSAYS, ...TABLE_ESSAYS, ...CASE_ESSAYS];
export const UAS_ESSAY_BY_ID = new Map(UAS_ESSAYS.map(item => [item.id, item]));
export const UAS_BANK: BankSoal[] = UAS_ESSAYS.map(item => ({
  type: item.category === 'concept' ? 'essay' : item.category,
  question: item.id + ' · ' + item.question,
  scope: 'TM ' + UAS_EXPLANATIONS[item.id][0] + ': ' + item.topic + ' · ' + item.standard,
  difficulty: item.difficulty,
  estimatedTime: item.minutes + ' menit',
  instructions: item.parts?.map((part, index) => String.fromCharCode(97 + index) + '. ' + part.question + ' (' + part.points + ' poin)') ?? ['Jawab dengan alasan dan bukti yang relevan.'],
  rubric: [item.points + ' poin. ' + item.rubric],
  answerGuide: item.answer + '\n\nMengapa: ' + UAS_EXPLANATIONS[item.id][1] + '\n\nAlternatif: ' + item.alternative + '\nKesalahan umum: ' + item.mistake + '\nKata kunci: ' + item.keywords,
}));

export function remainingSeconds(deadline: number, now: number): number {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function auditRiskResult(ar: number, ir: number, cr: number): number | null {
  if (![ar, ir, cr].every(Number.isFinite) || ar < 0 || ar > 100 || ir <= 0 || ir > 100 || cr <= 0 || cr > 100) return null;
  return ar / 100 / (ir / 100 * cr / 100) * 100;
}
export function materialityResult(benchmark: number, percent: number, performance: number): [number, number] | null {
  if (![benchmark, percent, performance].every(Number.isFinite) || benchmark <= 0 || percent <= 0 || percent > 100 || performance <= 0 || performance >= 100) return null;
  const overall = benchmark * percent / 100;
  return [overall, overall * performance / 100];
}
export function ratioResult(numerator: number, denominator: number, mode: 'ratio' | 'days' | 'margin'): number | null {
  if (![numerator, denominator].every(Number.isFinite) || (mode === 'margin' ? numerator <= 0 || denominator < 0 : denominator <= 0 || (mode === 'days' && numerator <= 0))) return null;
  return mode === 'days' ? 365 / (numerator / denominator) : mode === 'margin' ? (numerator - denominator) / numerator * 100 : numerator / denominator;
}
export function opinionResult(evidence: 'known' | 'limited', material: boolean, pervasive: boolean): string {
  if (!material) return 'Unmodified (jika tidak ada masalah lain dan basis opini memadai)';
  if (!pervasive) return 'Qualified';
  return evidence === 'known' ? 'Adverse' : 'Disclaimer';
}
