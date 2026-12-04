import { useRef, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useStudySchedule } from '../../hooks/useStudySchedule';
import ScheduleAddModal from '../ScheduleAddModal';

function ReadingScheduleDialog({ courseCode, tm, onClose }: { courseCode: string; tm: number; onClose: () => void }) {
  const { schedules, addSchedules } = useStudySchedule();

  return (
    <ScheduleAddModal
      initial={{ courseCode, activityId: `tm-${tm}` }}
      currentActiveCount={schedules.filter(item => !item.is_done).length}
      onClose={onClose}
      onSave={(date, time, code, activities) => addSchedules(activities.map(activity_id => ({
        date, time, course_code: code, activity_id,
      })))}
    />
  );
}

export default function ReadingScheduleAction({ courseCode, tm }: { courseCode: string; tm: number }) {
  const { user, signIn } = useAuth();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  if (tm < 1 || tm > 40) return null;

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="reading-add-schedule"
        onClick={() => user ? setOpen(true) : signIn()}
        aria-haspopup="dialog"
      >
        <CalendarPlus size={16} aria-hidden="true" /> Jadwalkan sesi
      </button>
      {user && open && <ReadingScheduleDialog courseCode={courseCode} tm={tm} onClose={close} />}
    </>
  );
}
