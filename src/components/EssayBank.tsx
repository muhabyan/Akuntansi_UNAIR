// =============================================================
// src/components/EssayBank.tsx — bank soal esai/praktik AKBI.
// Batch UI/UX 5: lebih nyaman sebagai ruang kerja kasus tanpa
// mengubah isi soal, instruksi, rubrik, atau panduan jawaban.
// =============================================================
import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronRight, Clock, FileText, PenLine, Search, Target } from 'lucide-react';
import type { BankSoal } from '../types';

const LABEL: Record<string, string> = {
  essay: 'Esai',
  case: 'Kasus',
  calculation: 'Hitungan',
  'concept-check': 'Konsep',
  journal: 'Jurnal',
  report: 'Laporan',
  worksheet: 'Worksheet',
  table: 'Tabel',
  'cost-sheet': 'Cost Sheet',
  't-account': 'Akun T',
};

/** Text written with a newline keeps its line breaks; text without one renders exactly as before. */
const BREAKS = 'whitespace-pre-line';
const keepsBreaks = (text: string) => text.includes('\n');

function DetailList({ title, items, icon, preserveBreaks = false }: { title: string; items?: string[]; icon?: ReactNode; preserveBreaks?: boolean }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="rounded-2xl border border-line bg-surface/52 p-4">
      <p className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-accent">{icon} {title}</p>
      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-7 text-secondary">
        {items.map((item, idx) => (
          <li key={idx} className={preserveBreaks && keepsBreaks(item) ? BREAKS : undefined}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

function itemMeeting(item: BankSoal) {
  return item.scope?.match(/^TM\s+(\d+)(?=\s*:|$)/i)?.[1];
}

export default function EssayBank({ items, title = 'Bank Soal Esai & Kasus', compact = false, renderAnswer }: { items: BankSoal[]; title?: string; compact?: boolean; renderAnswer?: (item: BankSoal) => ReactNode }) {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [meeting, setMeeting] = useState('all');

  const types = useMemo(() => Array.from(new Set(items.map((item) => item.type))), [items]);
  const meetings = useMemo(() => [...new Set(items.map(itemMeeting).filter((tm): tm is string => Boolean(tm)))].sort((a, b) => Number(a) - Number(b)), [items]);
  const filtered = useMemo(() => {
    const q = normalize(query);
    return items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => typeFilter === 'all' || item.type === typeFilter)
      .filter(({ item }) => meeting === 'all' || itemMeeting(item) === meeting)
      .filter(({ item }) => {
        if (!q) return true;
        const haystack = normalize([
          item.question,
          item.scope ?? '',
          item.difficulty ?? '',
          item.context ?? '',
          ...(item.data ?? []),
          ...(item.instructions ?? []),
          ...(item.outputFormat ?? []),
          item.answerGuide,
        ].join(' '));
        return haystack.includes(q);
      });
  }, [items, query, typeFilter, meeting]);

  if (items.length === 0) return null;

  return (
    <div className="animate-fade-in-up">
      {compact ? (
        <section className="practice-panel mb-5" aria-label="Filter esai dan kasus">
          <div className="practice-panel-heading">
            <div><h3>Latihan terbuka</h3><p>Kerjakan soal, lalu buka panduan untuk memeriksa hasilnya.</p></div>
            <span className="practice-count" role="status">{filtered.length} soal</span>
          </div>
          <div className="practice-bank-filters">
            <label className="practice-field"><span>Cari soal</span><input type="search" placeholder="Topik atau kata kunci" value={query} onChange={event => setQuery(event.target.value)} /></label>
            <label className="practice-field"><span>Pertemuan</span><select aria-label="Pertemuan" value={meeting} onChange={event => setMeeting(event.target.value)}>
              <option value="all">Semua TM</option>
              {meetings.map(tm => <option key={tm} value={tm}>TM {tm}</option>)}
            </select></label>
            <label className="practice-field"><span>Jenis soal</span><select aria-label="Jenis soal" value={typeFilter} onChange={event => setTypeFilter(event.target.value)}>
              <option value="all">Semua jenis</option>
              {types.map(type => <option key={type} value={type}>{LABEL[type] ?? type}</option>)}
            </select></label>
          </div>
        </section>
      ) : <section className="learning-surface mb-5 overflow-hidden">
        <div className="bg-calm-aurora px-5 py-5 md:px-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="eyebrow mb-2">Bank Soal Praktik</div>
              <h3 className="flex items-center gap-3 font-display text-2xl font-black text-ink md:text-3xl"><PenLine className="text-accent" /> {title}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">Kerjakan sebagai latihan praktik: susun laporan, jurnal, schedule/worksheet, tabel perhitungan, dan analisis sesuai instruksi. Buka panduan setelah mencoba menyusun jawaban sendiri.</p>
            </div>
            <div className="rounded-2xl border border-line/70 bg-surface/38 p-4 text-sm">
              <div className="flex justify-between gap-8"><span className="text-muted">Total soal</span><span className="font-black text-ink">{items.length}</span></div>
              <div className="mt-1 flex justify-between gap-8"><span className="text-muted">Tampil</span><span className="font-black text-accent">{filtered.length}</span></div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 border-t border-line/65 p-4 md:grid-cols-[1fr_auto] md:p-5">
          <label className="relative block">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari topik, laporan, jurnal, worksheet, FIFO..."
              className="w-full rounded-2xl border border-line bg-surface px-10 py-3 text-sm text-ink outline-none focus:border-accent"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setTypeFilter('all')} className={`rounded-2xl border px-3 py-2 text-xs font-black ${typeFilter === 'all' ? 'border-gray-900 bg-gray-900 text-white' : 'border-line bg-elevated text-secondary hover:border-accent/50'}`}>Semua</button>
            {types.map((type) => (
              <button key={type} onClick={() => setTypeFilter(type)} className={`rounded-2xl border px-3 py-2 text-xs font-black ${typeFilter === type ? 'border-gray-900 bg-gray-900 text-white' : 'border-line bg-elevated text-secondary hover:border-accent/50'}`}>{LABEL[type] ?? type}</button>
            ))}
          </div>
        </div>
      </section>}

      <div className="space-y-3.5">
        {filtered.map(({ item: b, index: originalIndex }, visibleIndex) => (
          <div key={originalIndex} className="essay-question-card overflow-hidden rounded-[1.35rem] border border-line bg-surface/78 shadow-sm">
            <button type="button" aria-expanded={Boolean(open[originalIndex])} onClick={() => setOpen((prev) => ({ ...prev, [originalIndex]: !prev[originalIndex] }))} className="w-full p-4 text-left transition-colors hover:bg-elevated/45 md:p-5">
              <div className="flex items-start gap-3">
                {!compact && <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-accent/25 bg-accent/10 text-sm font-black text-accent">{visibleIndex + 1}</span>}
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap gap-2 text-[11px]">
                    <span className="rounded-full border border-accent/20 bg-accent/10 px-2.5 py-1 font-black uppercase tracking-[0.14em] text-accent">{LABEL[b.type] ?? b.type}</span>
                    {b.scope && <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-muted"><Target size={12} /> {b.scope}</span>}
                    {b.difficulty && <span className="rounded-full border border-line px-2.5 py-1 text-muted">{b.difficulty}</span>}
                    {b.estimatedTime && <span className="inline-flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-muted"><Clock size={12} /> {b.estimatedTime}</span>}
                  </div>
                  <span className="block text-sm font-semibold leading-7 text-ink md:text-[15px]">{b.question}</span>
                </div>
                <ChevronRight size={18} className={`mt-1 shrink-0 text-muted transition-transform ${open[originalIndex] ? 'rotate-90' : ''}`} />
              </div>
            </button>

            {open[originalIndex] && (
              <div className="space-y-3 border-t border-line/65 px-4 pb-4 pt-4 md:px-5 md:pb-5">
                {b.context && (
                  <div className="rounded-2xl border border-line bg-surface/52 p-4 text-sm leading-7 text-secondary">
                    <span className="font-black text-accent">Konteks: </span>{b.context}
                  </div>
                )}
                <DetailList title="Data Kasus" items={b.data} icon={<FileText size={14} />} />
                <DetailList title="Instruksi Pengerjaan" items={b.instructions} icon={<Target size={14} />} />
                <DetailList title="Format Jawaban yang Diminta" items={b.outputFormat} icon={<FileText size={14} />} />
                <DetailList title="Rubrik Ringkas" items={b.rubric} icon={<ListChecksIcon />} preserveBreaks />
                {compact ? (
                  <details className="practice-answer-guide">
                    <summary>Panduan jawaban</summary>
                    {renderAnswer ? renderAnswer(b) : <div className={keepsBreaks(b.answerGuide) ? BREAKS : undefined}>{b.answerGuide}</div>}
                  </details>
                ) : <div className={`rounded-2xl border border-accent/22 bg-accent/10 p-4 text-sm leading-7 text-secondary${keepsBreaks(b.answerGuide) ? ` ${BREAKS}` : ''}`}>
                  <span className="font-black text-accent">Panduan jawaban: </span>{b.answerGuide}
                </div>}
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="learning-card p-8 text-center text-sm text-muted">Tidak ada soal yang cocok dengan filter saat ini.</div>
      )}

      {!compact && <p className="mt-4 rounded-2xl border border-line/70 bg-surface/35 px-4 py-3 text-xs leading-6 text-muted">Panduan jawaban bersifat kerangka pembanding. Untuk jawaban esai, susunan laporan, langkah hitung, dan alasan klasifikasi tetap harus ditulis lengkap.</p>}
    </div>
  );
}

function ListChecksIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 18h8"/></svg>;
}
