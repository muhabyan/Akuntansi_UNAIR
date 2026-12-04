import { useState } from 'react';
import { ArrowDown, ArrowLeft, CheckCircle2, Clock, RotateCcw } from 'lucide-react';
import type { Reading } from '../../types';
import type { LessonCase } from '../../data/courses/semesterThreeCases';
import { CourseToolsButton } from '../StudyUtilityDock';
import { estimateLayeredReading, estimateReadingTime, InlineMarkdown, isSourceOnly } from './LayeredBlocks';
import { renderText } from './MarkdownContent';
import { getReadingSubtitle } from './readingPresentation';
import { jumpToReadingBlock } from './ReadingStudyPath';

export default function SemesterReadingCover({ reading, courseName, badge, onBack }: {
  reading: Reading; courseName: string; badge: string; onBack: () => void;
}) {
  const estimate = reading.layout === 'layered' ? estimateLayeredReading : estimateReadingTime;
  const minutes = reading.coreReadingMinutes ?? estimate(reading.blocks).minutes;
  const sourceOnly = isSourceOnly(reading.intro);
  const reference = reading.ref ?? (sourceOnly ? reading.intro : '');
  return <header className="semester-reading-cover">
    <div className="semester-reading-tools">
      <button type="button" onClick={onBack} aria-label={`Kembali ke daftar materi ${courseName}`}>
        <ArrowLeft size={17} aria-hidden="true" /> Daftar materi
      </button>
      <CourseToolsButton />
    </div>
    <div className="semester-reading-title">
      <p className="semester-reading-context"><span>{courseName}</span><span>{badge}</span></p>
      <h1>{reading.title}</h1>
      <p className="semester-reading-time"><Clock size={15} aria-hidden="true" /> Sekitar {minutes} menit baca</p>
    </div>
    <div className="semester-reading-summary">
      {!sourceOnly && <div>{renderText(getReadingSubtitle(reading))}</div>}
      {reading.objectives.length > 0 && <details>
        <summary>Tujuan pembelajaran</summary>
        <ul>{reading.objectives.map((objective, index) => <li key={index}><InlineMarkdown text={objective} /></li>)}</ul>
      </details>}
      {reference && <details>
        <summary>Sumber bacaan</summary>
        <p><InlineMarkdown text={reference} /></p>
      </details>}
    </div>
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
