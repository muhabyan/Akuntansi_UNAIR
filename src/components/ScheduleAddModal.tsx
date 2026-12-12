import { teachingNumber } from '../lib/meetingNumber';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Calendar, Check, X } from 'lucide-react';
import { ALL_COURSES } from '../data/courseData';
import { courseHasDraftReadings, publishedMeetingCount } from '../data/courses/readingPublication';
import { localScheduleDate, MAX_ACTIVE_SCHEDULES, scheduleTimestamp } from '../hooks/useStudySchedule';

interface SchedulePrefill {
  date?: string;
  time?: string;
  courseCode?: string;
  activityId?: string;
}

interface ScheduleAddModalProps {
  initial?: SchedulePrefill;
  editing?: boolean;
  onClose: () => void;
  onSave: (date: string, time: string, courseCode: string, activities: string[]) => Promise<boolean>;
  currentActiveCount?: number;
}

const activities = [
  { id: 'bank-soal', label: 'Bank soal' },
  { id: 'quiz-uts', label: 'Kuis pra-UTS' },
  { id: 'quiz-uas', label: 'Kuis pra-UAS' },
];
const availableCourses = ALL_COURSES.filter(({ course }) => !courseHasDraftReadings(course.code));

const fieldClass = 'min-h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

function previousTargetLabel(id: string) {
  if (id.startsWith('tm-')) return `Tatap muka ${id.slice(3)}`;
  if (id === 'quiz') return 'Kuis interaktif';
  return id;
}

export default function ScheduleAddModal({
  initial, editing = false, onClose, onSave, currentActiveCount = 0,
}: ScheduleAddModalProps) {
  const [date, setDate] = useState(initial?.date ?? '');
  const [time, setTime] = useState(initial?.time?.slice(0, 5) ?? '');
  const canPrefill = editing || !courseHasDraftReadings(initial?.courseCode ?? '');
  const [courseCode, setCourseCode] = useState(canPrefill ? initial?.courseCode ?? '' : '');
  const [selected, setSelected] = useState(canPrefill && initial?.activityId ? [initial.activityId] : []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const fieldId = useId();
  const capacity = editing ? 1 : Math.max(0, MAX_ACTIVE_SCHEDULES - currentActiveCount);
  const today = localScheduleDate();
  const selectedCourse = availableCourses.find(({ course }) => course.code === courseCode)?.course;
  const existingCode = editing && initial?.courseCode && !availableCourses.some(({ course }) => course.code === initial.courseCode)
    ? initial.courseCode : null;
  const existingCourse = existingCode && ALL_COURSES.find(({ course }) => course.code === existingCode)?.course;
  const meetings = selectedCourse && publishedMeetingCount(selectedCourse)
    ? [...(selectedCourse.materiTM1_7 ?? []), ...(selectedCourse.materiTM8_14 ?? [])]
    : [];
  const options = meetings.map(material => ({ id: `tm-${material.tm}`, label: `TM ${teachingNumber(selectedCourse?.code ?? '',material.tm)} · ${material.title}` }));
  if (selectedCourse) options.push(...activities);
  if (selectedCourse?.flashcardCount || selectedCourse?.flashcards?.length) {
    options.push({ id: 'flashcard', label: 'Flashcard' });
  }
  if (initial?.activityId && initial.courseCode === courseCode && !options.some(item => item.id === initial.activityId)) {
    options.unshift({ id: initial.activityId, label: previousTargetLabel(initial.activityId) });
  }

  useEffect(() => {
    const surface = dialog.current;
    const trigger = document.activeElement;
    if (!surface) return;
    surface.showModal();
    return () => {
      surface.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus();
    };
  }, []);

  function selectCourse(code: string) {
    setCourseCode(code);
    setSelected([]);
  }

  function toggleTarget(id: string) {
    if (selected.includes(id)) setSelected(selected.filter(activity => activity !== id));
    else if (editing) setSelected([id]);
    else if (selected.length < capacity) setSelected([...selected, id]);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || !date || !time || !courseCode || selected.length === 0 || selected.length > capacity) return;
    const keepsTime = editing && date === initial?.date && time === initial?.time?.slice(0, 5);
    const timestamp = scheduleTimestamp({ date, time });
    if (!Number.isFinite(timestamp) || (!keepsTime && timestamp <= Date.now())) {
      setError('Pilih tanggal dan jam yang belum lewat.');
      return;
    }

    busy.current = true;
    setSaving(true);
    setError(null);
    try {
      if (await onSave(date, time, courseCode, selected)) onClose();
      else setError('Jadwal belum bisa disimpan. Coba lagi.');
    } catch {
      setError('Jadwal belum bisa disimpan. Coba lagi.');
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${fieldId}-title`}
      className="m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-lg overflow-auto rounded-xl border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-slate-950/60"
      onCancel={event => {
        event.preventDefault();
        if (!busy.current) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <h2 id={`${fieldId}-title`} className="flex items-center gap-2 text-xl font-bold">
          <Calendar size={19} aria-hidden="true" />
          {editing ? 'Ubah jadwal belajar' : 'Tambah jadwal belajar'}
        </h2>
        <button type="button" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg hover:bg-elevated disabled:opacity-40"
          aria-label="Tutup jadwal" onClick={onClose} disabled={saving}>
          <X size={19} aria-hidden="true" />
        </button>
      </div>

      {capacity === 0 ? (
        <div className="space-y-4 p-5">
          <p className="leading-relaxed text-muted">Kamu sudah mencapai batas {MAX_ACTIVE_SCHEDULES} jadwal aktif. Selesaikan atau hapus satu jadwal untuk menambah yang baru.</p>
          <button type="button" onClick={onClose} className="min-h-11 font-semibold underline underline-offset-4">Kembali ke jadwal</button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4 p-5" aria-busy={saving}>
          <fieldset disabled={saving} className="min-w-0 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold">
                Tanggal
                <input type="date" required className={fieldClass}
                  min={editing && date === initial?.date ? undefined : today}
                  value={date} onChange={event => setDate(event.target.value)} />
              </label>
              <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold">
                Jam lokal
                <input type="time" required className={fieldClass} value={time} onChange={event => setTime(event.target.value)} />
              </label>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold">
              Mata kuliah
              <select required className={fieldClass} value={courseCode} onChange={event => selectCourse(event.target.value)}>
                <option value="" disabled>Pilih mata kuliah</option>
                {existingCode && <option value={existingCode}>{existingCourse ? `${existingCode} · ${existingCourse.name}` : existingCode}</option>}
                {availableCourses.map(({ course }) => (
                  <option key={course.code} value={course.code}>{course.code} · {course.name}</option>
                ))}
              </select>
            </label>

            {options.length > 0 && (
              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-semibold">
                  Target belajar {!editing && <span className="font-normal text-muted">· {selected.length}/{capacity} dipilih</span>}
                </legend>
                <div className="grid max-h-48 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                  {options.map(option => {
                    const active = selected.includes(option.id);
                    return (
                      <button type="button" key={option.id} aria-pressed={active}
                        disabled={!editing && !active && selected.length >= capacity}
                        className={`flex min-h-11 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-sm disabled:opacity-50 ${active ? 'border-blue-600 bg-blue-50 font-semibold dark:bg-blue-900/30' : 'border-line hover:bg-elevated'}`}
                        onClick={() => toggleTarget(option.id)}>
                        <span>{option.label}</span>{active && <Check size={15} className="shrink-0" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}
          </fieldset>

          {error && <p role="alert" className="text-sm font-semibold text-rose-700 dark:text-rose-300">{error}</p>}
          <div className="flex items-center justify-end gap-3 border-t border-line pt-3">
            <button type="button" onClick={onClose} disabled={saving}
              className="min-h-11 rounded-lg px-3 text-sm font-semibold text-muted hover:bg-elevated">Batal</button>
            <button type="submit" disabled={saving || !date || !time || !courseCode || selected.length === 0 || selected.length > capacity}
              className="min-h-11 rounded-lg bg-blue-700 px-4 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-50">
              {saving ? 'Menyimpan…' : 'Simpan jadwal'}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
