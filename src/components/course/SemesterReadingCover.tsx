import { useState } from 'react';
import { ArrowDown, ArrowLeft, CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import type { Reading } from '../../types';
import type { LessonCase } from '../../data/courses/semesterThreeCases';
import { CourseToolsButton } from '../StudyUtilityDock';
import { estimateLayeredReading, estimateReadingTime, isSourceOnly } from './LayeredBlocks';
import { renderText } from './MarkdownContent';
import { getReadingSubtitle } from './readingPresentation';
import { getReadingBlockId } from './ReadingOutline';
import { jumpToReadingBlock } from './ReadingStudyPath';
import { courseReferenceLinks } from '../../data/courses/referenceLinks';

export default function SemesterReadingCover({ reading, courseName, courseCode, badge, onBack }: {
  reading: Reading; courseName: string; courseCode?: string; badge: string; onBack: () => void;
}) {
  const estimate = reading.layout === 'layered' ? estimateLayeredReading : estimateReadingTime;
  const minutes = reading.coreReadingMinutes ?? estimate(reading.blocks).minutes;
  const sourceOnly = isSourceOnly(reading.intro);
  const reference = reading.ref || (sourceOnly ? reading.intro : '');
  const primarySources = courseCode ? courseReferenceLinks[courseCode] ?? [] : [];
  const objectives = reading.objectives.filter(objective => objective.trim());
  const foundationIndex = reading.blocks.findIndex(block => block.kind === 'section' && block.layer === 'fondasi');
  const foundationId = foundationIndex >= 0 ? getReadingBlockId(reading.blocks[foundationIndex], foundationIndex) : undefined;

  return <header className="semester-reading-cover academic-reading-cover">
    <div className="semester-reading-tools">
      <button type="button" onClick={onBack} aria-label={`Kembali ke daftar materi ${courseName}`}>
        <ArrowLeft size={17} aria-hidden="true" /> Daftar materi
      </button>
      <CourseToolsButton />
    </div>

    <div className="academic-reading-title">
      <p className="academic-reading-meta">
        <span>{courseName}</span><span>{badge}</span>
        <span><Clock size={14} aria-hidden="true" /> {minutes} menit baca</span>
      </p>
      <h1>{reading.title}</h1>
      {!sourceOnly && <div className="academic-reading-summary">{renderText(getReadingSubtitle(reading))}</div>}
    </div>

    {(objectives.length > 0 || reference || primarySources.length > 0 || foundationId) && (
      <div className="academic-reading-details">
        {foundationId && <a className="academic-reading-foundation" href={`#${foundationId}`} onClick={event => jumpToReadingBlock(event, foundationId)}>
          <ArrowDown size={15} aria-hidden="true" /> Mulai dari Fondasi
        </a>}
        {objectives.length > 0 && <details>
          <summary>Tujuan belajar</summary>
          <ul>{objectives.map((objective, index) => <li key={index}>{renderText(objective, { unwrapParagraph: true })}</li>)}</ul>
        </details>}
        {(reference || primarySources.length > 0) && <details className="academic-reading-sources">
          <summary>{primarySources.length > 0 ? 'Sumber bacaan dan rujukan resmi' : 'Sumber bacaan'}</summary>
          {reference && <div className="academic-reading-reference">{renderText(reference)}</div>}
          {primarySources.length > 0 && <ul>{primarySources.map(link => <li key={link.url}><a href={link.url}>{link.label}</a></li>)}</ul>}
        </details>}
      </div>
    )}
  </header>;
}

export function LessonDecision({ item, conceptId }: { item: LessonCase; conceptId: string }) {
  const [answer, setAnswer] = useState<number | null>(null);
  const correct = answer === item.correct;
  return <section className="lesson-decision" id="uji-nalar" tabIndex={-1} aria-labelledby="lesson-decision-title">
    <div>
      <h2 id="lesson-decision-title">Uji nalar</h2>
      <p>{item.scenario}</p>
      <a href={`#${conceptId}`} onClick={event => jumpToReadingBlock(event, conceptId)}>Baca konsep dulu <ArrowDown size={15} aria-hidden="true" /></a>
    </div>
    <div>
      <p id="lesson-decision-question">{item.question}</p>
      <div className="lesson-decision-choices" role="group" aria-labelledby="lesson-decision-question">
        {item.choices.map((choice, index) => <button key={choice} type="button" onClick={() => setAnswer(index)}
          aria-pressed={answer === index} data-result={answer === index ? (correct ? 'correct' : 'retry') : undefined}>
          {choice}
        </button>)}
      </div>
      <div aria-live="polite">
        {answer !== null && <p className="lesson-decision-feedback">
          <CheckCircle2 size={16} aria-hidden="true" /><span><strong>{correct ? 'Tepat.' : 'Coba bandingkan.'}</strong> {item.explanation}</span>
        </p>}
      </div>
      {answer !== null && <button type="button" className="lesson-decision-reset" onClick={() => setAnswer(null)}>
        <RotateCcw size={15} aria-hidden="true" /> Ulangi pilihan
      </button>}
    </div>
  </section>;
}
