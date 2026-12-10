import type { ContentBlock } from '../../types';

export const materialFormats = [
  { label: 'Data dan tabel', kinds: ['table', 'statement'] },
  { label: 'Diagram dan grafik', kinds: ['figure', 'illustration', 'chart-guide'] },
  { label: 'Rumus dan contoh hitung', kinds: ['formula', 'math-example'] },
  { label: 'Jurnal akuntansi', kinds: ['journal'] },
  { label: 'Bacaan pendalaman', kinds: ['pendalaman'] },
] as const;

export const materialFormatByKind = new Map<ContentBlock['kind'], typeof materialFormats[number]>();
for (const format of materialFormats) {
  for (const kind of format.kinds) materialFormatByKind.set(kind, format);
}

export function readingMaterialChildId(parentId: string, index: number) {
  return `${parentId}-bagian-${index + 1}`;
}
