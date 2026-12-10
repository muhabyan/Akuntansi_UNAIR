import type { ContentBlock, Reading } from '../../types';

export function workedExample(title: string, situation: string, steps: string[], source: string, ...exhibits: ContentBlock[]): ContentBlock[] {
  return [
    { kind: 'h2', text: title },
    { kind: 'example', title: '', blocks: [
      { kind: 'p', text: situation },
      { kind: 'h3', text: 'Pembahasan langkah demi langkah' },
      { kind: 'ol', items: steps },
      ...exhibits,
      { kind: 'p', text: source },
    ] },
  ];
}

export function addWorkedExamples(readings: Record<number, Reading>, examples: Record<number, ContentBlock[]>) {
  return Object.fromEntries(Object.entries(readings).map(([tm, reading]) => [
    Number(tm),
    examples[Number(tm)] ? { ...reading, blocks: [...reading.blocks, ...examples[Number(tm)]] } : reading,
  ]));
}
