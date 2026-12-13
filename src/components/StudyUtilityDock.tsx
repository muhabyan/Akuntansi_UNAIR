import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Bot, Clock3, MessageSquare, MessageSquarePlus, PanelRightOpen, X } from 'lucide-react';

export const studyTools = [
  { label: 'AI Tutor', icon: Bot, event: 'open-ai-tutor', description: 'Tanya tentang materi' },
  { label: 'Kelas Global', icon: MessageSquare, event: 'open-global-chat', description: 'Diskusi dengan pengguna lain' },
  { label: 'Pomodoro', icon: Clock3, event: 'open-pomodoro', description: 'Atur timer fokus dan jeda' },
  { label: 'Request Materi & Feedback', icon: MessageSquarePlus, event: 'open-material-request', description: 'Usulkan materi atau laporkan kendala' },
] as const;

const openToolsEvent = 'akuntansihub:open-study-tools';

export function CourseToolsButton() {
  return (
    <button type="button" className="course-tool-access" aria-haspopup="dialog" aria-controls="study-utility-menu"
      onClick={() => window.dispatchEvent(new Event(openToolsEvent))}>
      <PanelRightOpen size={17} aria-hidden="true" /> Alat belajar
    </button>
  );
}

export default function StudyUtilityDock() {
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
    window.addEventListener(openToolsEvent, show);
    return () => window.removeEventListener(openToolsEvent, show);
  }, []);

  return <>
    <div data-open={open} className="study-utility-dock ah-tool-rail fixed z-[90]">
      <button type="button" aria-label="Buka alat belajar" aria-controls="study-utility-menu" aria-haspopup="dialog"
        aria-expanded={open} title="Alat belajar" onClick={() => window.dispatchEvent(new Event(openToolsEvent))}
        className="ml-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-300">
        <span className="tool-caption">Alat belajar</span><PanelRightOpen size={19} aria-hidden="true" />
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
        {studyTools.map(({ label, icon: Icon, event, description }) =>
          <button key={event} className="study-tool-choice" type="button" onClick={() => {
            dialogRef.current?.close();
            window.dispatchEvent(new Event(event));
          }}>
            <Icon size={20} aria-hidden="true" /><span><strong>{label}</strong><small>{description}</small></span><ArrowUpRight size={15} aria-hidden="true" />
          </button>)}
      </dialog>, document.body)}
  </>;
}
