import { studentCopy, teachingNumber } from '../lib/meetingNumber';
// =============================================================
// src/components/QuizView.tsx
// Kuis interaktif: pilihan, multi-select, isian teks dan angka laporan,
// dan pencocokan akun/kategori. Batch UI/UX 5 memoles ruang kerja
// agar lebih nyaman dibaca dan dikerjakan tanpa mengubah isi soal.
// =============================================================
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, BarChart3, Check, ClipboardList, Clock, FileText, Lightbulb, Link2, ListChecks, RotateCcw, Target, X } from 'lucide-react';
import { getQuizSets } from '../data/quizzes';
import type { Course, QuizQuestion } from '../types';
import { getQuizDatasetFingerprint, isQuizResponseCorrect, normalizeQuizNumber } from '../lib/quizExamIntegrity';
import { getExamSessionKey, readStoredExamSession, saveStoredExamSession } from '../data/quizSession';
import { renderText } from './course/MarkdownContent';
import { offersMeetingPractice } from './course/practiceEdition';
import '../styles/semester-three-practice.css';

interface QuizViewProps {
  course: Course;
  mode: 'exam' | 'practice';
  quizSetsOverride?: QuizSet[];
  initialSetId?: string;
  selectedSetId?: string;
  onSelectedSetIdChange?: (setId: string) => void;
}

export interface QuizSet {
  id: string;
  label: string;
  items: QuizQuestion[];
}

const LETTER = ['A', 'B', 'C', 'D', 'E'];
const DEFAULT_EXAM_DURATION_SECONDS = 90 * 60;
const AKBI_EXAM_DURATION_SECONDS = 90 * 60;

function formatTimeLeft(totalSeconds: number): string {
  const safeSeconds = Math.max(0, totalSeconds);
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
}

function getExamDurationSeconds(courseCode: string, setId: string): number {
  if (offersMeetingPractice(courseCode) && /^tm-\d+$/.test(setId)) return 20 * 60;
  if (courseCode === 'AKM201' && ['uts', 'uas'].includes(setId)) return AKBI_EXAM_DURATION_SECONDS;
  return DEFAULT_EXAM_DURATION_SECONDS;
}

function formatExamDurationLabel(totalSeconds: number): string {
  const minutes = Math.round(totalSeconds / 60);
  if (minutes % 60 === 0) return `${minutes / 60} Jam`;
  if (minutes > 60) return `${minutes} Menit`;
  return `${minutes} Menit`;
}

function formatExamDurationText(totalSeconds: number): string {
  return formatExamDurationLabel(totalSeconds).toLowerCase();
}

function formatAmount(value: number, prefix?: string): string {
  const formatted = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 }).format(value);
  return prefix ? `${prefix} ${formatted}` : formatted;
}

function kindLabel(q: QuizQuestion): string {
  if (!q.kind || q.kind === 'mcq') return 'Pilihan';
  if (q.kind === 'multi-select') return 'Pilih banyak';
  if (q.kind === 'short-answer') return 'Isian singkat';
  if (q.kind === 'report-fill') return 'Isian angka';
  if (q.kind === 'account-match') return 'Matching';
  return 'Urutan proses';
}

function kindIcon(q: QuizQuestion) {
  if (!q.kind || q.kind === 'mcq') return <Target size={14} />;
  if (q.kind === 'multi-select') return <ListChecks size={14} />;
  if (q.kind === 'short-answer') return <FileText size={14} />;
  if (q.kind === 'report-fill') return <FileText size={14} />;
  if (q.kind === 'account-match') return <Link2 size={14} />;
  return <ListChecks size={14} />;
}

function diagnosticAdvice(pct: number): string {
  if (pct >= 85) return 'Kuat. Pertahankan akurasi dan kecepatan hitung.';
  if (pct >= 70) return 'Cukup. Ulangi satu-dua pola yang masih salah sebelum simulasi penuh.';
  if (pct >= 50) return 'Belum stabil. Prioritaskan formula sheet dan builder TM 14 pada topik ini.';
  return 'Perlu remediasi. Baca ulang materi inti, lalu kerjakan bank soal topik ini sebelum simulasi.';
}

function getQuestionOptionPermutation(q: QuizQuestion, index: number, setId: string): number[] {
  const options = 'options' in q ? q.options : undefined;
  if (!options || options.length <= 1) return [];
  const count = options.length;
  const indices = Array.from({ length: count }, (_, i) => i);
  
  const shufflable: number[] = [];
  const fixedBottom: number[] = [];
  
  indices.forEach((origIdx) => {
    const text = (options[origIdx] || '').toLowerCase();
    if (
      text.includes('semua') ||
      text.includes('di atas') ||
      text.includes('tidak ada') ||
      text.includes('bukan salah satu') ||
      text.includes('a dan b') ||
      text.includes('b dan c') ||
      text.includes('a dan c')
    ) {
      fixedBottom.push(origIdx);
    } else {
      shufflable.push(origIdx);
    }
  });

  let hash = 0;
  const str = `${setId}-${index}-${q.q?.slice(0, 50) || ''}`;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  let currentSeed = Math.abs(hash) || 12345;

  for (let j = shufflable.length - 1; j > 0; j--) {
    currentSeed = (currentSeed * 1664525 + 1013904223) % 4294967296;
    const k = Math.floor((currentSeed / 4294967296) * (j + 1));
    [shufflable[j], shufflable[k]] = [shufflable[k], shufflable[j]];
  }

  return [...shufflable, ...fixedBottom];
}

function QuestionFrame({
  index,
  question,
  children,
  status,
  marked,
  allowMark,
  onToggleMark,
}: {
  index: number;
  question: QuizQuestion;
  children: React.ReactNode;
  status?: 'correct' | 'wrong' | 'neutral';
  marked?: boolean;
  allowMark?: boolean;
  onToggleMark?: () => void;
}) {
  const statusClass = status === 'correct'
    ? 'border-success bg-success/5'
    : status === 'wrong'
      ? 'border-danger bg-danger/5'
      : 'border-line bg-surface';

  return (
    <article id={`quiz-question-${index + 1}`} tabIndex={-1} data-testid="quiz-question-card" data-question-id={question.id ?? ''} className={`quiz-question-card scroll-mt-24 md:scroll-mt-0 overflow-hidden rounded-[1.35rem] border ${statusClass} shadow-sm`}>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-elevated px-4 py-3 md:px-5">
          <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-sm font-black text-accent">{index + 1}</div>
          <div className="min-w-0 text-[15px] font-semibold leading-7 text-ink md:text-base [&>p]:mb-0">{renderText(question.q)}</div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {status === 'correct' && <span className="inline-flex items-center gap-1 rounded-full border border-success px-2.5 py-1 text-xs font-bold text-success"><Check size={14} /> Benar</span>}
          {status === 'wrong' && <span className="inline-flex items-center gap-1 rounded-full border border-danger px-2.5 py-1 text-xs font-bold text-danger"><X size={14} /> Perlu ditinjau</span>}
          {allowMark && (
            <button
              type="button"
              data-testid={`quiz-mark-${index + 1}`}
              onClick={onToggleMark}
              aria-pressed={Boolean(marked)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] transition-all ${
                marked
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-line bg-surface text-secondary hover:border-accent hover:text-accent'
              }`}
            >
              <span aria-hidden="true">⚑</span> {marked ? 'Ditandai' : 'Tandai'}
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-secondary">
            {kindIcon(question)} {kindLabel(question)}
          </span>
        </div>
      </div>
      <div className="p-4 md:p-5">
        {question.imageUrl && (
          <figure className="mb-5 rounded-2xl overflow-hidden border border-line/70 bg-white p-3">
            <img src={question.imageUrl} alt={question.altText ?? 'Question figure'} className="mx-auto max-w-full rounded-xl object-contain h-64" />
            {question.altText && <figcaption className="mt-2 text-center text-xs leading-5 text-muted">{question.altText}</figcaption>}
          </figure>
        )}
        {question.svg && (
          <figure data-testid={`quiz-graph-${question.id ?? index + 1}`} className="mb-5 rounded-2xl border border-line/70 bg-white dark:bg-surface/70 p-3">
            <div className="mx-auto max-w-2xl overflow-x-auto" dangerouslySetInnerHTML={{ __html: question.svg }} />
            {question.altText && <figcaption className="mt-2 text-xs leading-5 text-muted">{question.altText}</figcaption>}
          </figure>
        )}
        {children}
      </div>
    </article>
  );
}

function Explanation({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className="mt-4 flex gap-3 rounded-lg border border-line border-l-[3px] border-l-accent bg-surface p-4 text-sm leading-7 text-secondary">
      <Lightbulb size={17} className="mt-0.5 shrink-0 text-accent" />
      <div><span className="font-bold text-ink">Pembahasan: </span>{renderText(text)}</div>
    </div>
  );
}

export default function QuizView({
  course,
  mode,
  quizSetsOverride,
  initialSetId,
  selectedSetId,
  onSelectedSetIdChange,
}: QuizViewProps) {
  const registeredQuizSets = useMemo(() => studentCopy(course.code,getQuizSets(course.code)),  [course.code]);
  const semesterPractice = offersMeetingPractice(course.code) && !quizSetsOverride;
  const meetingSets = useMemo(() => {
    if (!semesterPractice) return [];
    const groups = new Map<number, QuizQuestion[]>();
    const compilation = registeredQuizSets.find(set => set.id === 'all');
    const questions = compilation?.items ?? registeredQuizSets
      .filter(set => set.id === 'uts' || set.id === 'uas').flatMap(set => set.items);
    for (const question of questions) {
      if (question.tm === undefined) continue;
      const group = groups.get(question.tm) ?? [];
      group.push(question);
      groups.set(question.tm, group);
    }
    return [...groups.entries()].sort(([a], [b]) => a - b).map(([tm, items]) => ({
      id: `tm-${tm}`,
      label: `TM ${teachingNumber(course.code,tm)}`,
      items,
    }));
  }, [registeredQuizSets, semesterPractice, course.code]);
  const quizSets = useMemo(() => quizSetsOverride ?? [...registeredQuizSets, ...meetingSets], [quizSetsOverride, registeredQuizSets, meetingSets]);
  const defaultSetId = quizSets.find(set => set.id === initialSetId)?.id ?? quizSets[0]?.id ?? 'all';
  const [activeSetId, setActiveSetId] = useState<string>(defaultSetId);
  const validControlledSetId = selectedSetId !== undefined && quizSets.some((set) => set.id === selectedSetId)
    ? selectedSetId
    : undefined;
  const effectiveSetId = validControlledSetId ?? activeSetId;
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});
  const [multiAnswers, setMultiAnswers] = useState<Record<string, number[]>>({});
  const [checkedMulti, setCheckedMulti] = useState<Record<number, boolean>>({});
  const [checkedShort, setCheckedShort] = useState<Record<number, boolean>>({});
  const [orderingAnswers, setOrderingAnswers] = useState<Record<string, string>>({});
  const [markedForReview, setMarkedForReview] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(DEFAULT_EXAM_DURATION_SECONDS);
  const [autoSubmitted, setAutoSubmitted] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [examDeadlineMs, setExamDeadlineMs] = useState<number | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'correct'>('all');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const skipNextSessionPersist = useRef(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const examDurationSeconds = getExamDurationSeconds(course.code, effectiveSetId);
  const examDurationLabel = formatExamDurationLabel(examDurationSeconds);
  const examDurationText = formatExamDurationText(examDurationSeconds);

  useEffect(() => {
    if (!semesterPractice || (!submitted && !examStarted)) return;
    const target = submitted ? resultRef.current : document.getElementById('quiz-question-1');
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [semesterPractice, submitted, examStarted, effectiveSetId]);

  useEffect(() => {
    setActiveSetId(defaultSetId);
    setPicks({});
    setFillAnswers({});
    setMatchAnswers({});
    setMultiAnswers({});
    setCheckedMulti({});
    setCheckedShort({});
    setOrderingAnswers({});
    setMarkedForReview({});
    setSubmitted(false);
    setTimeLeftSeconds(getExamDurationSeconds(course.code, defaultSetId));
    setAutoSubmitted(false);
    setExamStarted(false);
    setExamDeadlineMs(null);
    setReviewFilter('all');
  }, [course.code, quizSets, defaultSetId]);

  const activeSet = quizSets.find((set) => set.id === effectiveSetId) ?? quizSets[0];
  const questions = useMemo(() => activeSet?.items ?? [], [activeSet]);
  const optionPermutations = useMemo(() => {
    return questions.map((q, idx) => getQuestionOptionPermutation(q, idx, effectiveSetId));
  }, [questions, effectiveSetId]);
  const examDatasetFingerprint = useMemo(
    () => getQuizDatasetFingerprint(activeSet?.items ?? []),
    [activeSet],
  );
  const hasSplitSets = quizSets.length > 1;
  const isTimedExam = mode === 'exam';
  const examTitle = mode === 'exam' ? `Simulasi Ujian ${examDurationLabel}` : 'Kuis Interaktif';
  const examLead = mode === 'exam'
    ? 'Kerjakan set ini sebagai simulasi ujian. Timer akan dimulai setelah Anda menekan tombol mulai.'
    : 'Pilih jawaban untuk melihat koreksi dan pembahasan tiap soal. Gunakan mode ini untuk mengulang konsep sebelum masuk simulasi.';
  const examSessionKey = getExamSessionKey(course.code, effectiveSetId, examDurationSeconds);
  const timeProgressPct = Math.round((timeLeftSeconds / examDurationSeconds) * 100);
  const shortSession = examDurationSeconds < DEFAULT_EXAM_DURATION_SECONDS;
  const isTimeWarning = isTimedExam && timeLeftSeconds <= (shortSession ? 5 : 30) * 60;
  const isTimeUrgent = isTimedExam && timeLeftSeconds <= (shortSession ? 2 : 10) * 60;
  const timerPanelClass = isTimeUrgent
    ? 'border-red-500/45 bg-red-500/10 text-red-800 dark:text-red-200'
    : isTimeWarning
      ? 'border-amber-500/45 bg-amber-500/10 text-amber-900 dark:text-amber-200'
      : 'border-accent/25 bg-accent/10 text-accent';

  useEffect(() => {
    if (mode !== 'exam') {
      setTimeLeftSeconds(examDurationSeconds);
      setAutoSubmitted(false);
      setExamStarted(false);
      setExamDeadlineMs(null);
      setReviewFilter('all');
      return;
    }

    const stored = readStoredExamSession(examSessionKey, examDatasetFingerprint);
    skipNextSessionPersist.current = true;

    if (!stored) {
      setPicks({});
      setFillAnswers({});
      setMatchAnswers({});
      setMultiAnswers({});
      setCheckedMulti({});
      setCheckedShort({});
      setOrderingAnswers({});
      setMarkedForReview({});
      setSubmitted(false);
      setTimeLeftSeconds(examDurationSeconds);
      setAutoSubmitted(false);
      setExamStarted(false);
      setExamDeadlineMs(null);
      setReviewFilter('all');
      return;
    }

    const restoredTimeLeft = stored.examStarted && stored.examDeadlineMs !== null
      ? Math.max(0, Math.ceil((stored.examDeadlineMs - Date.now()) / 1000))
      : examDurationSeconds;
    const shouldAutoSubmitAfterRefresh = stored.examStarted && !stored.submitted && restoredTimeLeft <= 0;

    const restoredSubmitted = stored.submitted || shouldAutoSubmitAfterRefresh;
    const restoredAutoSubmitted = stored.autoSubmitted || shouldAutoSubmitAfterRefresh;

    if (shouldAutoSubmitAfterRefresh) {
      saveStoredExamSession(examSessionKey, {
        ...stored,
        submitted: true,
        autoSubmitted: true,
        datasetFingerprint: examDatasetFingerprint,
        savedAt: Date.now(),
      });
    }

    setPicks(stored.picks);
    setFillAnswers(stored.fillAnswers);
    setMatchAnswers(stored.matchAnswers);
    setMultiAnswers(stored.multiAnswers);
    setOrderingAnswers(stored.orderingAnswers);
    setMarkedForReview(stored.markedForReview);
    setSubmitted(restoredSubmitted);
    setAutoSubmitted(restoredAutoSubmitted);
    setExamStarted(stored.examStarted);
    setExamDeadlineMs(stored.examDeadlineMs);
    setTimeLeftSeconds(restoredTimeLeft);
    setReviewFilter('all');
  }, [effectiveSetId, course.code, mode, examSessionKey, examDurationSeconds, examDatasetFingerprint]);

  useEffect(() => {
    if (mode !== 'exam') return;
    if (skipNextSessionPersist.current) {
      skipNextSessionPersist.current = false;
      return;
    }
    saveStoredExamSession(examSessionKey, {
      picks,
      fillAnswers,
      matchAnswers,
      multiAnswers,
      orderingAnswers,
      markedForReview,
      submitted,
      autoSubmitted,
      examStarted,
      examDeadlineMs,
      datasetFingerprint: examDatasetFingerprint,
      savedAt: Date.now(),
    });
  }, [mode, examSessionKey, examDatasetFingerprint, picks, fillAnswers, matchAnswers, multiAnswers, orderingAnswers, markedForReview, submitted, autoSubmitted, examStarted, examDeadlineMs]);

  useEffect(() => {
    if (mode !== 'exam' || submitted || !examStarted || examDeadlineMs === null) return undefined;
    const syncTimer = () => {
      const nextTimeLeft = Math.max(0, Math.ceil((examDeadlineMs - Date.now()) / 1000));
      setTimeLeftSeconds(nextTimeLeft);
    };
    syncTimer();
    const timer = window.setInterval(syncTimer, 1000);
    return () => window.clearInterval(timer);
  }, [mode, submitted, examStarted, examDeadlineMs]);

  useEffect(() => {
    if (mode !== 'exam' || !examStarted || submitted || timeLeftSeconds > 0) return;
    setAutoSubmitted(true);
    setSubmitted(true);
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [mode, examStarted, submitted, timeLeftSeconds]);

  if (questions.length === 0) {
    return (
      <div className="learning-surface py-16 text-center text-muted animate-fade-in-up">
        <ClipboardList size={40} className="mx-auto mb-3 opacity-40" />
        <p>Kuis untuk mata kuliah ini belum tersedia.</p>
      </div>
    );
  }

  const questionKey = (qi: number, id: string) => `${effectiveSetId}-${qi}-${id}`;

  const questionAnswered = (q: QuizQuestion, i: number) => {
    if (!q.kind || q.kind === 'mcq') return picks[i] !== undefined;
    if (q.kind === 'multi-select') return (multiAnswers[questionKey(i, 'multi')] ?? []).length > 0;
    if (q.kind === 'short-answer') return (fillAnswers[questionKey(i, 'short')] ?? '').trim() !== '';
    if (q.kind === 'report-fill') return q.blanks.every((blank) => (fillAnswers[questionKey(i, blank.id)] ?? '').trim() !== '');
    if (q.kind === 'account-match') return q.pairs.every((pair) => (matchAnswers[questionKey(i, pair.prompt)] ?? '').trim() !== '');
    if (q.kind === 'ordering') return q.correctOrder.every((_, position) => (orderingAnswers[questionKey(i, `order-${position}`)] ?? '').trim() !== '');
    return false;
  };

  const questionCorrect = (q: QuizQuestion, i: number) => isQuizResponseCorrect(q, {
    pick: picks[i],
    multi: multiAnswers[questionKey(i, 'multi')] ?? [],
    text: q.kind === 'short-answer' ? fillAnswers[questionKey(i, 'short')] ?? '' : undefined,
    fills: q.kind === 'report-fill'
      ? Object.fromEntries(q.blanks.map((blank) => [blank.id, fillAnswers[questionKey(i, blank.id)] ?? '']))
      : undefined,
    matches: q.kind === 'account-match'
      ? Object.fromEntries(q.pairs.map((pair) => [pair.prompt, matchAnswers[questionKey(i, pair.prompt)] ?? '']))
      : undefined,
    ordering: q.kind === 'ordering'
      ? q.correctOrder.map((_, position) => orderingAnswers[questionKey(i, `order-${position}`)] ?? '')
      : undefined,
  });

  const answeredCount = questions.filter(questionAnswered).length;
  const score = questions.reduce((sum, q, i) => sum + (questionCorrect(q, i) ? 1 : 0), 0);
  const pct = Math.round((score / questions.length) * 100);
  const progressPct = Math.round((answeredCount / questions.length) * 100);
  const supportsReviewMarking = true;
  const supportsPreStartConcealment = true;
  const supportsReviewFilter = true;
  const examContentVisible = mode !== 'exam' || examStarted || submitted || !supportsPreStartConcealment;
  const correctCount = submitted ? questions.filter(questionCorrect).length : 0;
  const wrongCount = submitted ? questions.length - correctCount : 0;
  const markedCount = supportsReviewMarking ? Object.values(markedForReview).filter(Boolean).length : 0;
  const isDiagnosticSet = course.code === 'AKK201' && effectiveSetId === 'uas-diagnostic';
  const diagnosticTopics = Array.from(questions.reduce((map, q, i) => {
    const topic = q.topic ?? 'Umum';
    const current = map.get(topic) ?? { total: 0, correct: 0 };
    current.total += 1;
    if (questionCorrect(q, i)) current.correct += 1;
    map.set(topic, current);
    return map;
  }, new Map<string, { total: number; correct: number }>()));
  const missedSkills = questions
    .filter((q, i) => !questionCorrect(q, i))
    .map((q) => q.skill ?? q.topic)
    .filter((skill): skill is string => Boolean(skill))
    .filter((skill, index, list) => list.indexOf(skill) === index)
    .slice(0, 6);
  const isExamInteractionLocked = mode === 'exam' && (submitted || !examStarted);
  const hasActiveExamWork = mode === 'exam' && examStarted && !submitted;

  const revealed = (i: number) => mode === 'practice'
    ? questions[i].kind === 'multi-select' ? Boolean(checkedMulti[i])
      : questions[i].kind === 'short-answer' ? Boolean(checkedShort[i])
        : questionAnswered(questions[i], i)
    : submitted;

  const choose = (qi: number, oi: number) => {
    if (mode === 'practice' && picks[qi] !== undefined) return;
    if (isExamInteractionLocked) return;
    setPicks((p) => ({ ...p, [qi]: oi }));
  };

  const toggleMulti = (qi: number, oi: number) => {
    const scopedKey = questionKey(qi, 'multi');
    if (mode === 'practice' && checkedMulti[qi]) return;
    if (isExamInteractionLocked) return;
    setMultiAnswers((prev) => {
      const current = prev[scopedKey] ?? [];
      const next = current.includes(oi) ? current.filter((item) => item !== oi) : [...current, oi];
      return { ...prev, [scopedKey]: next };
    });
  };

  const toggleMarked = (qi: number) => {
    if (!supportsReviewMarking) return;
    if (mode !== 'exam' || submitted || !examStarted) return;
    setMarkedForReview((prev) => ({ ...prev, [qi]: !prev[qi] }));
  };

  const reset = () => {
    if (hasActiveExamWork) {
      const confirmed = window.confirm(`Reset akan menghapus jawaban dan mengulang timer dari ${examDurationText}. Lanjutkan?`);
      if (!confirmed) return;
    }
    setPicks({});
    setFillAnswers({});
    setMatchAnswers({});
    setMultiAnswers({});
    setCheckedMulti({});
    setCheckedShort({});
    setOrderingAnswers({});
    setMarkedForReview({});
    setSubmitted(false);
    setTimeLeftSeconds(examDurationSeconds);
    setAutoSubmitted(false);
    setExamStarted(false);
    setExamDeadlineMs(null);
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchSet = (id: string) => {
    if (id === effectiveSetId) return;
    if (hasActiveExamWork) {
      const confirmed = window.confirm('Pindah set akan menghapus jawaban dan timer pada set aktif. Lanjutkan?');
      if (!confirmed) return;
    }
    if (validControlledSetId === undefined) setActiveSetId(id);
    onSelectedSetIdChange?.(id);
    setPicks({});
    setFillAnswers({});
    setMatchAnswers({});
    setMultiAnswers({});
    setCheckedMulti({});
    setCheckedShort({});
    setOrderingAnswers({});
    setMarkedForReview({});
    setSubmitted(false);
    setTimeLeftSeconds(examDurationSeconds);
    setAutoSubmitted(false);
    setExamStarted(false);
    setExamDeadlineMs(null);
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startExam = () => {
    if (mode !== 'exam' || submitted || examStarted) return;
    setAutoSubmitted(false);
    setSubmitted(false);
    setTimeLeftSeconds(examDurationSeconds);
    setExamDeadlineMs(Date.now() + examDurationSeconds * 1000);
    setExamStarted(true);
    setReviewFilter('all');
    if (!semesterPractice) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToQuestion = (index: number) => {
    const destination = document.getElementById(`quiz-question-${index + 1}`);
    if (semesterPractice) {
      setIsNavOpen(false);
      destination?.focus({ preventScroll: true });
    }
    destination?.scrollIntoView({ behavior: semesterPractice ? 'instant' : 'smooth', block: 'start' });
  };

  const submitExam = () => {
    if (submitted) return;
    if (mode === 'exam' && !examStarted) {
      window.alert(`Klik Mulai Ujian terlebih dahulu agar timer ${examDurationText} berjalan.`);
      return;
    }
    if (answeredCount < questions.length) {
      const confirmed = window.confirm(`Masih ada ${questions.length - answeredCount} soal yang belum dijawab. Tetap submit ujian sekarang?`);
      if (!confirmed) return;
    }
    setAutoSubmitted(false);
    setSubmitted(true);
    setReviewFilter('all');
    if (semesterPractice) setIsNavOpen(false);
    if (!semesterPractice) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className={`phase2-quiz animate-fade-in-up${semesterPractice ? ' semester-practice semester-quiz' : ''}`}>
      {semesterPractice ? (
        <section className="practice-panel mb-6" aria-label="Pengaturan kuis">
          <div className="practice-panel-heading">
            <div>
              <h3>{mode === 'exam' ? 'Simulasi kuis' : 'Latihan pilihan'}</h3>
              <p>{mode === 'exam' ? 'Pilih paket, lalu mulai saat siap.' : 'Periksa jawaban dan pembahasan setiap soal.'}</p>
            </div>
            {mode === 'exam' && <span className="practice-time"><Clock size={16} aria-hidden="true" />{submitted ? 'Selesai' : examStarted ? formatTimeLeft(timeLeftSeconds) : examDurationText}</span>}
          </div>
          <label className="practice-field">
            <span>Paket soal</span>
            <select value={activeSet?.id ?? ''} onChange={event => switchSet(event.target.value)}>
              <optgroup label="Paket gabungan">
                {registeredQuizSets.map(set => <option key={set.id} value={set.id}>{set.label}</option>)}
              </optgroup>
              <optgroup label="Per pertemuan">
                {meetingSets.map(set => <option key={set.id} value={set.id}>{set.label} · {set.items.length} soal</option>)}
              </optgroup>
            </select>
          </label>
          <div className="practice-progress">
            <span aria-live="polite">{answeredCount} dari {questions.length} soal terjawab</span>
            <progress max={questions.length || 1} value={answeredCount} aria-label="Progres kuis" />
          </div>
          {mode === 'exam' && !examStarted && !submitted && (
            <button type="button" data-testid="quiz-start-exam" className="practice-primary" onClick={startExam}>Mulai Ujian</button>
          )}
        </section>
      ) : <section className="learning-surface mb-6 overflow-hidden">
        <div className="bg-elevated px-5 py-5 md:px-6 md:py-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <div className="eyebrow mb-2">Ruang Latihan</div>
              <h3 className="flex items-center gap-3 font-display text-2xl font-black text-ink md:text-3xl">
                {mode === 'exam' ? <Award className="text-accent" /> : <ClipboardList className="text-accent" />}
                {examTitle}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted dark:text-muted">{examLead}</p>
            </div>
            <div className="grid min-w-[190px] gap-2 rounded-2xl border border-line/70 bg-white dark:bg-surface/40 p-4 text-sm">
              <div className="flex justify-between gap-4"><span className="text-muted">Soal</span><span className="font-black text-ink">{questions.length}</span></div>
              <div className="flex justify-between gap-4"><span className="text-muted">Terjawab</span><span className="font-black text-accent">{answeredCount}</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-accent" style={{ width: `${progressPct}%` }} /></div>
              {mode === 'exam' && (
                <div className={`mt-2 rounded-xl border px-3 py-2 ${timerPanelClass}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.14em]"><Clock size={14} /> Timer</span>
                    <span className="font-mono text-lg font-black">{formatTimeLeft(timeLeftSeconds)}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white dark:bg-surface/45"><div className="h-full rounded-full bg-current" style={{ width: `${timeProgressPct}%` }} /></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {hasSplitSets && (
          <div className="border-t border-line/65 px-4 py-3 md:px-5">
            <div className="flex flex-wrap gap-2">
              {quizSets.map((set) => (
                <button
                  key={set.id}
                  data-testid={`quiz-set-${set.id}`}
                  onClick={() => switchSet(set.id)}
                  className={`rounded-2xl border px-4 py-2 text-sm font-black transition-all ${
                    effectiveSetId === set.id
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-line bg-elevated/70 text-secondary hover:border-accent/50 hover:text-accent'
                  }`}
                >
                  {set.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>}

      {mode === 'exam' && !semesterPractice && (
        <div className={`mb-6 rounded-[1.25rem] border p-4 text-sm leading-7 ${timerPanelClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="flex items-center gap-2 font-black"><Clock size={17} /> Simulasi Ujian {examDurationLabel}</p>
              <p className="mt-1 text-secondary">
                {examStarted || submitted
                  ? 'Timer sedang berjalan atau hasil sudah dikunci. Submit manual dapat dilakukan kapan saja; jika waktu habis, sistem otomatis mengunci jawaban dan menampilkan skor serta pembahasan.'
                  : `Timer belum berjalan. Tekan Mulai Ujian ketika sudah siap; setelah dimulai, jawaban bisa dikerjakan dan waktu dihitung mundur dari ${examDurationText}.`}
              </p>
            </div>
            {!examStarted && !submitted && (
              <button data-testid="quiz-start-exam" onClick={startExam} className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-gray-800">
                <Clock size={15} /> Mulai Ujian
              </button>
            )}
          </div>
        </div>
      )}

      {mode === 'exam' && !semesterPractice && !examStarted && !submitted && (
        <div className="mb-6 rounded-[1.25rem] border border-sky-500/30 bg-sky-500/10 p-4 text-sm leading-7 text-sky-800 dark:text-sky-100">
          <p className="font-black">Soal dikunci sampai ujian dimulai.</p>
          <p>Gunakan waktu sebelum mulai untuk memastikan jaringan, kalkulator, dan catatan latihan sudah siap. Setelah menekan Mulai Ujian, timer {examDurationText} berjalan.</p>
        </div>
      )}



      {course.code === 'AKM201' && (
        <div className="mb-6 rounded-[1.25rem] border border-accent/22 bg-accent/10 p-4 text-sm leading-7 text-secondary">
          <p className="font-black text-accent">Simulasi AKBI berbasis modul utama dan format ujian.</p>
          <p>{activeSet?.label ?? 'Simulasi AKBI'} menggunakan format ujian interaktif: pilihan, pilih beberapa jawaban, dropdown kategori, dan isian angka laporan. UTS mencakup TM 1-7, sedangkan UAS mencakup TM 8-14.</p>
        </div>
      )}

      {course.code === 'PJK201' && effectiveSetId === 'uts' && (
        <div className="mb-6 rounded-[1.25rem] border border-sky-500/30 bg-sky-500/10 p-4 text-sm leading-7 text-secondary">
          <p className="font-black text-sky-700 dark:text-sky-200">Simulasi UTS Perpajakan I TM 1-7.</p>
          <p>Set ini berisi 70 soal objektif tanpa esai: pilihan ganda, benar-salah berbasis pilihan, pilih banyak, pencocokan, dan isian angka. Mayoritas soal menguji teori; bagian hitungan mencakup PPh progresif, PTKP, PPN, PPh Final UMKM, bunga, dan tax ratio.</p>
        </div>
      )}

      {course.code === 'PJK201' && effectiveSetId === 'uas' && (
        <div className="mb-6 rounded-[1.25rem] border border-accent/22 bg-accent/10 p-4 text-sm leading-7 text-secondary">
          <p className="font-black text-accent">Simulasi UAS Perpajakan I TM 8-14.</p>
          <p>{activeSet?.label ?? 'Simulasi Perpajakan I'} memakai timer 90 menit dan 80 soal objektif: pilihan/benar-salah, pilih banyak, pencocokan, serta isian angka. Pola soal mengadaptasi latihan kating, sedangkan materi, angka, dan kunci telah diselaraskan dengan regulasi aktif.</p>
        </div>
      )}

      {course.code === 'EKT109' && effectiveSetId === 'uts' && (
        <div className="mb-6 rounded-[1.25rem] border border-sky-500/30 bg-sky-500/10 p-4 text-sm leading-7 text-secondary">
          <p className="font-black text-sky-700 dark:text-sky-200">Simulasi UTS Pengantar Teori Ekonomi TM 1-7.</p>
          <p>Set ini berisi 70 soal objektif selama 90 menit: pilihan, benar-salah, pilih banyak, pencocokan, urutan proses, isian angka, dan interpretasi grafik. Materi mencakup kelangkaan, sistem ekonomi, permintaan-penawaran, perilaku konsumen, elastisitas, kebijakan harga, pajak, serta surplus.</p>
        </div>
      )}

      {course.code === 'EKT109' && effectiveSetId === 'uas' && (
        <div className="mb-6 rounded-[1.25rem] border border-accent/22 bg-accent/10 p-4 text-sm leading-7 text-secondary">
          <p className="font-black text-accent">Simulasi UAS Pengantar Teori Ekonomi TM 8-14.</p>
          <p>Set ini berisi 80 soal objektif selama 90 menit: pilihan, benar-salah, pilih banyak, pencocokan, urutan proses, isian angka, dan interpretasi grafik. Materi mencakup pendapatan nasional, ekonomi tertutup, uang, ekonomi terbuka, inflasi-pengangguran, dan pertumbuhan.</p>
        </div>
      )}

      {mode === 'exam' && submitted && (
        <div ref={resultRef} tabIndex={semesterPractice ? -1 : undefined} data-testid="quiz-result" className={`mb-6 overflow-hidden rounded-[1.35rem] border text-center shadow-sm ${pct >= 70 ? 'border-success/40 bg-success/10' : 'border-warning/40 bg-warning/10'}`}>
          <div className="p-5">
            <p className="font-display text-4xl font-black text-ink">{score} / {questions.length}</p>
            <p className={`mt-1 text-sm font-bold ${pct >= 70 ? 'text-success' : 'text-warning'}`}>
              Skor {pct}% — {pct >= 85
                ? 'sangat kuat.'
                : pct >= 70
                  ? course.code === 'PJK201' ? 'cukup, lanjutkan latihan konsep dan kasus.' : 'cukup, lanjutkan latihan hitungan.'
                  : course.code === 'PJK201' ? 'perlu ulang konsep, sanksi, prosedur, dan timeline.' : 'perlu ulang bagian rumus dan format laporan.'}
            </p>
          </div>
        </div>
      )}

      {mode === 'exam' && submitted && supportsReviewFilter && (
        <section data-testid="quiz-review-filter" className="mb-6 rounded-[1.25rem] border border-line/70 bg-surface/45 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-black text-ink">Filter hasil jawaban</p>
              <p className="mt-1 text-xs leading-5 text-muted dark:text-muted">Tampilkan seluruh soal atau fokus pada jawaban salah untuk remediasi.</p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter hasil jawaban">
              {([
                ['all', `Semua (${questions.length})`],
                ['wrong', `Salah (${wrongCount})`],
                ['correct', `Benar (${correctCount})`],
              ] as const).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  data-testid={`quiz-filter-${value}`}
                  aria-pressed={reviewFilter === value}
                  onClick={() => setReviewFilter(value)}
                  className={`rounded-xl border px-4 py-2 text-xs font-black transition-all ${
                    reviewFilter === value
                      ? 'border-gray-900 bg-gray-900 text-white'
                      : 'border-line bg-surface/55 text-secondary hover:border-accent/50 hover:text-accent'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {mode === 'exam' && submitted && autoSubmitted && (
        <div className="mb-6 rounded-[1.25rem] border border-red-500/35 bg-red-500/10 p-4 text-sm leading-7 text-red-800 dark:text-red-100">
          <p className="font-black">Waktu ujian habis.</p>
          <p>Jawaban otomatis dikunci dan hasil dihitung berdasarkan jawaban yang sudah terisi.</p>
        </div>
      )}

      {mode === 'exam' && submitted && isDiagnosticSet && (
        <section className="mb-6 overflow-hidden rounded-[1.35rem] border border-sky-500/30 bg-sky-500/10 shadow-sm">
          <div className="border-b border-sky-500/20 bg-white/[0.03] px-5 py-4">
            <h4 className="flex items-center gap-2 font-display text-xl font-black text-ink"><BarChart3 className="text-sky-700 dark:text-sky-300" size={20} /> Diagnostik Topik UAS</h4>
            <p className="mt-2 text-sm leading-7 text-muted dark:text-muted">Gunakan peta ini untuk menentukan topik remediasi sebelum masuk simulasi UAS penuh atau bank soal komprehensif. Topik dengan satu soal berfungsi sebagai screening cepat, bukan ukuran mastery penuh.</p>
          </div>
          <div className="grid gap-3 p-4 md:grid-cols-2 lg:grid-cols-3">
            {diagnosticTopics.map(([topic, stat]) => {
              const topicPct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div key={topic} className="rounded-2xl border border-line/70 bg-surface/50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-black text-ink">{topic}</p>
                    <span className={`rounded-full border px-2.5 py-1 text-xs font-black ${topicPct >= 70 ? 'border-emerald-500/40 text-emerald-300' : 'border-amber-500/40 text-amber-300'}`}>{stat.correct}/{stat.total}</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-sky-300" style={{ width: `${topicPct}%` }} /></div>
                  <p className="mt-2 text-xs leading-5 text-muted dark:text-muted">{diagnosticAdvice(topicPct)}</p>
                  {stat.total === 1 && (
                    <p className="mt-2 rounded-xl border border-sky-500/20 bg-sky-500/10 px-3 py-2 text-[11px] font-semibold leading-5 text-sky-700 dark:text-sky-200">Screening cepat: topik ini diwakili 1 soal.</p>
                  )}
                </div>
              );
            })}
          </div>
          {missedSkills.length > 0 && (
            <div className="border-t border-sky-500/20 px-5 py-4 text-sm leading-7 text-secondary">
              <span className="font-black text-sky-700 dark:text-sky-300">Prioritas ulang: </span>{missedSkills.join(' · ')}.
            </div>
          )}
        </section>
      )}

      {examContentVisible && (
        <div className="space-y-5">
          {questions.map((q, i) => {
            const show = revealed(i);
            if (submitted && supportsReviewFilter && reviewFilter === 'wrong' && questionCorrect(q, i)) return null;
            if (submitted && supportsReviewFilter && reviewFilter === 'correct' && !questionCorrect(q, i)) return null;
          const status = show ? (questionCorrect(q, i) ? 'correct' : 'wrong') : 'neutral';

          if (q.kind === 'multi-select') {
            const scopedKey = questionKey(i, 'multi');
            const selected = multiAnswers[scopedKey] ?? [];
            return (
              <QuestionFrame key={`${effectiveSetId}-${i}`} index={i} question={q} status={status} marked={markedForReview[i]} allowMark={supportsReviewMarking && mode === 'exam' && examStarted && !submitted} onToggleMark={() => toggleMarked(i)}>
                <p className="mb-3 text-xs font-black uppercase tracking-[0.16em] text-accent/90">Pilih semua jawaban yang benar</p>
                <div className="space-y-2.5">
                  {(optionPermutations[i] || q.options!.map((_, idx) => idx)).map((origIdx, displayIdx) => {
                    const option = q.options![origIdx];
                    const isPicked = selected.includes(origIdx);
                    const isCorrect = q.answers!.includes(origIdx);
                    let cls = 'border-line bg-surface text-ink hover:border-accent hover:bg-accent/5';
                    if (show && isCorrect) cls = 'border-success bg-success/10 text-ink';
                    if (show && isPicked && !isCorrect) cls = 'border-danger bg-danger/10 text-ink';
                    if (!show && isPicked) cls = 'border-accent bg-accent/10 text-ink';
                    return (
                      <button
                        key={origIdx}
                        onClick={() => toggleMulti(i, origIdx)}
                        disabled={isExamInteractionLocked || (mode === 'practice' && checkedMulti[i])}
                        className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm leading-6 transition-all ${cls}`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/30 text-[11px] font-black">{LETTER[displayIdx]}</span>
                        <span className="flex-1 [&>p]:mb-0">{renderText(option)}</span>
                        {show && isCorrect && <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-success"><Check size={17} />{isPicked ? 'Benar' : 'Jawaban benar'}</span>}
                        {show && isPicked && !isCorrect && <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-danger"><X size={17} />Jawaban kamu</span>}
                      </button>
                    );
                  })}
                </div>
                {mode === 'practice' && !checkedMulti[i] && (
                  <button type="button" disabled={selected.length === 0} onClick={() => setCheckedMulti((prev) => ({ ...prev, [i]: true }))} className="mt-3 rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
                    Periksa jawaban
                  </button>
                )}
                <Explanation text={show ? q.explanation : undefined} />
              </QuestionFrame>
            );
          }

          if (q.kind === 'short-answer') {
            const scopedKey = questionKey(i, 'short');
            const value = fillAnswers[scopedKey] ?? '';
            return (
              <QuestionFrame key={`${effectiveSetId}-${i}`} index={i} question={q} status={status} marked={markedForReview[i]} allowMark={supportsReviewMarking && mode === 'exam' && examStarted && !submitted} onToggleMark={() => toggleMarked(i)}>
                <label htmlFor={`quiz-short-${i}`} className="mb-2 block text-sm font-semibold text-secondary">Jawaban singkat</label>
                <input
                  id={`quiz-short-${i}`}
                  data-testid={`quiz-short-${i + 1}`}
                  type="text"
                  value={value}
                  onChange={(event) => setFillAnswers((prev) => ({ ...prev, [scopedKey]: event.target.value }))}
                  disabled={isExamInteractionLocked || (mode === 'practice' && checkedShort[i])}
                  autoComplete="off"
                  className="block w-full min-w-0 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-accent"
                />
                {mode === 'practice' && !checkedShort[i] && (
                  <button type="button" disabled={!value.trim()} onClick={() => setCheckedShort((prev) => ({ ...prev, [i]: true }))} className="mt-3 rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
                    Periksa jawaban
                  </button>
                )}
                {show && !questionCorrect(q, i) && <p className="mt-3 text-sm font-semibold text-danger">Jawaban acuan: {q.answers[0]}</p>}
                <Explanation text={show ? q.explanation : undefined} />
              </QuestionFrame>
            );
          }

          if (q.kind === 'report-fill') {
            return (
              <QuestionFrame key={`${effectiveSetId}-${i}`} index={i} question={q} status={status} marked={markedForReview[i]} allowMark={supportsReviewMarking && mode === 'exam' && examStarted && !submitted} onToggleMark={() => toggleMarked(i)}>
                {q.instruction && <p className="mb-4 rounded-2xl border border-line/60 bg-surface/50 p-3 text-sm leading-7 text-secondary">{renderText(q.instruction)}</p>}
                {q.data && q.data.length > 0 && (
                  <div className="mb-4 rounded-2xl border border-accent/18 bg-accent/10 p-4 text-sm leading-7 text-secondary">
                    <p className="mb-2 text-xs font-black uppercase tracking-[0.16em] text-accent">Data Kasus</p>
                    <ul className="list-disc space-y-1 pl-5">
                      {q.data.map((line, dataIndex) => <li key={dataIndex}>{renderText(line)}</li>)}
                    </ul>
                  </div>
                )}
                <div className="grid gap-3 md:grid-cols-2">
                  {q.blanks.map((blank) => {
                    const scopedKey = questionKey(i, blank.id);
                    const actual = normalizeQuizNumber(fillAnswers[scopedKey] ?? '');
                    const correct = actual !== null && Math.abs(actual - blank.answer) <= (blank.tolerance ?? 0);
                    return (
                      <div key={blank.id} className="rounded-2xl border border-line/70 bg-surface/45 p-3">
                        <label className="mb-2 block text-xs font-black uppercase tracking-[0.14em] text-muted">{blank.label}</label>
                        <div className="flex items-center gap-2">
                          {blank.prefix && <span className="text-sm font-semibold text-muted dark:text-muted">{blank.prefix}</span>}
                          <input
                            value={fillAnswers[scopedKey] ?? ''}
                            onChange={(event) => setFillAnswers((prev) => ({ ...prev, [scopedKey]: event.target.value }))}
                            disabled={isExamInteractionLocked}
                            placeholder="isi angka"
                            className={`w-full rounded-xl border bg-white dark:bg-surface px-3 py-2 text-right font-mono text-sm text-ink outline-none ${
                              show ? (correct ? 'border-emerald-500' : 'border-red-500') : 'border-line focus:border-accent'
                            }`}
                          />
                          {blank.suffix && <span className="text-sm font-semibold text-muted dark:text-muted">{blank.suffix}</span>}
                          {show && correct && <Check size={17} className="shrink-0 text-emerald-400" />}
                          {show && !correct && <X size={17} className="shrink-0 text-red-400" />}
                        </div>
                        {show && !correct && <div className="mt-2 text-right text-xs font-semibold text-danger">Jawaban benar: {formatAmount(blank.answer, blank.prefix)}{blank.suffix ? ` ${blank.suffix}` : ''}</div>}
                      </div>
                    );
                  })}
                </div>
                <Explanation text={show ? q.explanation : undefined} />
              </QuestionFrame>
            );
          }

          if (q.kind === 'account-match') {
            return (
              <QuestionFrame key={`${effectiveSetId}-${i}`} index={i} question={q} status={status} marked={markedForReview[i]} allowMark={supportsReviewMarking && mode === 'exam' && examStarted && !submitted} onToggleMark={() => toggleMarked(i)}>
                {q.instruction && <p className="mb-4 rounded-2xl border border-line/60 bg-surface/50 p-3 text-sm leading-7 text-secondary">{renderText(q.instruction)}</p>}
                <div className="space-y-3">
                  {q.pairs.map((pair, pairIndex) => {
                    const scopedKey = questionKey(i, pair.prompt);
                    const selected = matchAnswers[scopedKey] ?? '';
                    const correct = selected === pair.answer;
                    return (
                      <div key={pair.prompt} className="grid gap-3 rounded-2xl border border-line/70 bg-surface/45 p-3 md:grid-cols-[1fr_300px] md:items-center">
                        <div className="text-sm leading-7 text-secondary"><span className="mr-2 font-black text-accent">{pairIndex + 1}.</span>{renderText(pair.prompt)}</div>
                        <div className="flex items-center gap-2">
                          <select
                            value={selected}
                            onChange={(event) => setMatchAnswers((prev) => ({ ...prev, [scopedKey]: event.target.value }))}
                            disabled={isExamInteractionLocked}
                            className={`w-full rounded-xl border bg-white dark:bg-surface px-3 py-2 text-sm text-ink outline-none ${
                              show ? (correct ? 'border-emerald-500' : 'border-red-500') : 'border-line focus:border-accent'
                            }`}
                          >
                            <option value="">Pilih pasangan/kategori</option>
                            {q.choices.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
                          </select>
                          {show && correct && <Check size={17} className="shrink-0 text-emerald-400" />}
                          {show && !correct && <X size={17} className="shrink-0 text-red-400" />}
                        </div>
                        {show && !correct && <div className="text-xs font-semibold text-danger md:col-start-2">Jawaban benar: {pair.answer}</div>}
                      </div>
                    );
                  })}
                </div>
                <Explanation text={show ? q.explanation : undefined} />
              </QuestionFrame>
            );
          }

          if (q.kind === 'ordering') {
            return (
              <QuestionFrame key={`${effectiveSetId}-${i}`} index={i} question={q} status={status} marked={markedForReview[i]} allowMark={supportsReviewMarking && mode === 'exam' && examStarted && !submitted} onToggleMark={() => toggleMarked(i)}>
                {q.instruction && <p className="mb-4 rounded-2xl border border-line/60 bg-surface/50 p-3 text-sm leading-7 text-secondary">{renderText(q.instruction)}</p>}
                <div className="space-y-3">
                  {q.correctOrder.map((correctItem, position) => {
                    const scopedKey = questionKey(i, `order-${position}`);
                    const selected = orderingAnswers[scopedKey] ?? '';
                    const correct = selected === correctItem;
                    return (
                      <div key={`${q.id ?? i}-order-${position}`} className="grid gap-3 rounded-2xl border border-line/70 bg-surface/45 p-3 md:grid-cols-[120px_1fr] md:items-center">
                        <label className="text-xs font-black uppercase tracking-[0.14em] text-accent">Langkah {position + 1}</label>
                        <div className="flex items-center gap-2">
                          <select
                            data-testid={`quiz-order-${i + 1}-${position + 1}`}
                            value={selected}
                            onChange={(event) => setOrderingAnswers((prev) => ({ ...prev, [scopedKey]: event.target.value }))}
                            disabled={isExamInteractionLocked}
                            className={`w-full rounded-xl border bg-white dark:bg-surface px-3 py-2 text-sm text-ink outline-none ${
                              show ? (correct ? 'border-emerald-500' : 'border-red-500') : 'border-line focus:border-accent'
                            }`}
                          >
                            <option value="">Pilih tahap</option>
                            {q.items.map((item) => <option key={item} value={item}>{item}</option>)}
                          </select>
                          {show && correct && <Check size={17} className="shrink-0 text-emerald-400" />}
                          {show && !correct && <X size={17} className="shrink-0 text-red-400" />}
                        </div>
                        {show && !correct && <div className="text-xs font-semibold text-danger md:col-start-2">Jawaban benar: {correctItem}</div>}
                      </div>
                    );
                  })}
                </div>
                <Explanation text={show ? q.explanation : undefined} />
              </QuestionFrame>
            );
          }

          const picked = picks[i];
          return (
            <QuestionFrame key={`${effectiveSetId}-${i}`} index={i} question={q} status={status} marked={markedForReview[i]} allowMark={supportsReviewMarking && mode === 'exam' && examStarted && !submitted} onToggleMark={() => toggleMarked(i)}>
              <div className="space-y-2.5">
                {(optionPermutations[i] || q.options!.map((_, idx) => idx)).map((origIdx, displayIdx) => {
                  const option = q.options![origIdx];
                  const isPicked = picked === origIdx;
                  const isCorrect = origIdx === q.answer;
                  let cls = 'border-line bg-surface text-ink hover:border-accent hover:bg-accent/5';
                  if (show && isCorrect) cls = 'border-success bg-success/10 text-ink';
                  if (show && isPicked && !isCorrect) cls = 'border-danger bg-danger/10 text-ink';
                  if (!show && isPicked) cls = 'border-accent bg-accent/10 text-ink';
                  return (
                    <button
                      key={origIdx}
                      onClick={() => choose(i, origIdx)}
                      disabled={isExamInteractionLocked || (mode === 'practice' && picked !== undefined)}
                      className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm leading-6 transition-all ${cls}`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current/30 text-[11px] font-black">{LETTER[displayIdx]}</span>
                      <span className="flex-1">{renderText(option)}</span>
                      {show && isCorrect && <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-success"><Check size={17} />{isPicked ? 'Benar' : 'Jawaban benar'}</span>}
                      {show && isPicked && !isCorrect && <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-danger"><X size={17} />Jawaban kamu</span>}
                    </button>
                  );
                })}
              </div>
              <Explanation text={show ? q.explanation : undefined} />
            </QuestionFrame>
          );
          })}
        </div>
      )}

      {mode === 'exam' && (!semesterPractice || examStarted || submitted) && (
        // Solid in both themes: the bar floats over the questions while scrolling, so text must not show through it.
        <div data-testid="quiz-exam-summary" className="glass-sticky-action sticky bottom-4 z-20 mt-7 rounded-[1.35rem] border border-gray-200 bg-white p-3 shadow-lg shadow-slate-900/10 dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/40">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-semibold text-secondary">
              <span>Terjawab <span className="text-accent">{answeredCount}</span> dari {questions.length} soal</span>
              {supportsReviewMarking && isTimedExam && markedCount > 0 && <span className="ml-0 mt-1 block text-violet-200 md:ml-4 md:mt-0 md:inline">Ditandai {markedCount}</span>}
              {isTimedExam && (
                <span className={`ml-0 mt-1 block font-mono text-base font-black md:ml-4 md:mt-0 md:inline ${isTimeUrgent ? 'text-red-800 dark:text-red-300' : isTimeWarning ? 'text-amber-900 dark:text-amber-300' : 'text-accent'}`}>
                  Sisa waktu {formatTimeLeft(timeLeftSeconds)}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {semesterPractice && (
                <button type="button" aria-expanded={isNavOpen} aria-controls="semester-quiz-navigation" className="practice-toolbar-button" onClick={() => setIsNavOpen(!isNavOpen)}>
                  <ListChecks size={16} aria-hidden="true" /> Nomor soal
                </button>
              )}
              {isTimedExam && !examStarted && !submitted && (
                <button data-testid="quiz-start-exam-sticky" onClick={startExam} className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-gray-800">
                  <Clock size={15} /> Mulai Ujian
                </button>
              )}
              {(!supportsPreStartConcealment || examStarted || submitted) && (
                <>
                  <button data-testid="quiz-reset-exam" onClick={reset} className="bg-elevated hover:bg-line inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-ink">
                    <RotateCcw size={15} /> Reset
                  </button>
                  <button
                    data-testid="quiz-submit-exam"
                    onClick={submitExam}
                    disabled={submitted || (isTimedExam && !examStarted)}
                    title={submitted ? 'Hasil sudah dikunci.' : isTimedExam && !examStarted ? 'Klik Mulai Ujian terlebih dahulu.' : answeredCount < questions.length ? 'Masih ada soal kosong; submit tetap bisa dilakukan dengan konfirmasi.' : 'Submit ujian dan lihat hasil'}
                    className={`inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-gray-800 ${submitted || (isTimedExam && !examStarted) ? 'cursor-not-allowed opacity-55' : ''}`}
                  >
                    <Check size={15} /> {submitted ? 'Hasil Terkunci' : 'Submit Ujian'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>

    {mode === 'exam' && examContentVisible && typeof document !== 'undefined' && createPortal(
        <>
          {/* Floating Navigation Button */}
          {!semesterPractice && <button
            onClick={() => setIsNavOpen(!isNavOpen)}
            className={`fixed bottom-6 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-line shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 md:bottom-12 md:right-8 ${isNavOpen ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-surface text-accent hover:bg-elevated'}`}
            aria-label="Toggle Navigation"
            aria-expanded={isNavOpen}
            title="Navigasi Soal"
          >
            {isNavOpen ? <X size={24} /> : <ListChecks size={24} />}
            {/* Notification Badge for Unanswered */}
            {!isNavOpen && answeredCount < questions.length && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[9px] font-black text-white shadow-sm ring-2 ring-navy-950">
                {questions.length - answeredCount}
              </span>
            )}
          </button>}

          {/* Floating Navigation Panel */}
          <div
            hidden={!isNavOpen}
            className={`fixed bottom-24 right-4 z-[50] w-[calc(100vw-2rem)] max-w-sm transform transition-all duration-300 ease-in-out md:bottom-32 md:right-8 ${semesterPractice ? 'semester-quiz-nav-panel ' : ''}${
              isNavOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-8 opacity-0'
            }`}
          >
            <section id={semesterPractice ? 'semester-quiz-navigation' : undefined} data-testid="quiz-navigation" className="overflow-hidden rounded-[1.25rem] border border-line/70 bg-surface/95 shadow-2xl backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/60 px-4 py-3 bg-white/[0.02]">
                <p className="flex items-center gap-2 text-sm font-black text-ink"><ListChecks size={16} className="text-accent" /> Navigasi Soal</p>
                <p className="text-[10px] font-semibold text-muted">{supportsReviewMarking ? 'Emas=dijawab, ungu=ditandai.' : 'Emas=dijawab, abu=kosong.'}</p>
              </div>
              <div className="max-h-[50vh] overflow-y-auto p-4 custom-scrollbar">
                <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
                  {questions.map((q, i) => {
                    const answered = questionAnswered(q, i);
                    const correct = submitted && questionCorrect(q, i);
                    const wrong = submitted && answered && !correct;
                    const cls = correct
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-300'
                      : wrong
                        ? 'border-red-500 bg-red-500/15 text-red-300'
                        : supportsReviewMarking && markedForReview[i]
                          ? 'border-violet-400 bg-violet-500/15 text-violet-200'
                          : answered
                          ? 'border-accent bg-accent/12 text-accent'
                          : 'border-line bg-elevated/75 text-muted dark:text-muted hover:border-accent/45 hover:text-accent';
                    return (
                      <button data-testid={`quiz-nav-${i + 1}`} key={`${effectiveSetId}-nav-${i}`} onClick={() => goToQuestion(i)} className={`relative flex items-center justify-center rounded-xl border py-2 text-xs font-black transition-all ${cls}`}>
                        {i + 1}{supportsReviewMarking && markedForReview[i] && !submitted && <span aria-hidden="true" className="absolute right-0.5 top-0 text-[8px]">⚑</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>
        </>,
        document.body
      )}
    </>
  );
}
