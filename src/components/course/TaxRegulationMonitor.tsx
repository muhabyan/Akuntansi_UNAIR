import { ArrowUpRight, ChevronDown, Scale } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  baseline, jakartaDay, keepLatest, TAX_REFERENCES, TAX_SOURCES, validTaxSnapshot,
  type TaxItem, type TaxSnapshot, type TaxResult,
} from '../../../lib/tax-data.mjs';

const storageKey = 'akuntansihub:tax:v1';
const dateFormat = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Jakarta' });
const formatDay = (day: string) => dateFormat.format(new Date(day));

function readSaved() {
  try {
    const prior: unknown = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (validTaxSnapshot(prior)) return keepLatest(baseline, prior);
  } catch { /* Private browsing may disable storage. */ }
  return baseline;
}

function SourceStatus({ row, pending }: { row: TaxResult; pending: boolean }) {
  const current = row.status === 'fresh' && row.asOf === jakartaDay();
  return <span className="text-xs font-normal text-slate-600 dark:text-slate-300">
    {pending ? 'Memeriksa…' : current ? 'Diperiksa hari ini' : 'Salinan ' + formatDay(row.asOf)}
  </span>;
}

function DocumentLink({ item, history }: { item: TaxItem; history?: boolean }) {
  return <a href={item.url} target="_blank" rel="noopener noreferrer"
    className="group flex min-h-11 items-start justify-between gap-3 rounded py-2.5 hover:underline focus-visible:outline-offset-4">
    <span className="min-w-0 break-words">
      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <strong className="text-blue-800 dark:text-blue-300">{item.number}</strong>
        <time dateTime={item.date} className="text-xs text-slate-600 dark:text-slate-300">
          {history ? 'Riwayat ' : 'Tanggal peraturan '}{formatDay(item.date)}
        </time>
      </span>
      <span className="mt-1 block text-sm leading-relaxed">{item.title}</span>
    </span>
    <ArrowUpRight size={16} className="mt-0.5 shrink-0" aria-hidden />
  </a>;
}

export default function TaxRegulationMonitor({ courseCode, expanded = false }: { courseCode: string; expanded?: boolean }) {
  const [data, setData] = useState<TaxSnapshot>(readSaved);
  const [pending, setPending] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;
    const timer = window.setTimeout(() => controller.abort(), 12_000);
    async function update() {
      try {
        const response = await fetch('/api/tax-regulations', { signal: controller.signal });
        if (!response.ok) return;
        const payload: unknown = await response.json();
        if (disposed || !validTaxSnapshot(payload)) return;
        const result = keepLatest(payload, readSaved());
        setData(result);
        localStorage.setItem(storageKey, JSON.stringify(result));
      } catch { /* Keep verified saved links available offline. */ }
      finally {
        window.clearTimeout(timer);
        if (!disposed) setPending(false);
      }
    }
    void update();
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  if (courseCode !== 'PJK201' && courseCode !== 'PJK301') return null;
  const history = data.sources[courseCode];
  const index = data.sources.djp;
  const today = jakartaDay();
  const count = [history, index].filter(row => row.status === 'fresh' && row.asOf === today).length;
  return <details open={expanded} className="group mb-5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
    <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-xl px-4 py-3 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
      <Scale aria-hidden size={19} className="shrink-0 text-blue-700 dark:text-blue-300" />
      <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <strong>Peraturan pajak</strong>
        <span role="status" className="text-xs text-slate-600 dark:text-slate-300">
          {pending ? 'Memeriksa sumber…' : count ? count + ' dari 2 sumber diperiksa hari ini' : 'Menampilkan salinan tersimpan'}
        </span>
      </span>
      <ChevronDown aria-hidden size={16} className="shrink-0 group-open:rotate-180" />
    </summary>
    <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-700">
      <h3 className="flex flex-wrap items-baseline justify-between gap-1 font-semibold">
        <a href={TAX_SOURCES[courseCode]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
          JDIH Kemenkeu · Riwayat {TAX_REFERENCES[courseCode]}
        </a>
        <SourceStatus row={history} pending={pending} />
      </h3>
      <DocumentLink item={history.items[0]} history />
      <h3 className="mt-2 flex flex-wrap items-baseline justify-between gap-1 border-t border-slate-200 pt-3 font-semibold dark:border-slate-700">
        <a href={TAX_SOURCES.djp} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">DJP · Halaman pertama</a>
        <SourceStatus row={index} pending={pending} />
      </h3>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {index.items.map(item => <li key={item.number}><DocumentLink item={item} /></li>)}
      </ul>
      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        Pemeriksaan harian mencakup entri teratas riwayat JDIH dan hingga lima peraturan DJP. Periksa masa berlaku di dokumen resmi. Materi dan kunci jawaban tidak berubah otomatis.
      </p>
    </div>
  </details>;
}
