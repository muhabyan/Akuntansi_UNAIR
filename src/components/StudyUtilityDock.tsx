import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Play, Pause, RotateCcw, Bot, Clock3, MessageSquare, MessageSquarePlus, PanelRightOpen, X } from 'lucide-react';

export const studyTools = [
  { label: 'AI Tutor', icon: Bot, event: 'open-ai-tutor', description: 'Bahas konsep atau langkah perhitungan' },
  { label: 'Kelas Global', icon: MessageSquare, event: 'open-global-chat', description: 'Diskusikan soal dengan mahasiswa lain' },
  { label: 'Pomodoro', icon: Clock3, event: 'open-pomodoro', description: 'Atur timer fokus dan jeda' },
  { label: 'Usulan dan koreksi', icon: MessageSquarePlus, event: 'open-material-request', description: 'Minta materi atau laporkan kekeliruan' },
] as const;

const openToolsEvent = 'akuntansihub:open-study-tools';

export function openStudyTools() {
  window.dispatchEvent(new Event(openToolsEvent));
}

export function CourseToolsButton() {
  return (
    <button type="button" className="course-tool-access" aria-haspopup="dialog" aria-controls="study-utility-menu"
      onClick={openStudyTools}>
      <PanelRightOpen size={17} aria-hidden="true" /> Alat belajar
    </button>
  );
}

type Timer = {
  time: string; running: boolean; focus: boolean; progress: number;
  toggle: () => void; reset: () => void; showFull: () => void;
};
export default function StudyUtilityDock({ timer }: {timer: Timer}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function show() {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      window.dispatchEvent(new Event('akuntansihub:close-utility'));
      dialog.showModal();
      setOpen(true);
    }
    function hide() { dialogRef.current?.close(); }
    window.addEventListener('akuntansihub:utility-open', hide);
    window.addEventListener(openToolsEvent, show);
    return () => { window.removeEventListener(openToolsEvent, show); window.removeEventListener('akuntansihub:utility-open', hide); };
  }, []);

  return <>
    <div data-open={open} data-counting={timer.running || undefined} className="study-utility-dock ah-tool-rail fixed z-[90]">
      <button type="button" aria-label="Buka alat belajar" aria-controls="study-utility-menu" aria-haspopup="dialog"
        aria-expanded={open} title="Alat belajar" onClick={openStudyTools}
        className="ml-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-300">
        <PanelRightOpen size={19} aria-hidden="true" /><span className="tool-caption">{timer.running ? timer.time : 'Alat belajar'}</span>
      </button>
    </div>
    {createPortal(
      <dialog ref={dialogRef} id="study-utility-menu" className="study-tools-dialog" aria-labelledby="study-tools-title"
        onClose={() => setOpen(false)}
        onClick={e => {
          if (e.target !== e.currentTarget) return;
          const rect = e.currentTarget.getBoundingClientRect();
          if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) e.currentTarget.close();
        }}>
        <header>
          <h2 id="study-tools-title">Alat belajar</h2>
          <button type="button" aria-label="Tutup alat belajar" onClick={() => dialogRef.current?.close()}><X size={19} /></button>
        </header>
        <section className="focus-clock" aria-label="Pomodoro">
          <button type="button" className="clock-face" aria-label="Buka Pomodoro" onClick={() => {dialogRef.current?.close();timer.showFull();}}>
            <span>Pomodoro <ArrowUpRight size={14} /></span>
            <strong role="timer">{timer.time}</strong>
            <small>{timer.focus ? 'Sesi fokus' : 'Istirahat'}</small>
          </button>
          <button type="button" className="clock-toggle" aria-label={timer.running ? 'Jeda penghitung waktu' : 'Mulai penghitung waktu'} onClick={timer.toggle}>
            <svg viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="25" pathLength="100" strokeDasharray="100" strokeDashoffset={timer.progress}/></svg>
            {timer.running ? <Pause size={19} fill="currentColor"/> : <Play size={19} fill="currentColor"/>}
          </button>
          <button type="button" className="clock-reset" aria-label="Atur ulang waktu" onClick={timer.reset}><RotateCcw size={17}/></button>
        </section>
        {studyTools.filter(item => item.event !== 'open-pomodoro').map(({ label, icon: Icon, event, description }) =>
          <button key={event} className="study-tool-choice" data-tool={event} type="button" onClick={() => {
            dialogRef.current?.close();
            window.dispatchEvent(new Event(event));
          }}>
            <Icon size={20} aria-hidden="true" /><span><strong>{label}</strong><small>{description}</small></span><ArrowUpRight size={15} aria-hidden="true" />
          </button>)}
      </dialog>, document.body)}
  </>;
}
