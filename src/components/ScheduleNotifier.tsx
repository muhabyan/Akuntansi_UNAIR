import { teachingNumber } from '../lib/meetingNumber';
import { useEffect } from 'react';
import { localScheduleDate, scheduleTimestamp, useStudySchedule } from '../hooks/useStudySchedule';
import { useNotification } from '../contexts/NotificationContext';
import { useAuth } from '../contexts/AuthContext';
import { ALL_COURSES } from '../data/courseData';
import { readingMeeting, readingPath } from '../lib/readingLocation';

const activityLabels: Record<string, string> = {
  'bank-soal': 'Bank soal',
  quiz: 'Kuis',
  'quiz-uts': 'Kuis pra-UTS',
  'quiz-uas': 'Kuis pra-UAS',
};

export default function ScheduleNotifier() {
  const { user } = useAuth();
  const { schedules } = useStudySchedule();
  const { addNotification } = useNotification();

  useEffect(() => {
    if (!user || schedules.length === 0) return;
    const key = `notified_schedules:${user.id}`;
    const sent = new Set<string>();

    function rememberStoredReminders() {
      try {
        const rows: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
        if (Array.isArray(rows)) rows.forEach(row => { if (typeof row === 'string') sent.add(row); });
      } catch { /* Reminders still work in the current tab. */ }
    }

    const check = () => {
      rememberStoredReminders();
      const now = Date.now();
      for (const schedule of schedules) {
        if (schedule.is_done || schedule.user_id !== user.id) continue;
        const date = scheduleTimestamp(schedule);
        const remaining = date - now;
        if (!Number.isFinite(remaining) || remaining <= 0 || remaining > 120 * 60 * 1000) continue;
        const reminderId = `${schedule.id}:${schedule.date}:${schedule.time}`;
        if (sent.has(reminderId)) continue;
        sent.add(reminderId);
        try { localStorage.setItem(key, JSON.stringify([...sent].slice(-120))); } catch { /* The current tab still deduplicates. */ }

        const course = ALL_COURSES.find(({ course }) => course.code === schedule.course_code)?.course;
        const tm = schedule.activity_id.startsWith('tm-')
          ? readingMeeting(`tm=${encodeURIComponent(schedule.activity_id.slice(3))}`) : null;
        const coursePath = `/course/${encodeURIComponent(schedule.course_code)}`;
        const activity = tm ? `TM ${teachingNumber(schedule.course_code,tm)}` : activityLabels[schedule.activity_id] ?? 'Sesi belajar';
        const day = schedule.date === localScheduleDate() ? 'Hari ini' : 'Besok';
        addNotification({
          type: 'schedule',
          title: course?.name ?? 'Jadwal belajar',
          message: `${day}, ${schedule.time.slice(0, 5)} · ${activity}`,
          link: tm ? readingPath(schedule.course_code, tm) : coursePath,
        });
      }
    };

    check();
    const timer = setInterval(check, 60_000);
    return () => clearInterval(timer);
  }, [user, schedules, addNotification]);

  return null;
}
