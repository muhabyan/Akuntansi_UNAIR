import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { canonicalCourseCode } from '../lib/legacyCourseCodes';
import { courseHasDraftReadings } from '../data/courses/readingPublication';

export interface StudySchedule {
  id: string;
  user_id: string;
  course_code: string;
  activity_id: string;
  date: string; // Local calendar date, YYYY-MM-DD
  time: string; // Local wall-clock time, HH:MM
  is_done: boolean;
  created_at: string;
}

export type ScheduleDraft = Pick<StudySchedule, 'course_code' | 'activity_id' | 'date' | 'time'>;
export const MAX_ACTIVE_SCHEDULES = 8;

export function localScheduleDate(date = new Date()) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(value => String(value).padStart(2, '0')).join('-');
}

export function scheduleTimestamp({ date, time }: Pick<ScheduleDraft, 'date' | 'time'>) {
  return new Date(`${date}T${time}`).getTime();
}

function normalize<T extends ScheduleDraft>(schedule: T): T {
  return { ...schedule, course_code: canonicalCourseCode(schedule.course_code) };
}

function scheduleKey(schedule: ScheduleDraft) {
  return JSON.stringify([schedule.course_code, schedule.activity_id, schedule.date, schedule.time.slice(0, 5)]);
}

function sorted(schedules: StudySchedule[]) {
  return schedules.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
}

async function readSchedules(owner: string): Promise<StudySchedule[]> {
  const { data, error } = await supabase.from('study_schedules').select('*')
    .eq('user_id', owner).order('date', { ascending: true }).order('time', { ascending: true });
  if (error) throw error;
  return (data ?? []).map(normalize);
}

interface ScheduleSnapshot {
  owner: string | null;
  schedules: StudySchedule[];
  loading: boolean;
  error: string | null;
}

const emptySchedules: StudySchedule[] = [];
const emptySnapshot: ScheduleSnapshot = { owner: null, schedules: emptySchedules, loading: false, error: null };
const writesInThisTab = new Set<string>();

export function useStudySchedule() {
  const { user } = useAuth();
  const owner = user?.id;
  const [snapshot, setSnapshot] = useState<ScheduleSnapshot>(emptySnapshot);
  const current = owner && snapshot.owner === owner ? snapshot : emptySnapshot;

  useEffect(() => {
    if (!owner) {
      setSnapshot(emptySnapshot);
      return;
    }

    let disposed = false;
    let request = 0;
    const fetchSchedules = async () => {
      const id = ++request;
      setSnapshot(previous => previous.owner === owner
        ? { ...previous, error: null }
        : { ...emptySnapshot, owner, loading: true });

      try {
        const schedules = await readSchedules(owner);
        if (!disposed && id === request) setSnapshot({ owner, schedules, loading: false, error: null });
      } catch {
        if (!disposed && id === request) {
          setSnapshot(previous => ({ ...previous, owner, loading: false, error: 'Jadwal belum bisa dimuat.' }));
        }
      }
    };

    void fetchSchedules();
    window.addEventListener('schedule-updated', fetchSchedules);
    return () => {
      disposed = true;
      window.removeEventListener('schedule-updated', fetchSchedules);
    };
  }, [owner]);

  function publish(update: (schedules: StudySchedule[]) => StudySchedule[]) {
    setSnapshot(previous => previous.owner === owner
      ? { ...previous, schedules: update(previous.schedules) }
      : previous);
    window.dispatchEvent(new Event('schedule-updated'));
  }

  async function addSchedules(drafts: ScheduleDraft[]) {
    if (!owner || drafts.length === 0) return false;
    const key = `create:${owner}`;
    if (writesInThisTab.has(key)) return false;

    const items = [...new Map(drafts.map(normalize).map(item => [scheduleKey(item), item])).values()];
    if (items.some(item => courseHasDraftReadings(item.course_code))) return false;
    writesInThisTab.add(key);
    try {
      // Re-read before writing so a retry can recognize rows saved by a timed-out request.
      const rows = await readSchedules(owner);
      const active = rows.filter(schedule => !schedule.is_done);
      const existing = new Set(active.map(scheduleKey));
      const pending = items.filter(item => !existing.has(scheduleKey(item)));
      if (active.length + pending.length > MAX_ACTIVE_SCHEDULES && pending.length) return false;
      if (pending.length) {
        const { data, error } = await supabase.from('study_schedules')
          .insert(pending.map(item => ({ ...item, user_id: owner, is_done: false }))).select();
        if (error || !data?.length) return false;
        const confirmed = (data as StudySchedule[]).map(normalize);
        const confirmedKeys = new Set(confirmed.map(scheduleKey));
        if (pending.some(item => !confirmedKeys.has(scheduleKey(item)))) return false;
        publish(previous => {
          const byId = new Map(previous.map(row => [row.id, row]));
          for (const row of confirmed) byId.set(row.id, row);
          return sorted([...byId.values()]);
        });
      } else {
        publish(() => rows);
      }
      return true;
    } catch {
      return false;
    } finally {
      writesInThisTab.delete(key);
    }
  }

  async function updateRow(id: string, changes: Partial<ScheduleDraft> & { is_done?: boolean }) {
    if (!owner) return false;
    const key = `row:${owner}:${id}`;
    if (writesInThisTab.has(key)) return false;
    writesInThisTab.add(key);
    try {
      const { data, error } = await supabase.from('study_schedules').update(changes)
        .eq('id', id).eq('user_id', owner).select('*').maybeSingle();
      if (error || !data) return false;
      const saved = normalize(data as StudySchedule);
      publish(previous => sorted(previous.map(row => row.id === id ? saved : row)));
      return true;
    } catch {
      return false;
    } finally {
      writesInThisTab.delete(key);
    }
  }

  async function deleteSchedule(id: string) {
    if (!owner) return false;
    const key = `row:${owner}:${id}`;
    if (writesInThisTab.has(key)) return false;
    writesInThisTab.add(key);
    try {
      const { data, error } = await supabase.from('study_schedules').delete()
        .eq('id', id).eq('user_id', owner).select('id').maybeSingle();
      if (error || (!data && (await readSchedules(owner)).some(schedule => schedule.id === id))) return false;
      publish(previous => previous.filter(row => row.id !== id));
      return true;
    } catch {
      return false;
    } finally {
      writesInThisTab.delete(key);
    }
  }

  return {
    schedules: current.schedules,
    loading: Boolean(owner && (snapshot.owner !== owner || current.loading)),
    error: current.error,
    reload: () => window.dispatchEvent(new Event('schedule-updated')),
    addSchedules,
    updateSchedule: (id: string, draft: ScheduleDraft) => updateRow(id, normalize(draft)),
    markDone: (id: string) => updateRow(id, { is_done: true }),
    deleteSchedule,
  };
}
