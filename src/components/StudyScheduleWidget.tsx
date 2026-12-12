import { teachingNumber } from '../lib/meetingNumber';
import { useEffect, useRef, useState } from 'react';
import { Calendar, Check, ChevronRight, Clock, Pencil, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { canonicalCourseCode } from '../lib/legacyCourseCodes';
import { localScheduleDate, scheduleTimestamp, useStudySchedule, type StudySchedule } from '../hooks/useStudySchedule';
import { ALL_COURSES } from '../data/courseData';
import ScheduleAddModal from './ScheduleAddModal';

interface StudyScheduleWidgetProps {
  onOpenCourseDirectly: (courseCode: string, activityId: string) => void;
}

const aliases: Record<string, string> = {
  akm1: 'AKK201', 'akm 1': 'AKK201', akbi: 'AKM201', biaya: 'AKM201', pajak: 'PJK201', pjk: 'PJK201',
  pengbis: 'MNU101', bisnis: 'MNU101', pte: 'EKT109', ekonomi: 'EKT109', stat: 'MAS122', statistik: 'MAS122',
  etika: 'AKA103', akd: 'AKK106', dasar: 'AKK106',
};
const activities: Record<string, string> = {
  'quiz-uts': 'Kuis pra-UTS', 'quiz-uas': 'Kuis pra-UAS', quiz: 'Kuis interaktif',
  'bank-soal': 'Bank soal', flashcard: 'Flashcard',
};
const dateFormat = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
const rowActionClass = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg px-2.5 text-sm font-semibold text-muted hover:bg-elevated disabled:opacity-40';
const previewCount = 5;

function normalizeCourseCode(code: string) {
  return aliases[code.toLowerCase()] ?? canonicalCourseCode(code.toUpperCase());
}

function activityLabel(id: string, code: string) {
  return id.startsWith('tm-') ? `Tatap muka ${teachingNumber(code,Number(id.slice(3)))}` : activities[id] ?? id;
}

interface Editor {
  owner: string;
  schedule?: StudySchedule;
}

export default function StudyScheduleWidget({ onOpenCourseDirectly }: StudyScheduleWidgetProps) {
  const { user } = useAuth();
  const { schedules, loading, error, reload, addSchedules, updateSchedule, markDone, deleteSchedule } = useStudySchedule();
  const [editor, setEditor] = useState<Editor | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [pending, setPending] = useState<ReadonlySet<string>>(() => new Set());
  const [mutationError, setMutationError] = useState<{ owner: string; message: string } | null>(null);
  const rowsInFlight = useRef(new Set<string>());
  const addButton = useRef<HTMLButtonElement>(null);
  const owner = user?.id;

  useEffect(() => {
    if (!owner) return;
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, [owner]);

  if (!owner) return null;

  const today = localScheduleDate(new Date(now));
  const active = schedules.filter(schedule => !schedule.is_done);
  const overdue = active.filter(schedule => scheduleTimestamp(schedule) < now).reverse();
  const overdueIds = new Set(overdue.map(schedule => schedule.id));
  const upcoming = active.filter(schedule => !overdueIds.has(schedule.id));
  const visible = expanded ? upcoming : upcoming.slice(0, previewCount);
  const todaySchedules = visible.filter(schedule => schedule.date === today);
  const futureSchedules = visible.filter(schedule => schedule.date !== today);
  const completed = schedules.filter(schedule => schedule.is_done).reverse();
  const actingEditor = editor?.owner === owner ? editor : null;

  async function save(date: string, time: string, courseCode: string, targets: string[]) {
    const items = targets.map(activity_id => ({ course_code: courseCode, activity_id, date, time }));
    if (!items.length) return false;
    return actingEditor?.schedule
      ? updateSchedule(actingEditor.schedule.id, items[0])
      : addSchedules(items);
  }

  function closeEditor() {
    setEditor(null);
    requestAnimationFrame(() => {
      if (document.activeElement === document.body) addButton.current?.focus();
    });
  }

  async function runRowAction(schedule: StudySchedule, action: 'done' | 'delete', trigger: HTMLButtonElement) {
    if (!owner) return;
    const key = `${owner}:${schedule.id}`;
    if (rowsInFlight.current.has(key)) return;
    rowsInFlight.current.add(key);
    setPending(new Set(rowsInFlight.current));
    setMutationError(null);
    try {
      const ok = await (action === 'done' ? markDone(schedule.id) : deleteSchedule(schedule.id));
      if (!ok) {
        setMutationError({ owner, message: action === 'done' ? 'Jadwal belum bisa ditandai selesai. Coba lagi.' : 'Jadwal belum bisa dihapus. Coba lagi.' });
      } else {
        requestAnimationFrame(() => {
          if (!trigger.isConnected && document.activeElement === document.body) addButton.current?.focus();
        });
      }
    } finally {
      rowsInFlight.current.delete(key);
      setPending(new Set(rowsInFlight.current));
    }
  }

  function renderSchedule(schedule: StudySchedule) {
    const code = normalizeCourseCode(schedule.course_code);
    const course = ALL_COURSES.find(entry => entry.course.code === code)?.course;
    const title = course?.name ?? code;
    const time = scheduleTimestamp(schedule);
    const dateLabel = Number.isNaN(time) ? schedule.date : dateFormat.format(time);
    const isPending = pending.has(`${owner}:${schedule.id}`);
    return (
      <li key={schedule.id} className="flex flex-col justify-between gap-2 border-b border-line px-3 py-2 last:border-0 sm:flex-row sm:items-center">
        <button type="button" disabled={!course} onClick={() => onOpenCourseDirectly(code, schedule.activity_id)}
          className="flex min-h-12 min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-elevated disabled:cursor-default disabled:hover:bg-transparent">
          <span className="min-w-0 flex-1">
            <span className="block break-words font-bold">{title}</span>
            <span className="block text-sm text-muted">{activityLabel(schedule.activity_id,code)}</span>
            <time dateTime={`${schedule.date}T${schedule.time}`} className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <Clock size={14} className="shrink-0" aria-hidden="true" />
              {dateLabel} · {schedule.time.slice(0, 5)}
            </time>
          </span>
          {course && <ChevronRight size={18} className="shrink-0 text-muted" aria-hidden="true" />}
        </button>
        <div className="flex flex-wrap justify-end gap-1">
          {!schedule.is_done && <>
            <button type="button" disabled={isPending} className={rowActionClass}
              onClick={() => owner && setEditor({ owner, schedule })} aria-label={`Ubah jadwal ${title}`}>
              <Pencil size={16} aria-hidden="true" /> Ubah
            </button>
            <button type="button" disabled={isPending} className={rowActionClass}
              aria-label={`Tandai selesai jadwal ${title}`} onClick={event => void runRowAction(schedule, 'done', event.currentTarget)}>
              <Check size={17} aria-hidden="true" /> Selesai
            </button>
          </>}
          <button type="button" disabled={isPending} className={rowActionClass}
            aria-label={`Hapus jadwal ${title}`} title="Hapus jadwal" onClick={event => void runRowAction(schedule, 'delete', event.currentTarget)}>
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </li>
    );
  }

  return (
    <section className="w-full space-y-4 pt-8" aria-label="Jadwal belajar">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight">Jadwal belajar</h2>
        <button ref={addButton} type="button" onClick={() => setEditor({ owner })}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-3 text-sm font-bold text-white hover:bg-blue-800">
          <Plus size={17} aria-hidden="true" /> Tambah jadwal
        </button>
      </header>

      {loading && <p role="status" className="text-sm text-muted">Memuat jadwal…</p>}
      {error && (
        <div role="alert" className="flex flex-wrap items-center gap-2 rounded-lg border border-line px-3 py-2">
          <p className="text-sm font-semibold">{error}</p>
          <button type="button" className={rowActionClass} onClick={reload}>Muat ulang</button>
        </div>
      )}
      {mutationError?.owner === owner && <p role="alert" className="text-sm font-semibold text-rose-700 dark:text-rose-300">{mutationError.message}</p>}

      {!loading && !error && active.length === 0 && (
        <p className="flex items-start gap-2 rounded-lg border border-dashed border-line px-4 py-3 text-sm text-muted">
          <Calendar size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
          Belum ada jadwal aktif. Pilih materi atau latihan yang ingin kamu kerjakan.
        </p>
      )}
      {todaySchedules.length > 0 && (
        <section aria-label="Hari ini">
          <h3 className="mb-2 text-lg font-bold">Hari ini</h3>
          <ul className="rounded-xl border border-line bg-surface">{todaySchedules.map(renderSchedule)}</ul>
        </section>
      )}
      {futureSchedules.length > 0 && (
        <section aria-label="Mendatang">
          <h3 className="mb-2 text-lg font-bold">Mendatang</h3>
          <ul className="rounded-xl border border-line bg-surface">{futureSchedules.map(renderSchedule)}</ul>
        </section>
      )}
      {upcoming.length > previewCount && (
        <button type="button" className={rowActionClass} aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
          {expanded ? 'Ringkas jadwal mendatang' : `Lihat semua ${upcoming.length} jadwal mendatang`}
        </button>
      )}
      {overdue.length > 0 && (
        <details className="rounded-xl border border-line bg-surface">
          <summary className="cursor-pointer px-4 py-3 font-bold text-rose-700 dark:text-rose-300">Terlewat ({overdue.length})</summary>
          <ul className="border-t border-line">{overdue.map(renderSchedule)}</ul>
        </details>
      )}
      {completed.length > 0 && (
        <details className="rounded-xl border border-line bg-surface">
          <summary className="cursor-pointer px-4 py-3 font-bold">Selesai ({completed.length})</summary>
          <ul className="border-t border-line">{completed.map(renderSchedule)}</ul>
        </details>
      )}

      {actingEditor && <ScheduleAddModal
        key={`${owner}:${actingEditor.schedule?.id ?? 'new'}`}
        editing={Boolean(actingEditor.schedule)}
        initial={actingEditor.schedule && {
          date: actingEditor.schedule.date,
          time: actingEditor.schedule.time,
          courseCode: normalizeCourseCode(actingEditor.schedule.course_code),
          activityId: actingEditor.schedule.activity_id,
        }}
        currentActiveCount={active.length}
        onClose={closeEditor}
        onSave={save}
      />}
    </section>
  );
}
