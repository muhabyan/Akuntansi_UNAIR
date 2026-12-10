import { BookOpen } from 'lucide-react';
import type { ContentBlock, Reading } from '../../types';
import { stripMarkdownEscapes } from './ReadingOutline';
import { jumpToReadingBlock, studyBlockId } from './ReadingStudyPath';
import { materialFormats, materialFormatByKind, readingMaterialChildId } from './readingMaterial';
import './reading-material-index.css';

function blockTitle(block: ContentBlock): string | undefined {
  if (block.kind === 'h2' || block.kind === 'h3') return block.text;
  if (block.kind === 'figure') return block.overview?.heading ?? block.title;
  if (block.kind === 'statement') return block.spec.title;
  return 'title' in block ? block.title : undefined;
}

function indexMaterial(blocks: ContentBlock[]) {
  const groups = new Map(materialFormats.map(format => [format, new Map<string, { id: string; title: string }>()]));
  let sectionTitle = '';
  let subsectionTitle = '';

  blocks.forEach((block, index) => {
    const id = studyBlockId(block, index);
    if (block.kind === 'h2' || block.kind === 'section') {
      sectionTitle = blockTitle(block) ?? '';
      subsectionTitle = '';
    } else if (block.kind === 'h3') {
      subsectionTitle = block.text;
    }
    const context = subsectionTitle || sectionTitle;

    function visit(item: ContentBlock, target: string, indexed: boolean) {
      const isCalculationExample = item === block && item.kind === 'example' && /^(Contoh hitung|Simulasi):/i.test(context);
      const format = isCalculationExample ? materialFormatByKind.get('math-example') : materialFormatByKind.get(item.kind);
      if (format) {
        const explicitTitle = isCalculationExample ? context : blockTitle(item);
        const title = stripMarkdownEscapes(explicitTitle || context || format.label);
        const key = explicitTitle ? target : context || target;
        const group = groups.get(format)!;
        const existing = group.get(key);
        if (!existing) group.set(key, { id: target, title });
        else if (existing.title !== title && existing.id === target) {
          group.set(key, { id: target, title: stripMarkdownEscapes(block.kind === 'example' ? context || block.title : blockTitle(block) || context || format.label) });
        }
      }
      if ('blocks' in item && item.kind !== 'solution-reveal' && item.kind !== 'pendalaman') {
        const exact = indexed && (item.kind === 'section' || item.kind === 'example');
        item.blocks.forEach((child, childIndex) => visit(child, exact ? readingMaterialChildId(target, childIndex) : target, exact));
      }
      if (item.kind === 'solution-reveal') item.promptBlocks?.forEach(child => visit(child, target, false));
    }
    visit(block, id, true);
  });
  return [...groups].filter(([, entries]) => entries.size > 0);
}

export default function ReadingMaterialIndex({ reading, extraTable }: {
  reading: Reading;
  extraTable?: { id: string; title: string };
}) {
  const groups = indexMaterial(reading.blocks);
  if (extraTable) {
    const tables = groups.find(([format]) => format === materialFormats[0]);
    if (tables) tables[1].set(extraTable.id, extraTable);
    else groups.unshift([materialFormats[0], new Map([[extraTable.id, extraTable]])]);
  }
  if (!groups.length) return null;

  return <details className="reading-material-index">
    <summary><BookOpen size={17} aria-hidden="true" /> Cari berdasarkan jenis materi</summary>
    <nav aria-label="Daftar jenis materi">
      {groups.map(([format, entries]) => (
        <details key={format.label}>
          <summary>{format.label} <span aria-label={`${entries.size} bagian`}>{entries.size}</span></summary>
          <ul>
            {[...entries.values()].map(({ id, title }) => (
              <li key={id}><a href={`#${id}`} onClick={event => jumpToReadingBlock(event, id)}>{title}</a></li>
            ))}
          </ul>
        </details>
      ))}
    </nav>
  </details>;
}
