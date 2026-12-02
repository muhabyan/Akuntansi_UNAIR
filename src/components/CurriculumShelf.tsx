import { useEffect, useRef, type PointerEvent } from 'react';
import { LockKeyhole } from 'lucide-react';
import type { Semester } from '../types';
import '../styles/curriculum-shelf.css';

const SUBJECTS = [
  { cover: 'Dasar Akuntansi' },
  { cover: 'Akuntansi & Pajak' },
  { cover: 'Keuangan & Sistem' },
  { cover: 'Audit & Manajemen' },
  { cover: 'Teori & Riset' },
  { cover: 'Analisis & Pelaporan', spine: 'Pelaporan' },
  { cover: 'Konsentrasi & Pilihan', spine: 'Konsentrasi' },
  { cover: 'Skripsi & Tugas Akhir', spine: 'Tugas Akhir' },
];

interface CurriculumShelfProps {
  semesters: readonly Semester[];
  activeId?: string | null;
  onSelect: (semesterId: string) => void;
  className?: string;
  ariaLabel?: string;
  controls?: string;
}

interface MouseDrag {
  pointerId: number;
  fromX: number;
  fromScroll: number;
  moving: boolean;
}

export default function CurriculumShelf({
  semesters,
  activeId,
  onSelect,
  className,
  ariaLabel = 'Rak semester',
  controls,
}: CurriculumShelfProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const drag = useRef<MouseDrag | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    const selected = viewport?.querySelector<HTMLElement>('.curriculum-shelf-volume[data-selected]');
    if (!viewport || !selected) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveal = () => {
      if (viewport.closest('[inert]')) return;
      const left = selected.offsetLeft;
      if (left >= viewport.scrollLeft && left + selected.offsetWidth <= viewport.scrollLeft + viewport.clientWidth) return;
      const inset = Number.parseFloat(window.getComputedStyle(viewport).scrollPaddingInlineStart) || 0;
      viewport.scrollTo({ left: Math.max(0, left - inset), behavior: reducedMotion ? 'instant' : 'smooth' });
    };
    reveal();
    // Check again once the cover has opened to its full width.
    if (reducedMotion) return;
    selected.addEventListener('transitionend', reveal, { once: true });
    return () => selected.removeEventListener('transitionend', reveal);
  }, [activeId]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    suppressClick.current = false;
    const viewport = event.currentTarget;
    if (viewport.scrollWidth <= viewport.clientWidth) return;
    drag.current = {
      pointerId: event.pointerId,
      fromX: event.clientX,
      fromScroll: viewport.scrollLeft,
      moving: false,
    };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const distance = event.clientX - gesture.fromX;
    const viewport = event.currentTarget;
    if (!gesture.moving) {
      if (Math.abs(distance) < 6) return;
      viewport.setPointerCapture(event.pointerId);
      viewport.setAttribute('data-dragging', '');
      gesture.moving = true;
      suppressClick.current = true;
    }
    viewport.scrollLeft = gesture.fromScroll - distance;
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    drag.current = null;
    const viewport = event.currentTarget;
    viewport.removeAttribute('data-dragging');
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
  }

  return (
    <div className={className ? `curriculum-shelf ${className}` : 'curriculum-shelf'}>
      <div className="curriculum-shelf-viewport" ref={viewportRef}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onPointerLeave={event => { if (!drag.current?.moving) finishDrag(event); }}
        onClickCapture={event => {
          if (event.detail && suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}>
        <ol className="curriculum-shelf-rail" aria-label={ariaLabel}>
          {semesters.map(semester => {
            const folio = String(semester.number).padStart(2, '0');
            const subject = SUBJECTS[semester.number - 1];
            const selected = activeId === semester.id && !semester.locked;
            return (
              <li className="curriculum-shelf-volume" key={semester.id} data-volume={semester.number}
                data-selected={selected || undefined} data-locked={semester.locked || undefined}>
                <button type="button" className="curriculum-shelf-book"
                  aria-label={semester.locked ? `${semester.title}, belum tersedia` : semester.title}
                  aria-expanded={semester.locked || !controls ? undefined : selected}
                  aria-controls={semester.locked ? undefined : controls}
                  aria-pressed={semester.locked || controls ? undefined : selected}
                  disabled={semester.locked} onClick={() => onSelect(semester.id)}>
                  <span className="curriculum-shelf-object" aria-hidden="true">
                    <span className="curriculum-shelf-cover">
                      <span className="curriculum-shelf-cover-number">{folio}</span>
                      <span className="curriculum-shelf-cover-title">{subject?.cover ?? semester.title}</span>
                      <span className="curriculum-shelf-print" />
                      <span className="curriculum-shelf-cover-status">
                        {semester.locked ? 'Belum tersedia' : `${semester.totalSks} SKS`}
                      </span>
                    </span>
                    <span className="curriculum-shelf-spine">
                      <span className="curriculum-shelf-spine-number">{folio}</span>
                      <span className="curriculum-shelf-spine-title">{subject?.spine ?? subject?.cover ?? semester.title}</span>
                      {semester.locked && <LockKeyhole className="curriculum-shelf-lock" size={14} />}
                    </span>
                    <span className="curriculum-shelf-edge" />
                    <span className="curriculum-shelf-head" />
                    <span className="curriculum-shelf-back" />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
