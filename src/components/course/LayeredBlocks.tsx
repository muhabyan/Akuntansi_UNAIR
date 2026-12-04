// Presentation of layered readings (Reading.layout 'layered'): open Fondasi and main sections, the four callout tiers,
// closed "pendalaman" blocks, write-first self checks, stacked tables on phones, source chips and the reading-time
// estimate. Every text shown here comes from the data unchanged; only the button labels and hints are written here.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, ArrowUp, ChevronDown, ChevronUp, Eye, Info, Layers, Lightbulb, PencilLine } from 'lucide-react';
import type { CalloutVariant, ContentBlock } from '../../types';
import { renderText } from './MarkdownContent';
import TableHeading from './TableHeading';
import LearningNote from './LearningNote';
import { useLearningScope } from './LearningScope';
import { InsideBoxContext, useInsideBox, useLayered } from './layeredContext';

/** A paragraph that is only a source reference: `(ARENS p.3)`, *Sumber: ...*, or one opening with a bold
 *  Sumber label (**Sumber:** ..., **Sumber utama:** ...). */
export function isSourceOnly(text: string): boolean {
  const trimmed = text.trim();
  return /^`\([^`]*\)`$/.test(trimmed) || /^\*Sumber: [^*]+\*$/.test(trimmed) || /^\*\*Sumber[^*:]*:\*\*/.test(trimmed);
}

/** A source reference line: small and muted, its markdown (bold, italic) kept but not coloured. */
export function SourceLine({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    let active = true;
    const measure = () => {
      if (!active) return;
      const temporarilyClamped = !content.classList.contains('line-clamp-2');
      if (temporarilyClamped) content.classList.add('line-clamp-2');
      const exceedsTwoLines = content.scrollHeight > content.clientHeight + 1;
      if (temporarilyClamped) content.classList.remove('line-clamp-2');
      setOverflowing(exceedsTwoLines);
      if (!exceedsTwoLines) setExpanded(false);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    if (content.parentElement) observer.observe(content.parentElement);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [text, expanded]);

  return (
    <div className="layered-source my-2 text-xs leading-5 text-gray-500 dark:text-gray-400 [&_p]:m-0 [&_p]:leading-5 [&_p]:text-inherit dark:[&_p]:text-inherit [&_strong]:font-semibold [&_strong]:text-inherit dark:[&_strong]:text-inherit [&_em]:text-inherit dark:[&_em]:text-inherit">
      <div ref={contentRef} className={expanded ? '' : 'line-clamp-2'}>{renderText(text)}</div>
      {overflowing && (
        <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="mt-1 min-h-7 font-semibold text-accent underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
          {expanded ? 'Sembunyikan sumber' : 'Lihat semua sumber'}
        </button>
      )}
    </div>
  );
}

/** A table cell such as "1. Kumpulkan fakta", "+ Penjualan kredit" or a header "#" is a label, not markdown structure:
 *  escape the leading marker so markdown keeps it as text instead of making a list, heading or quote. */
export const literalLeadingMarker = (text: string) =>
  text.replace(/^(\d+)\. /, '$1\\. ').replace(/^([-+*]) /, '\\$1 ').replace(/^(#+|>)(?=\s|$)/, '\\$1');

/** Short markdown (e.g. a table header with **bold**) rendered inline, inheriting the surrounding colour and size. */
export function InlineMarkdown({ text, unwrapParagraph = false }: { text: string; unwrapParagraph?: boolean }) {
  return (
    <span className="[&_p]:m-0 [&_p]:inline [&_p]:text-inherit dark:[&_p]:text-inherit [&_p]:leading-[inherit] [&_strong]:text-inherit dark:[&_strong]:text-inherit">
      {renderText(literalLeadingMarker(text), { unwrapParagraph })}
    </span>
  );
}

/** One body size for all layered reading text. */
export const LAYERED_BODY = 'text-base leading-[1.7] md:text-[16.5px]';

const EYEBROW: Record<'fondasi' | 'main' | 'latihan', string> = { fondasi: 'Fondasi', main: '', latihan: 'Latihan' };

/** A section laid out like the other course readings (PJK301): no card, an eyebrow label and a numbered heading. */
export function LayeredSection({ title, layer, source, children }: { title?: string; layer: 'fondasi' | 'main' | 'latihan'; source?: string; children: ReactNode }) {
  if (!title) return <div className="layered-section-plain">{children}</div>;
  const [, number, text] = /^(\d+\.)\s+([\s\S]*)$/.exec(title) ?? [title, '', title];
  return (
    <section className={`layered-section layered-section--${layer} pt-4 md:pt-6`}>
      {EYEBROW[layer] && <div className="mb-1 text-[10.5px] font-black uppercase tracking-[0.24em] text-gold-600 dark:text-gold/80">{EYEBROW[layer]}</div>}
      <h2 className="flex gap-2 font-display text-xl font-black leading-tight text-slate-900 dark:text-slate-100 md:text-2xl md:leading-tight">
        {number && <span className="shrink-0 text-blue-500 dark:text-blue-400">{number}</span>}
        <span className="min-w-0">{text}</span>
      </h2>
      {source && <SourceLine text={source} />}
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

const GIST_LABEL = '[&_p>strong:first-child]:mb-1 [&_p>strong:first-child]:block [&_p>strong:first-child]:text-[11px] [&_p>strong:first-child]:font-semibold [&_p>strong:first-child]:uppercase [&_p>strong:first-child]:tracking-[0.08em] [&_p>strong:first-child]:text-gray-600 dark:[&_p>strong:first-child]:text-gray-400';

/** A field label (stacked-table column name, callout label): small, uppercase and letter-spaced, so labels differ
 *  from the near-black values by shape as well as colour; gray-600 keeps AA contrast on tinted boxes too. */
export const FIELD_LABEL = 'text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-600 dark:text-gray-400';

const CALLOUT_STYLE: Partial<Record<CalloutVariant, { box: string; Icon?: typeof Info; icon?: string }>> = {
  // Intinya: an inline left rule with a light tint, its leading **Intinya:** as a small label line. Definisi/Aturannya
  // stay a plain quote (no tint, no label).
  gist: { box: `border-l-[3px] border-gray-400 bg-gray-500/[0.05] py-2.5 pl-4 pr-3 text-gray-900 dark:border-gray-500 dark:bg-white/[0.04] dark:text-gray-100 ${GIST_LABEL}` },
  warning: { box: 'rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 dark:bg-amber-500/10', Icon: AlertTriangle, icon: 'text-amber-600 dark:text-amber-300' },
  info: { box: 'rounded-xl border border-sky-500/35 bg-sky-500/10 px-4 py-3 dark:bg-sky-500/[0.07]', Icon: Lightbulb, icon: 'text-sky-600 dark:text-sky-300' },
  note: { box: 'rounded-xl bg-gray-100 px-4 py-3 text-gray-700 dark:bg-gray-800/60 dark:text-gray-300', Icon: Info, icon: 'text-gray-500 dark:text-gray-400' },
  quote: { box: 'ml-1 border-l-2 border-gray-300 pl-4 text-gray-800 dark:border-gray-600 dark:text-gray-200' },
};

/** Inside a pendalaman, self-check or pembahasan box the same tiers keep their colour as a left rule only. */
const FLAT_CALLOUT_BOX: Partial<Record<CalloutVariant, string>> = {
  gist: `border-l-[3px] border-gray-400 pl-4 text-gray-900 dark:border-gray-500 dark:text-gray-100 ${GIST_LABEL}`,
  warning: 'border-l-[3px] border-amber-500/70 pl-4',
  info: 'border-l-[3px] border-sky-500/60 pl-4',
  note: 'border-l-[3px] border-gray-300 pl-4 text-gray-700 dark:border-gray-600 dark:text-gray-300',
};

/** Tier 1 gist, tier 2 warning (Jebakan ujian), tier 3 info (Interpretasi/Perbandingan), tier 4 note; plus the plain quote. */
export function LayeredCallout({ variant, title, text }: { variant: CalloutVariant; title?: string; text: string }) {
  const style = CALLOUT_STYLE[variant] ?? CALLOUT_STYLE.note!;
  const box = (useInsideBox() && FLAT_CALLOUT_BOX[variant]) || style.box;
  const { Icon } = style;
  const titleParts = title?.match(/^([^:]{2,32}):\s*(.+)$/);
  return (
    <div className={`layered-callout layered-callout--${variant} max-w-[70ch] ${LAYERED_BODY} ${box}`}>
      {title && (
        <div className="mb-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          {titleParts ? <><span className="text-[11px] font-bold uppercase tracking-[0.1em] text-accent">{titleParts[1]}</span><span className="text-sm font-semibold normal-case tracking-normal text-ink">{titleParts[2]}</span></> : <span className="text-sm font-semibold normal-case tracking-normal text-ink">{title}</span>}
        </div>
      )}
      <div className={Icon ? 'flex gap-2.5' : undefined}>
        {Icon && <Icon size={17} aria-hidden="true" className={`mt-1 shrink-0 ${style.icon}`} />}
        <div className="reading-ink min-w-0 flex-1 [&_p]:leading-[1.7]">{renderText(text)}</div>
      </div>
    </div>
  );
}

export function PendalamanBlock({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="layered-pendalaman rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 w-full items-center gap-2 rounded-xl px-4 py-2.5 text-left text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800/50"
      >
        <Layers size={16} aria-hidden="true" className="shrink-0 text-gray-400" />
        <span className="min-w-0 flex-1">{open ? 'Tutup pendalaman' : 'Buka pendalaman'}: {title}</span>
        {open ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
      </button>
      {open && (
        <div className="space-y-4 border-t border-dashed border-gray-300 px-4 pb-4 pt-4 dark:border-gray-700">
          <InsideBoxContext.Provider value>{children}</InsideBoxContext.Provider>
        </div>
      )}
    </div>
  );
}

const MIN_WORDS = 5;

export function SelfCheckCard({ question, signal, children }: { question: string; signal?: string; children: ReactNode }) {
  const learningScope = useLearningScope();
  const [draft, setDraft] = useState('');
  const [tried, setTried] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const words = draft.trim().split(/\s+/).filter(Boolean).length;
  const canReveal = tried || words >= MIN_WORDS;
  return (
    <div className="layered-self-check rounded-xl border border-gray-200 p-4 dark:border-gray-700 md:p-5">
      {/* An empty question means the task is stated just above the card (e.g. a scenario's facts table). */}
      {question && <div className={`reading-ink max-w-[70ch] text-gray-900 dark:text-gray-100 ${LAYERED_BODY}`}>{renderText(question)}</div>}
      <label className={`block text-xs font-bold text-gray-600 dark:text-gray-300 ${question ? 'mt-3' : ''}`}>
        <span className="flex items-center gap-1.5"><PencilLine size={14} aria-hidden="true" /> Tulis jawabanmu dulu</span>
        <textarea
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rows={3}
          maxLength={4000}
          placeholder={learningScope ? "Jawab dengan kata-katamu sendiri. Simpan catatan bila diperlukan." : "Jawab dengan kata-katamu sendiri. Tidak disimpan."}
          className="mt-1.5 block w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-normal leading-6 text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100"
        />
      </label>
      {!revealed ? (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!canReveal}
            onClick={() => setRevealed(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-4 text-sm font-bold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500 dark:disabled:bg-gray-800 dark:disabled:text-gray-500"
          >
            <Eye size={15} aria-hidden="true" /> Lihat contoh jawaban
          </button>
          {!canReveal && (
            <button type="button" onClick={() => setTried(true)} className="min-h-11 rounded-lg px-3 text-sm font-semibold text-gray-600 underline-offset-4 hover:underline dark:text-gray-300">
              Saya sudah mencoba
            </button>
          )}
          {!canReveal && <p className="w-full text-xs text-gray-500 dark:text-gray-400">Tulis minimal {MIN_WORDS} kata, atau tekan "Saya sudah mencoba".</p>}
        </div>
      ) : (
        <div className="mt-4 space-y-3 border-t border-gray-200 pt-4 dark:border-gray-700">
          <InsideBoxContext.Provider value>
            {children}
            {signal && <LayeredCallout variant="note" text={signal} />}
          </InsideBoxContext.Provider>
        </div>
      )}
      <LearningNote question={question} draft={draft} revealed={revealed} onRestore={setDraft} />
    </div>
  );
}

/** Narrow-screen view of a table: one row per block, the first cell as its title, empty cells left out; the table
 *  itself is rendered separately for wider screens. On its own it is one "Tabel materi" box with divided rows, like the
 *  desktop table card; inside another box (pendalaman, self-check, pembahasan) the rows are only divided, so boxes
 *  never nest. In a layered reading cells use the layered text style; elsewhere they render exactly as the desktop
 *  table's cells and the first column keeps its header too.
 *
 *  `stackBelow` says where it takes over, and must match the class on the table it replaces:
 *  'lg' (1024px) for the shared reading frame, whose launcher insets leave less than the 42rem a desktop table needs;
 *  'sm' (640px) for a single table opted in with stackOnMobile, where only phones are too narrow. */
export function StackedTable({ headers, rows, label, caption, warning = false, stackBelow = 'lg' }: { headers: string[]; rows: string[][]; label: string; caption?: string; warning?: boolean; stackBelow?: 'lg' | 'sm' }) {
  // Written out so Tailwind keeps both classes: a template string would not be picked up by the class scanner.
  const hideAbove = stackBelow === 'sm' ? 'sm:hidden' : 'lg:hidden';
  const flat = useInsideBox();
  const layered = useLayered();
  const isSource = (header: string) => layered && /^sumber$/i.test(header.trim());
  const body = layered ? LAYERED_BODY : 'text-[15px] leading-relaxed';
  const cellText = (text: string) => (layered ? renderText(literalLeadingMarker(text)) : <div className="whitespace-pre-line">{renderText(text)}</div>);
  const headerText = (header: string) => (layered ? <InlineMarkdown text={header} /> : header);
  const footer = (caption || warning) && (
    <div className={`border-t border-gray-200 py-3 text-xs leading-relaxed dark:border-gray-700/70 ${flat ? 'px-0' : 'px-4'} ${warning ? 'bg-amber-50 font-medium text-amber-900 dark:bg-amber-400/10 dark:text-amber-200' : 'text-slate-600 dark:text-slate-400'}`}>
      {warning && <span className="mr-1 font-black">⚠</span>}
      {caption ? renderText(caption) : '[Perlu pemeriksaan manual]'}
    </div>
  );
  const list = (
    <div className={`layered-stacked-table divide-y divide-gray-200 dark:divide-gray-700/70 ${flat ? 'border-y border-gray-200 dark:border-gray-700/70' : ''}`}>
      {rows.map((row, r) => (
        <div key={r} className={flat ? 'py-4' : 'px-4 py-5'}>
          {/* Layered cards leave the first column unlabelled (the package's rule); elsewhere every header stays visible. */}
          {!layered && headers[0]?.trim() && <div className={`mb-1 ${FIELD_LABEL}`}>{headers[0]}</div>}
          {/* The card title: a step larger and bolder than the values below it. */}
          <div className="reading-ink text-[17px] font-bold leading-snug text-gray-900 dark:text-gray-100 [&_p]:leading-snug">{cellText(row[0] ?? '')}</div>
          <dl className="mt-3 space-y-2.5">
            {headers.slice(1).map((header, c) =>
              !(row[c + 1] ?? '').trim() ? null : isSource(header) ? (
                <dd key={c} className="text-xs text-gray-500 dark:text-gray-400"><InlineMarkdown text={header} />: {row[c + 1]}</dd>
              ) : (
                <div key={c}>
                  <dt className={FIELD_LABEL}>{headerText(header)}</dt>
                  <dd className={`reading-ink mt-0.5 text-gray-800 dark:text-gray-200 ${body}`}>{cellText(row[c + 1] ?? '')}</dd>
                </div>
              ),
            )}
          </dl>
        </div>
      ))}
    </div>
  );
  if (flat) {
    return (
      <div className={hideAbove}>
        <TableHeading title={label} flat />
        {list}
        {footer}
      </div>
    );
  }
  return (
    <div className={`layered-table-box overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700/70 dark:bg-gray-900/90 ${hideAbove}`}>
      <TableHeading title={label} />
      {list}
      {footer}
    </div>
  );
}

const plainWords = (text: string) =>
  text
    .replace(/`\([^`]*\)`/g, ' ')
    .replace(/[*`#>|]/g, ' ')
    .replace(/\[[ xX]\]/g, ' ')
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

function countWords(block: ContentBlock): number {
  switch (block.kind) {
    case 'section':
      return (block.title ? plainWords(block.title) : 0) + block.blocks.reduce((sum, nested) => sum + countWords(nested), 0);
    case 'h2': case 'h3': case 'callout':
      return plainWords(block.text);
    case 'p':
      return isSourceOnly(block.text) ? 0 : plainWords(block.text);
    case 'ul': case 'ol':
      return block.items.reduce((sum, item) => sum + plainWords(item), 0);
    case 'table': {
      const keep = block.headers.map((header) => !/^sumber$/i.test(header.trim()));
      return [block.headers, ...block.rows].reduce((sum, row) => sum + row.reduce((s, cell, c) => s + (keep[c] ? plainWords(cell) : 0), 0), 0);
    }
    default:
      return 0; // pendalaman, self-check, solution-reveal: not part of layers 2 and 3
  }
}

/** Reading time from layers 2 (Fondasi) and 3 (main sections) only, at 180 words per minute. */
export function estimateLayeredReading(blocks: ContentBlock[]) {
  return estimateReadingTime(blocks.filter(block => block.kind === 'section' && block.layer !== 'latihan'));
}

export function estimateReadingTime(blocks: ContentBlock[]) {
  const words = blocks.reduce((sum, block) => sum + countWords(block), 0);
  return { words, minutes: Math.max(1, Math.round(words / 180)) };
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    // Only after about two screens, so it never competes with the Pintu masuk.
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  if (!visible) return null;
  // Portal: the reading article animates with a transform, which would pin a fixed button to the article.
  // On phones it sits right above the study utility dock button (44px, 0.75rem from the bottom and right edges).
  return createPortal(
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Kembali ke atas"
      title="Kembali ke atas"
      className="layered-back-to-top fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] right-3 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-lg shadow-gray-900/10 backdrop-blur dark:border-gray-700 dark:bg-gray-900/95 dark:text-gray-200 md:bottom-4 md:right-4 lg:hidden"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>,
    document.body,
  );
}
