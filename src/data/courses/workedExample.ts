import type { ContentBlock, Reading } from '../../types';

export function workedExample(title: string, situation: string, steps: string[], source: string, journal?: ContentBlock): ContentBlock[] {
  return [
    { kind: 'h2', text: title },
    { kind: 'example', title: situation, blocks: [
      { kind: 'ol', items: steps },
      ...(journal ? [journal] : []),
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
