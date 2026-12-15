import { useEffect, useState } from 'react';
import EssayBank from './EssayBank';
import QuizView from './QuizView';
import type { Course } from '../types';
import { getBankSoal } from '../data/banksoal/nonPte';
import { UAS_BANK, UAS_ESSAY_BY_ID, auditRiskResult, materialityResult, ratioResult, opinionResult, remainingSeconds } from '../data/pbri/uasAssessment';
import { UAS_MOCKS } from '../data/pbri/uasMocks';
import type { UasEssay } from '../data/pbri/uasEssayTypes';
import { UAS_EXPLANATIONS } from '../data/pbri/uasExplanations';

const button = 'min-h-11 rounded-lg border border-line px-3 py-2 text-sm font-semibold text-ink hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';
const field = 'w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink';
const panel = 'min-w-0 rounded-xl border border-line bg-surface p-4 sm:p-5 space-y-4';
const format = (n: number) => n.toLocaleString('id-ID', { maximumFractionDigits: 2 });
const number = (s: string) => s.trim() === '' ? NaN : Number(s);

function TableAnswer({ item }: { item: UasEssay }) {
  const headers = item.id === 'T20' ? ['Kondisi', 'Dasar', 'Opini', 'Alasan']
    : item.id === 'T15' ? ['Temuan & COSO', 'Kontrol', 'TOC', 'Respons lanjutan']
    : ['T17','T18'].includes(item.id) ? ['Temuan & kelemahan', 'Kontrol kualitas', 'Tindakan', 'Bukti perbaikan']
    : ['Temuan & risiko/asersi', 'Kontrol', 'TOC', 'Substantive/bukti'];
  const rows = item.answer.split('\n').map(row => row.split(' | '));
  if (rows.some(row => row.length !== headers.length)) return <p className="whitespace-pre-line">{item.answer}</p>;
  return <div className="space-y-3" aria-label="Model jawaban tabel">
    {rows.map((row, index) => <dl key={index} className="grid gap-2 rounded-lg border border-line p-3 sm:grid-cols-2">
      {row.map((value, col) => <div key={col} className="min-w-0"><dt className="text-xs font-semibold text-secondary">{headers[col]}</dt><dd className="break-words text-ink">{value}</dd></div>)}
    </dl>)}
    <p className="text-xs text-secondary">Di kertas ujian, susun empat kolom sesuai label di atas. Setiap kelompok adalah satu baris.</p>
  </div>;
}

function AnswerGuide({ item }: { item: UasEssay }) {
  return <div className="space-y-3 border-t border-line pt-3 text-sm leading-7 text-ink">
    <p className="font-bold">Model jawaban · {item.standard}</p>
    {item.category === 'table' ? <TableAnswer item={item} /> : item.parts ? <div className="space-y-3">{item.parts.map((part,index)=><div key={index}><p className="font-semibold">{String.fromCharCode(97+index)}. {part.question} ({part.points} poin)</p><p className="whitespace-pre-line break-words">{part.answer}</p></div>)}</div> : <p className="whitespace-pre-line break-words">{item.answer}</p>}
    <div className="rounded-lg border border-line p-3"><p className="font-semibold">Mengapa jawabannya demikian?</p><p>{UAS_EXPLANATIONS[item.id][1]}</p></div>
    <p><strong>Rubrik:</strong> {item.rubric}</p>
    <p><strong>Alternatif:</strong> {item.alternative}</p>
    <p><strong>Kesalahan umum:</strong> {item.mistake}</p>
    <p><strong>Kata kunci:</strong> {item.keywords}</p>
  </div>;
}

function MockExam() {
  const [selected, setSelected] = useState(UAS_MOCKS[0].id);
  const [mode, setMode] = useState<'exam' | 'practice'>('exam');
  const [status, setStatus] = useState<'idle' | 'active' | 'ended'>('idle');
  const [deadline, setDeadline] = useState(0);
  const [seconds, setSeconds] = useState(110 * 60);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [scores, setScores] = useState<Record<string, string>>({});
  const [expired, setExpired] = useState(false);
  const mock = UAS_MOCKS.find(item => item.id === selected)!;
  const items = mock.ids.map(id => UAS_ESSAY_BY_ID.get(id)!);
  useEffect(() => {
    if (status !== 'active' || mode !== 'exam') return;
    const tick = () => {
      const left = remainingSeconds(deadline, Date.now());
      setSeconds(left);
      if (left === 0) { setExpired(true); setStatus('ended'); }
    };
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [deadline, status, mode]);
  useEffect(() => {
    if (status !== 'active') return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [status]);

  const start = () => {
    setAnswers({}); setScores({}); setExpired(false);
    setSeconds(110 * 60); setDeadline(Date.now() + 110 * 60 * 1000); setStatus('active');
  };
  const scoreValid = (item: UasEssay) => {
    const raw = scores[item.id] ?? '';
    const n = number(raw);
    return Number.isFinite(n) && n >= 0 && n <= item.points;
  };
  const allScored = items.every(scoreValid);
  const score = items.reduce((sum, item) => sum + (scoreValid(item) ? number(scores[item.id]) : 0), 0);
  const labels = ['1a', '1b', '2a', '2b', '3'];
  return <section className={panel} aria-label="Simulator UAS PBR I">
    <div><h3 className="text-xl font-bold text-ink">Simulasi UAS · 110 menit</h3><p className="text-sm leading-6 text-secondary">10 paket berbeda, 100 poin per paket. Kerjakan di kertas atau gunakan kotak jawaban. Tidak ada AI grading; nilai sendiri menggunakan rubrik. Jawaban tidak disimpan setelah meninggalkan halaman.</p></div>
    {status === 'idle' ? <>
      <label className="block text-sm text-ink">Paket<select className={field} value={selected} onChange={event => setSelected(event.target.value)}>{UAS_MOCKS.map(item => <option key={item.id} value={item.id}>{item.id} · {item.title}</option>)}</select></label>
      <label className="block text-sm text-ink">Mode<select className={field} value={mode} onChange={event => setMode(event.target.value as 'exam' | 'practice')}><option value="exam">Simulasi tertutup (timer, kunci setelah selesai)</option><option value="practice">Latihan biasa (buka pembahasan per soal)</option></select></label>
      <button className={button + ' bg-elevated'} type="button" onClick={start}>Mulai {mode === 'exam' ? 'ujian' : 'latihan'}</button>
    </> : <>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line p-3">
        <span className="font-bold text-ink">{mock.id} · {mock.title}</span>
        {status === 'active' && mode === 'exam' && <span className="font-mono text-xl tabular-nums text-ink" role="timer" aria-label="Waktu tersisa">{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</span>}
        {status === 'ended' && <span role="status" className="text-sm text-secondary">{expired ? 'Waktu habis. Pembahasan dibuka.' : 'Selesai. Pembahasan dibuka.'}</span>}
      </div>
      <p className="text-sm text-secondary">1a–b: 20 poin · 2a–b: tabel 20 poin · 3a–d: kasus 60 poin. Gunakan kalkulator fisik pada simulasi tertutup.</p>
      {items.map((item, index) => <article key={item.id} className="space-y-3 rounded-lg border border-line p-3 sm:p-4">
        <h4 className="font-bold text-ink">Soal {labels[index]} · {item.points} poin</h4>
        <p className="whitespace-pre-line text-sm leading-7 text-ink">{item.question}</p>
        {item.parts?.map((part, j) => <p key={j} className="text-sm leading-6 text-ink">{String.fromCharCode(97 + j)}. {part.question} ({part.points} poin)</p>)}
        <label className="block text-sm text-secondary">Catatan jawaban<textarea rows={item.category === 'case' ? 10 : 5} className={field + ' mt-1 resize-y'} value={answers[item.id] ?? ''} readOnly={status === 'ended'} onChange={event => setAnswers(old => ({ ...old, [item.id]: event.target.value }))} /></label>
        {status === 'ended' ? <><AnswerGuide item={item} /><label className="block text-sm text-secondary">Nilai mandiri (0–{item.points})<input type="number" min={0} max={item.points} step="0.5" className={field} value={scores[item.id] ?? ''} onChange={event => setScores(old => ({ ...old, [item.id]: event.target.value }))} /></label>{scores[item.id] !== undefined && scores[item.id] !== '' && !scoreValid(item) && <p role="alert" className="text-sm text-ink">Masukkan angka dalam rentang yang benar.</p>}</> : mode === 'practice' ? <details><summary className="cursor-pointer font-semibold text-ink">Buka model jawaban</summary><AnswerGuide item={item} /></details> : null}
      </article>)}
      {status === 'active' ? <button className={button} type="button" onClick={() => { if (window.confirm('Akhiri sesi? Pembahasan akan dibuka dan jawaban dikunci.')) setStatus('ended'); }}>Akhiri dan buka pembahasan</button> : <><p className="font-bold text-ink" role="status">{allScored ? 'Total nilai mandiri: ' + format(score) + ' / 100' : 'Isi semua nilai mandiri sesuai rubrik untuk melihat total.'}</p><button className={button} type="button" onClick={() => { setStatus('idle'); setAnswers({}); setScores({}); }}>Pilih paket lain</button></>}
    </>}
  </section>;
}

function AuditTools() {
  const [risk, setRisk] = useState(['5','80','50']);
  const [mat, setMat] = useState(['900','5','75']);
  const [ratio, setRatio] = useState(['7300','1000']);
  const [ratioMode, setRatioMode] = useState<'ratio' | 'days' | 'margin'>('days');
  const [evidence, setEvidence] = useState<'known' | 'limited'>('known');
  const [material, setMaterial] = useState(true);
  const [pervasive, setPervasive] = useState(false);
  const [checks, setChecks] = useState<string[]>([]);
  const dr = auditRiskResult(number(risk[0]), number(risk[1]), number(risk[2]));
  const m = materialityResult(number(mat[0]), number(mat[1]), number(mat[2]));
  const rr = ratioResult(number(ratio[0]), number(ratio[1]), ratioMode);
  const update = (values: string[], index: number, value: string) => values.map((s, i) => i === index ? value : s);
  const tasks = ['Dapat membedakan existence, occurrence dan completeness.', 'Dapat menghitung DR, DSO, DIO, GPM dan materiality tanpa catatan.', 'Dapat menulis risk–assertion–TOC–substantive–evidence.', 'Dapat membedakan known misstatement vs scope limitation.', 'Sudah mengerjakan tiga workshop tanpa melihat kunci.', 'Sudah mencoba satu paket 110 menit dan menilai dengan rubrik.'];
  return <div className="grid min-w-0 gap-4">
    <section className={panel}><h3 className="font-bold text-ink">Audit risk model calculator</h3><p className="text-sm text-secondary">DR = AR / (IR × CR). Persentase adalah ilustrasi, bukan metode penilaian wajib.</p><div className="grid gap-2 sm:grid-cols-3">{['AR target (%)','IR (%)','CR (%)'].map((label,i)=><label className="text-sm text-ink" key={label}>{label}<input type="number" min={0} max={100} className={field} value={risk[i]} onChange={e=>setRisk(update(risk,i,e.target.value))}/></label>)}</div><p role="status" className="font-semibold text-ink">{dr===null?'Masukkan AR 0–100, IR dan CR lebih dari 0 sampai 100.':'Allowable DR: '+format(dr)+'%'+(dr>100?' (model menghasilkan >100%; tidak dapat digunakan sebagai probabilitas, tinjau asumsi).':'')}</p></section>
    <section className={panel}><h3 className="font-bold text-ink">Materiality calculator</h3><p className="text-sm text-secondary">Benchmark dan persentase merupakan asumsi latihan. Satuan hasil sama dengan benchmark.</p><div className="grid gap-2 sm:grid-cols-3">{['Benchmark','Overall (%)','Performance (% overall)'].map((label,i)=><label className="text-sm text-ink" key={label}>{label}<input type="number" className={field} value={mat[i]} onChange={e=>setMat(update(mat,i,e.target.value))}/></label>)}</div><p role="status" className="font-semibold text-ink">{m?'Overall: '+format(m[0])+' · Performance: '+format(m[1]):'Benchmark dan persentase harus positif; performance di bawah 100%.'}</p></section>
    <section className={panel}><h3 className="font-bold text-ink">Financial ratio calculator</h3><label className="block text-sm text-ink">Rumus<select className={field} value={ratioMode} onChange={e=>setRatioMode(e.target.value as typeof ratioMode)}><option value="ratio">Rasio A / B (current, quick, turnover, debt/equity)</option><option value="days">DSO/DIO = 365 / (A / B)</option><option value="margin">Gross margin = (sales − COGS) / sales</option></select></label><p className="text-sm text-secondary">{ratioMode==='days'?'A = net credit sales atau COGS; B = rata-rata piutang atau inventory.':ratioMode==='margin'?'A = sales; B = COGS.':'A dan B mengikuti definisi rasio yang dipilih.'}</p><div className="grid gap-2 sm:grid-cols-2">{['A','B'].map((label,i)=><label className="text-sm text-ink" key={label}>{label}<input type="number" className={field} value={ratio[i]} onChange={e=>setRatio(update(ratio,i,e.target.value))}/></label>)}</div><p role="status" className="font-semibold text-ink">{rr===null||!Number.isFinite(rr)?'Data tidak valid.':format(rr)+(ratioMode==='days'?' hari':ratioMode==='margin'?'%':'x')}</p></section>
    <section className={panel}><h3 className="font-bold text-ink">Audit opinion decision tree</h3><p className="text-sm text-secondary">SA705, penyederhanaan untuk satu isu. Going concern dan kasus lain memerlukan analisis tambahan.</p><label className="block text-sm text-ink">Kondisi bukti<select className={field} value={evidence} onChange={e=>setEvidence(e.target.value as typeof evidence)}><option value="known">Bukti cukup, salah saji diketahui</option><option value="limited">Bukti tidak cukup setelah prosedur alternatif</option></select></label><label className="flex items-start gap-2 text-sm text-ink"><input type="checkbox" checked={material} onChange={e=>setMaterial(e.target.checked)}/> Dampak aktual/potensial material</label><label className="flex items-start gap-2 text-sm text-ink"><input type="checkbox" checked={pervasive} disabled={!material} onChange={e=>setPervasive(e.target.checked)}/> Dampak pervasive</label><p className="font-bold text-ink" role="status">{opinionResult(evidence,material,pervasive)}</p></section>
    <section className={panel}><h3 className="font-bold text-ink">Exam readiness checklist</h3><p className="text-sm text-secondary">{checks.length} / {tasks.length} diperiksa sendiri. Bukan prediksi nilai.</p>{tasks.map(task=><label key={task} className="flex items-start gap-2 text-sm text-ink"><input type="checkbox" checked={checks.includes(task)} onChange={e=>setChecks(old=>e.target.checked?[...old,task]:old.filter(x=>x!==task))}/>{task}</label>)}</section>
  </div>;
}

export default function Aka201UasPractice({ course }: { course: Course }) {
  const [tab, setTab] = useState<'bank'|'mock'|'tools'|'legacy'|'quiz'>('bank');
  const tabs = [{id:'bank',label:'80 essay'},{id:'mock',label:'10 simulasi UAS'},{id:'tools',label:'Alat belajar'},{id:'legacy',label:'Bank lama'},{id:'quiz',label:'Pilihan & isian'}] as const;
  return <div className="space-y-4 min-w-0">
    <div className={panel}><h2 className="text-lg font-bold text-ink">Persiapan UAS PBR I</h2><p className="text-sm text-secondary leading-6">Latihan TM1–15 berdasarkan sumber yang tersedia; bukan bocoran soal. Review materi dan tiga workshop tersedia pada kartu Review UAS di materi pasca-UTS.</p><p className="text-sm leading-6 text-ink"><strong>Mulai dari sini:</strong> K01 atau K12 (kasus 60 poin), T01/T02 (tabel), N01/N03/N11 (hitungan). Cari berdasarkan ID atau pilih TM utama. Buka pembahasan setelah mencoba sendiri; bagian “Mengapa” menjelaskan logika, bukan sekadar kunci.</p><div className="flex flex-wrap gap-2" role="group" aria-label="Jenis latihan PBR I">{tabs.map(item=><button key={item.id} type="button" aria-pressed={tab===item.id} className={button+(tab===item.id?' bg-elevated border-accent':'')} onClick={()=>{if(tab==='mock'&&item.id!=='mock'&&!window.confirm('Keluar dari simulasi? Sesi dan jawaban tidak disimpan.'))return;setTab(item.id);}}>{item.label}</button>)}</div></div>
    {tab==='bank'&&<EssayBank items={UAS_BANK} title="80 Essay UAS PBR I" compact renderAnswer={bankItem => { const item = UAS_ESSAY_BY_ID.get(bankItem.question.split(" · ")[0]); return item ? <AnswerGuide item={item}/> : bankItem.answerGuide; }}/>}
    {tab==='mock'&&<MockExam/>}
    {tab==='tools'&&<AuditTools/>}
    {tab==='legacy'&&<EssayBank items={getBankSoal(course.code)} title="Bank Soal Sebelumnya" compact/>}
    {tab==='quiz'&&<QuizView course={course} mode="practice"/>}
  </div>;
}
