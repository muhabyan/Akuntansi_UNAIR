import TableHeading from './course/TableHeading';
import { getTableTitle, withTableTitles } from '../data/courses/tableTitles';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeft, ChevronLeft, ChevronRight, Check,
  Info, Lightbulb, AlertTriangle, KeyRound, BookOpen, ListChecks, PenTool, ClipboardCheck, Sigma, Table2, ScrollText,
} from 'lucide-react';
import { loadCourseContent, type LoadedCourseContent } from '../data/courses/courseRegistry';
import { useStudyProgress, materialKey } from '../hooks/useStudyProgress';
import { StatementFull, StatementBuilder } from './StatementBuilder';
import { InteractiveMatchBuilder, JournalBuilder as InteractiveJournalBuilder, TableFillBuilder, TAccountBuilder } from './InteractivePracticeBuilders';
import type { Course, ContentBlock, CalloutVariant } from '../types';
import TTSPlayer from './TTSPlayer';
import LearningScope from './course/LearningScope';
import QuickPractice, { QuickPracticeLink } from './course/QuickPractice';
import CourseHeader from './course/CourseHeader';
import ReadingOutline, { buildReadingOutline } from './course/ReadingOutline';
import ReaderPreferences, { useReaderPreferences } from './course/ReaderPreferences';
import ConceptLab, { hasConceptLab } from './ConceptLab';
import ReadingStudyPath, { studyBlockId } from './course/ReadingStudyPath';
import '../styles/learning-reader.css';

interface ReadingViewProps {
  course: Course;
  tm: number;
  onBack: () => void;
  onSelectTm: (tm: number) => void;
}

import { renderText } from './course/MarkdownContent';

// Layered-only variants (gist, note, quote) never reach this view; they fall back to 'info'.
const CALLOUT_STYLE: Record<Exclude<CalloutVariant, 'gist' | 'note' | 'quote'>, { icon: ReactNode; cls: string; label: string }> = {
  info: {
    icon: <Info size={18} className="text-blue-600 dark:text-blue-400 shrink-0" />,
    cls: 'border border-blue-200/80 dark:border-blue-800/60 border-l-4 border-l-blue-600 dark:border-l-blue-400 bg-blue-50/60 dark:bg-blue-950/25',
    label: 'Info'
  },
  tip: {
    icon: <Lightbulb size={18} className="text-emerald-600 dark:text-emerald-400 shrink-0" />,
    cls: 'border border-emerald-200/80 dark:border-emerald-800/60 border-l-4 border-l-emerald-600 dark:border-l-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/25',
    label: 'Tips'
  },
  warning: {
    icon: <AlertTriangle size={18} className="text-amber-600 dark:text-amber-400 shrink-0" />,
    cls: 'border border-amber-200/80 dark:border-amber-800/60 border-l-4 border-l-amber-600 dark:border-l-amber-400 bg-amber-50/60 dark:bg-amber-950/25',
    label: 'Perhatian'
  },
  key: {
    icon: <KeyRound size={18} className="text-indigo-600 dark:text-indigo-400 shrink-0" />,
    cls: 'border border-indigo-200/80 dark:border-indigo-800/60 border-l-4 border-l-indigo-600 dark:border-l-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/25',
    label: 'Konsep Kunci'
  },
};

type BlockTone = 'theory' | 'example' | 'practice' | 'trap' | 'formula' | 'table' | 'journal' | 'section';

const TONE_STYLE: Record<BlockTone, { label: string; icon: ReactNode; cls: string; accent: string }> = {
  theory: { label: 'Teori', icon: <BookOpen size={16} />, cls: 'text-blue-700 dark:text-blue-400', accent: 'border-blue-500' },
  example: { label: 'Contoh', icon: <PenTool size={16} />, cls: 'text-emerald-700 dark:text-emerald-400', accent: 'border-emerald-500' },
  practice: { label: 'Latihan', icon: <ClipboardCheck size={16} />, cls: 'text-violet-700 dark:text-violet-400', accent: 'border-violet-500' },
  trap: { label: 'Trap', icon: <AlertTriangle size={16} />, cls: 'text-amber-700 dark:text-amber-400', accent: 'border-amber-500' },
  formula: { label: 'Formula', icon: <Sigma size={16} />, cls: 'text-indigo-700 dark:text-indigo-400', accent: 'border-indigo-500' },
  table: { label: 'Tabel', icon: <Table2 size={16} />, cls: 'text-cyan-700 dark:text-cyan-400', accent: 'border-cyan-500' },
  journal: { label: 'Jurnal', icon: <ScrollText size={16} />, cls: 'text-rose-700 dark:text-rose-400', accent: 'border-rose-500' },
  section: { label: 'Bagian', icon: <ListChecks size={16} />, cls: 'text-gray-700 dark:text-gray-400', accent: 'border-gray-500' },
};

function inferTone(text: string): BlockTone {
  const t = text.toLowerCase();
  if (/(jebakan|trap|warning|hati-hati|sering salah|waspada)/i.test(t)) return 'trap';
  if (/(latihan|praktik|drill|cek cepat|uji diri|mandiri|kerjakan)/i.test(t)) return 'practice';
  if (/(contoh|ilustrasi|mini case|case singkat)/i.test(t)) return 'example';
  if (/(formula|rumus|perhitungan|quick audit|cheat sheet)/i.test(t)) return 'formula';
  if (/(teori|konsep|inti|pengantar|peta belajar|tujuan|kerangka)/i.test(t)) return 'theory';
  return 'section';
}

function SectionBadge({ tone }: { tone: BlockTone }) {
  const style = TONE_STYLE[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-xs ${style.cls}`}>
      {style.icon} {style.label}
    </span>
  );
}

function renderCalloutText(text: string) {
  const rawParagraphs = text.split(/\n{2,}/);

  return rawParagraphs.map((para, pIdx) => {
    const lines = para.split(/\n/).map((l) => l.trim()).filter(Boolean);
    const isNumbered = lines.length > 1 && lines.every((l) => /^\d+[.)]\s+/.test(l));
    const isBulleted = lines.length > 1 && lines.every((l) => /^[-•*]\s+/.test(l));

    if (isNumbered) {
      return (
        <ol key={pIdx} className="my-2 space-y-2 pl-0.5">
          {lines.map((line, lIdx) => {
            const match = line.match(/^(\d+)[.)]\s+(.*)$/);
            const num = match ? match[1] : String(lIdx + 1);
            const content = match ? match[2] : line;
            return (
              <li key={lIdx} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white/90 dark:bg-gray-800 text-blue-700 dark:text-blue-300 font-mono text-[11px] font-bold border border-gray-200 dark:border-gray-700 shadow-xs">
                  {num}
                </span>
                <div className="flex-1 min-w-0">{renderText(content)}</div>
              </li>
            );
          })}
        </ol>
      );
    }

    if (isBulleted) {
      return (
        <ul key={pIdx} className="my-2 space-y-2 pl-0.5">
          {lines.map((line, lIdx) => {
            const content = line.replace(/^[-•*]\s+/, '');
            return (
              <li key={lIdx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 dark:bg-blue-400" />
                <div className="flex-1 min-w-0">{renderText(content)}</div>
              </li>
            );
          })}
        </ul>
      );
    }

    return (
      <div key={pIdx} className={pIdx > 0 ? 'mt-2.5' : ''}>
        {renderText(para)}
      </div>
    );
  });
}

function SolutionRevealBlock({ block }: { block: Extract<ContentBlock, { kind: 'solution-reveal' }> }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="mb-8 rounded-xl border border-emerald-200/90 dark:border-emerald-800/70 bg-white dark:bg-gray-800/80 shadow-xs overflow-hidden">
      <div className="p-5 md:p-6 flex flex-col items-start">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 dark:bg-emerald-950/70 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/60">
            <ClipboardCheck size={13} /> Kasus Praktik Terapan
          </span>
        </div>
        <h3 className="text-base md:text-lg font-bold text-gray-900 dark:text-white leading-snug md:leading-snug">{block.title}</h3>
        {block.prompt && (
          <div className="mt-3 text-[15px] leading-relaxed text-gray-700 dark:text-gray-300 whitespace-pre-line bg-gray-50/80 dark:bg-gray-900/60 p-4 rounded-xl border border-gray-200/70 dark:border-gray-800 w-full">
            {renderText(block.prompt)}
          </div>
        )}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 dark:border-emerald-700/80 bg-emerald-50/80 dark:bg-emerald-950/40 px-3.5 py-2 text-xs font-bold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors shadow-xs"
        >
          {isOpen ? '▲ Sembunyikan Pembahasan Solusi' : '▼ Tampilkan Pembahasan Solusi Lengkap'}
        </button>
      </div>
      {isOpen && (
        <div className="border-t border-emerald-200/80 dark:border-emerald-800/60 p-5 md:p-6 bg-emerald-50/30 dark:bg-gray-900/70">
          <div className="mb-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 border-b border-emerald-200/80 dark:border-emerald-800/60 pb-2 w-full">
            <ListChecks size={14} /> Langkah Penyelesaian &amp; Analisis:
          </div>
          <div className="space-y-4">
            {block.blocks.map((nested, index) => <Block key={index} block={nested} />)}
          </div>
        </div>
      )}
    </div>
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.kind) {
    case 'h2': {
      const tone = inferTone(block.text);
      return (
        <section className="mt-12 mb-6 scroll-mt-24 md:scroll-mt-0">
          <div className="mb-2"><SectionBadge tone={tone} /></div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white pb-2.5 border-b border-gray-200 dark:border-gray-800 leading-snug">{block.text}</h2>
        </section>
      );
    }
    case 'h3': {
      const tone = inferTone(block.text);
      return (
        <div className="mt-8 mb-4">
          <h3 className={`text-lg md:text-xl font-bold text-gray-900 dark:text-white pl-3.5 border-l-4 ${TONE_STYLE[tone].accent} leading-snug md:leading-snug`}>{block.text}</h3>
        </div>
      );
    }
    case 'p':
      return <p className="reading-ink text-gray-700 dark:text-gray-200 leading-[1.7] mb-3.5 text-[15px] [&_strong]:text-gray-900 dark:[&_strong]:text-white">{renderText(block.text)}</p>;
    case 'ul':
      return (
        <ul className="reading-ink my-4 space-y-2.5 pl-1 text-[15px] leading-relaxed text-gray-700 dark:text-gray-200">
          {block.items.map((it, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500 dark:bg-blue-400" aria-hidden="true" />
              <div className="flex-1 min-w-0 [&_strong]:text-gray-900 dark:[&_strong]:text-white">{renderText(it)}</div>
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="reading-ink my-4 space-y-2.5 pl-1 text-[15px] leading-relaxed text-gray-700 dark:text-gray-200">
          {block.items.map((it, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-mono text-[11px] font-bold border border-blue-200/60 dark:border-blue-800/60" aria-hidden="true">
                {i + 1}
              </span>
              <div className="flex-1 min-w-0 [&_strong]:text-gray-900 dark:[&_strong]:text-white">{renderText(it)}</div>
            </li>
          ))}
        </ol>
      );
    case 'callout': {
      const s = CALLOUT_STYLE[block.variant as keyof typeof CALLOUT_STYLE] ?? CALLOUT_STYLE.info;
      return (
        <div className={`p-5 my-6 rounded-xl shadow-xs ${s.cls}`}>
          <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-gray-100 mb-3 text-sm md:text-[15px]">{s.icon} {block.title ?? s.label}</div>
          <div className="text-[15px] leading-relaxed text-gray-700 dark:text-gray-300 [&_strong]:text-gray-900 dark:[&_strong]:text-white">
            {renderCalloutText(block.text)}
          </div>
        </div>
      );
    }
    case 'table':
      return (
        <div className="my-8 min-w-0 max-w-full overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700/80 bg-white dark:bg-gray-900/60 shadow-xs">
          <TableHeading title={getTableTitle(block)} />
          <div className="max-w-full overflow-x-auto">
          <table className="w-full min-w-[720px] text-[14px] text-left text-gray-800 dark:text-gray-200 border-collapse">
            <caption className="sr-only">{getTableTitle(block)}</caption>
            <thead className="text-[12.5px] font-bold uppercase tracking-wider bg-gray-50/95 dark:bg-gray-800/90 text-gray-700 dark:text-gray-200 border-b-2 border-gray-200 dark:border-gray-700">
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} className={`px-4 py-3.5 font-bold align-top ${i === 0 ? 'min-w-[170px] w-[22%]' : ''}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60">
              {block.rows.map((row, r) => (
                <tr key={r} className="hover:bg-blue-50/40 dark:hover:bg-blue-900/15 transition-colors odd:bg-transparent even:bg-gray-50/40 dark:even:bg-gray-800/25">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-4 py-3.5 align-top leading-relaxed ${c === 0 ? 'font-semibold text-gray-900 dark:text-white whitespace-normal break-normal' : 'text-gray-700 dark:text-gray-300'}`}>
                      {renderText(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          {block.caption && <div className="px-4 py-2.5 bg-gray-50/60 dark:bg-gray-800/40 border-t border-gray-200 dark:border-gray-700/80 text-xs text-gray-500 dark:text-gray-400 italic">{renderText(block.caption)}</div>}
        </div>
      );
    case 'journal':
      return (
        <div className="my-8 rounded-xl border border-gray-200 dark:border-gray-700/80 overflow-hidden bg-white dark:bg-gray-900/60 shadow-xs">
          <table className="w-full min-w-[500px] text-[15px]">
            <thead className="bg-gray-50/95 dark:bg-gray-800/90 border-b-2 border-gray-200 dark:border-gray-700">
              <tr className="text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-200">
                <th className="px-5 py-3.5 text-left">Akun</th>
                <th className="px-5 py-3.5 text-right w-36">Debit</th>
                <th className="px-5 py-3.5 text-right w-36">Kredit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/60 text-gray-800 dark:text-gray-200">
              {block.lines.map((l, i) => (
                <tr key={i} className="hover:bg-blue-50/40 dark:hover:bg-blue-900/15 transition-colors odd:bg-transparent even:bg-gray-50/40 dark:even:bg-gray-800/25">
                  <td className={`px-5 py-3.5 font-medium ${l.isCredit ? 'pl-12 text-gray-600 dark:text-gray-300' : 'text-gray-900 dark:text-white'}`}>{l.account}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-gray-700 dark:text-gray-300">{l.debit ?? ''}</td>
                  <td className="px-5 py-3.5 text-right font-mono text-gray-700 dark:text-gray-300">{l.credit ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {block.caption && <div className="px-5 py-3 bg-gray-50/60 dark:bg-gray-800/40 border-t border-gray-200 dark:border-gray-700/80 text-sm text-gray-500 dark:text-gray-400 italic">{renderText(block.caption)}</div>}
        </div>
      );
    case 'formula': {
      const isLatex = block.text.includes('\\') || block.text.includes('$');
      let mathContent = block.text;
      if (isLatex && !block.text.includes('$')) {
        const rawLines = block.text.trim().split(/\r?\n+/).map(l => l.trim()).filter(Boolean);
        if (rawLines.length > 1 && !block.text.includes('\\begin{')) {
          mathContent = `$$\n\\begin{aligned}\n${rawLines.map(l => l.startsWith('&') ? l : `& ${l}`).join(' \\\\\n')}\n\\end{aligned}\n$$`;
        } else {
          mathContent = `$$\n${block.text}\n$$`;
        }
      }
      return (
        <div className="my-6 p-4 rounded-xl bg-amber-50/70 dark:bg-slate-900/80 border border-amber-200/80 dark:border-slate-800 border-l-4 border-l-amber-500 dark:border-l-amber-400 shadow-sm transition-colors">
          <div className="text-xs uppercase tracking-wider font-bold text-amber-800 dark:text-amber-400 mb-2 flex items-center gap-1.5">
            <span>∑</span> RUMUS / FORMULA
          </div>
          <div className="text-base text-slate-900 dark:text-slate-100 overflow-x-auto py-1 font-medium">
            {renderText(mathContent)}
          </div>
          {block.note && <div className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 pt-2 border-t border-amber-200/60 dark:border-slate-800/80">{renderText(block.note)}</div>}
        </div>
      );
    }
    case 'code':
      return (
        <figure className="my-6 max-w-full overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          {block.language && <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{block.language}</div>}
          <div className="overflow-x-auto">
            <pre className="m-0 w-max min-w-full whitespace-pre px-4 py-3 font-mono text-sm text-gray-800 dark:text-gray-200"><code>{block.text}</code></pre>
          </div>
          {block.caption && <figcaption className="px-4 py-2 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500 italic">{renderText(block.caption)}</figcaption>}
        </figure>
      );
    case 'figure':
      return (
        <figure className="my-8">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg p-6 flex justify-center">
            {block.svg ? (
              <div dangerouslySetInnerHTML={{ __html: block.svg }} />
            ) : block.url ? (
              <img src={block.url} alt={block.altText ?? block.title ?? 'Visual materi'} className="w-full h-auto rounded-xl object-contain bg-white dark:bg-navy-800/40" />
            ) : null}
          </div>
          {(block.title || block.caption) && (
            <figcaption className="mt-3 text-center">
              {block.title && <span className="block text-sm font-semibold text-gray-700 dark:text-gray-300">{block.title}</span>}
              {block.caption && <span className="block text-sm text-gray-500 italic mt-1">{renderText(block.caption)}</span>}
            </figcaption>
          )}
        </figure>
      );
    case 'example':
      return (
        <div className="my-8 pl-4 border-l-4 border-emerald-500">
          <div className="font-semibold text-emerald-700 dark:text-emerald-400 mb-3">{block.title}</div>
          <div>{block.blocks.map((b, i) => <Block key={i} block={b} />)}</div>
        </div>
      );
    case 'solution-reveal':
      return <div className="my-8"><SolutionRevealBlock block={block} /></div>;
    case 'statement':
      return <div className="my-8"><StatementFull spec={block.spec} /></div>;
    case 'builder':
      return <div className="my-8"><StatementBuilder spec={block.spec} instructions={block.instructions} /></div>;
    case 'interactive-match':
      return <div className="my-8 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-800"><InteractiveMatchBuilder spec={block.spec} /></div>;
    case 'table-fill':
      return <div className="my-8 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-800"><TableFillBuilder spec={block.spec} /></div>;
    case 'journal-builder':
      return <div className="my-8 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-800"><InteractiveJournalBuilder spec={block.spec} /></div>;
    case 't-account-builder':
      return <div className="my-8 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-800"><TAccountBuilder spec={block.spec} /></div>;
    default:
      return null;
  }
}

export default function ReadingView({ course, tm, onBack, onSelectTm }: ReadingViewProps) {
  const appearance = useReaderPreferences();
  const hasLab = hasConceptLab(course.code, tm);
  const [courseContent, setCourseContent] = useState<LoadedCourseContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;
    setIsLoading(true);
    loadCourseContent(course.code).then((loaded) => {
      if (!isActive) return;
      setCourseContent(loaded);
      setIsLoading(false);
    }).catch(() => {
      if (isActive) setIsLoading(false);
    });
    return () => { isActive = false; };
  }, [course.code]);

  const reading = useMemo(() => {
    const source = courseContent?.readings[tm];
    return source ? withTableTitles(source) : undefined;
  }, [courseContent, tm]);
  const outlineItems = useMemo(() => reading ? buildReadingOutline(reading.blocks) : [], [reading]);
  const tms = useMemo(() => Object.keys(courseContent?.readings ?? {}).map(Number).sort((a, b) => a - b), [courseContent]);
  const idx = tms.indexOf(tm);
  const prevTm = idx > 0 ? tms[idx - 1] : null;
  const nextTm = idx >= 0 && idx < tms.length - 1 ? tms[idx + 1] : null;

  const { isDone, toggle } = useStudyProgress();
  const key = materialKey(course.code, tm);
  const done = isDone(key);

  useEffect(() => {
    document.body.classList.add('reading-mode-active');
    return () => document.body.classList.remove('reading-mode-active');
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [tm]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (e.defaultPrevented || target?.closest('input, textarea, select, button, a, [contenteditable="true"], [role="dialog"], [role="region"], .overflow-x-auto')) {
        return;
      }
      
      if (e.key === 'ArrowLeft' && prevTm) {
        e.preventDefault();
        onSelectTm(prevTm);
      } else if (e.key === 'ArrowRight' && nextTm) {
        e.preventDefault();
        onSelectTm(nextTm);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevTm, nextTm, onSelectTm, onBack]);

  if (isLoading) {
    return <div className="py-28 text-center text-sm font-semibold text-gray-500">Memuat materi…</div>;
  }

  if (!reading) {
    return (
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <button onClick={onBack} className="flex items-center gap-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 mb-6 text-sm font-medium">
          <ArrowLeft size={16} /> Kembali
        </button>
        <p className="text-gray-500">Rangkuman untuk TM {tm} belum tersedia.</p>
      </div>
    );
  }

  return (
    <LearningScope key={`${course.code}:${tm}`} courseCode={course.code} tm={tm} reading={reading}>
    <div className="-mt-16 mx-auto max-w-7xl px-4 md:px-8">
      <div style={appearance.style} className="learning-reader reading-layout grid min-w-0 gap-8 lg:grid-cols-[minmax(0,48rem)_16.5rem] xl:grid-cols-[minmax(0,50rem)_17.5rem] lg:justify-center xl:gap-10">
        <article data-learning-reading className="min-w-0 pb-6">
          <div className="reading-toolbar sticky z-30 mb-4 flex items-center gap-2 border">
            <span className="ml-3 flex-1 truncate text-sm">{course.code} · TM {tm}</span>
            <ReaderPreferences {...appearance} />
          </div>
          <CourseHeader courseName={course.name} reading={reading} onBack={onBack} />
          <ReadingStudyPath reading={reading} courseCode={course.code} hasLab={hasLab} />
          <QuickPracticeLink />

          <div className="mb-6"><TTSPlayer title={reading.title} intro={reading.intro} blocks={reading.blocks} /></div>
          <ReadingOutline items={outlineItems} variant="mobile" />

          <div className="reading-document min-w-0">
            {reading.blocks.map((block: ContentBlock, index: number) => (
              <div key={index} id={studyBlockId(block, index)} tabIndex={-1} className={`reading-block-anchor min-w-0 scroll-mt-24 md:scroll-mt-0${block.kind === 'p' ? ' learning-narrative' : ''}`}>
                <Block block={block} />
              </div>
            ))}
          </div>

          {hasLab && <ConceptLab courseCode={course.code} tm={tm} />}
          <QuickPractice reading={reading} />
          <footer className="reading-completion mt-14 border-t border-gray-200 pt-7 dark:border-gray-800 md:mt-16 md:pt-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">Selesai membaca?</p>
            <h2 className="mt-1.5 text-lg font-bold text-gray-900 dark:text-white">Catat progres, lalu lanjutkan saat siap.</h2>
            <button type="button" onClick={() => toggle(key)} className={`mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-4 font-bold transition-colors ${done ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-300' : 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700 dark:border-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500'}`}>
              <Check size={20} strokeWidth={done ? 3 : 2} /> {done ? 'Tandai belum selesai' : 'Tandai sudah dipelajari'}
            </button>

            <nav className="reading-essential-nav mt-5 grid grid-cols-2 gap-3" aria-label="Navigasi materi">
              <button type="button" onClick={() => prevTm && onSelectTm(prevTm)} disabled={!prevTm} className="flex min-h-12 min-w-0 items-center gap-2 rounded-xl border border-gray-200 px-3 text-left text-sm font-semibold text-gray-700 transition-colors hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-800 dark:hover:bg-blue-950/30">
                <ChevronLeft size={17} className="shrink-0" /> <span className="truncate">{prevTm ? `TM ${prevTm} sebelumnya` : 'Awal materi'}</span>
              </button>
              <button type="button" onClick={() => nextTm && onSelectTm(nextTm)} disabled={!nextTm} className="flex min-h-12 min-w-0 items-center justify-end gap-2 rounded-xl border border-gray-200 px-3 text-right text-sm font-semibold text-gray-700 transition-colors hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:border-blue-800 dark:hover:bg-blue-950/30">
                <span className="truncate">{nextTm ? `TM ${nextTm} berikutnya` : 'Akhir materi'}</span> <ChevronRight size={17} className="shrink-0" />
              </button>
            </nav>
          </footer>
        </article>

        <ReadingOutline items={outlineItems} variant="desktop" />
      </div>
    </div>
    </LearningScope>
  );
}
