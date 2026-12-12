import { ArrowDownRight } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { ContentBlock, Reading } from '../../types';
import { getReadingBlockId } from './ReadingOutline';
import ReadingScheduleAction from './ReadingScheduleAction';

export function studyBlockId(block: ContentBlock, index: number) {
  return getReadingBlockId(block, index) ?? `bagian-${index + 1}`;
}

export function jumpToReadingBlock(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const destination = document.getElementById(id);
  if (!destination) return;
  event.preventDefault();
  destination.focus({ preventScroll: true });
  destination.scrollIntoView({ block: 'start', behavior: 'instant' });
}

function containsStudyBlock(block: ContentBlock, kinds: ReadonlySet<ContentBlock['kind']>): boolean {
  return kinds.has(block.kind) ||
    ('blocks' in block && block.kind !== 'solution-reveal' && block.kind !== 'pendalaman' &&
      block.blocks.some(child => containsStudyBlock(child, kinds)));
}

const concepts = new Set<ContentBlock['kind']>(['h2', 'section', 'p']);
const examples = new Set<ContentBlock['kind']>(['example', 'math-example', 'journal', 'illustration', 'figure']);
const exercises = new Set<ContentBlock['kind']>([
  'self-check', 'practice-box', 'solution-reveal', 'interactive-match', 'table-fill', 'journal-builder', 't-account-builder', 'builder',
]);

export default function ReadingStudyPath({ reading, courseCode, hasDecision = false, hasLab = false, workshop }: {
  reading: Reading;
  courseCode: string;
  hasDecision?: boolean;
  hasLab?: boolean;
  workshop?: { exampleId: string; practiceId: string };
}) {
  const targets = new Map<string, string>();
  if (hasDecision) targets.set('uji-nalar', 'Uji nalar');

  function add(label: string, test: (block: ContentBlock) => boolean) {
    const index = reading.blocks.findIndex(test);
    if (index < 0) return;
    const id = studyBlockId(reading.blocks[index], index);
    const previous = targets.get(id);
    targets.set(id, previous === 'Lihat contoh' && label === 'Coba latihan' ? 'Contoh dan latihan' : previous ?? label);
  }

  add('Baca konsep', block => concepts.has(block.kind) && !(block.kind === 'section' && block.layer === 'latihan'));
  if (hasLab) targets.set('concept-lab', 'Coba simulasi');
  if (workshop) {
    targets.set(workshop.exampleId, 'Lihat contoh hitung');
    targets.set(workshop.practiceId, 'Coba latihan hitung');
  } else {
    add('Lihat contoh', block => containsStudyBlock(block, examples));
    add('Coba latihan', block => containsStudyBlock(block, exercises));
  }

  return (
    <nav className="reading-study-path" aria-label="Jalan pintas dalam materi">
      {(hasLab || targets.size > 1) && [...targets].map(([id, label]) => (
        <a key={id} href={`#${id}`} onClick={event => jumpToReadingBlock(event, id)}><ArrowDownRight size={16} aria-hidden="true" />{label}</a>
      ))}
      <ReadingScheduleAction courseCode={courseCode} tm={reading.tm} />
    </nav>
  );
}
