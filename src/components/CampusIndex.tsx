import OpeningLedger from './OpeningLedger';
import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check } from 'lucide-react';
import { SEMESTERS } from '../data/courseData';
import { publishedMeetingCount } from '../data/courses/readingPublication';
import { materialKey, useStudyProgress } from '../hooks/useStudyProgress';
import type { Course } from '../types';

const semesters = SEMESTERS.filter(s => !s.locked);
const all = semesters.flatMap(s => s.groups.flatMap(g => g.courses));
const exams = ['MNU108', 'MNK102', 'MNU307', 'AKA201', 'AKK203']
  .flatMap(code => all.filter(course => course.code === code));
const subjects = [
  'Dasar akuntansi dan fondasi akademik',
  'Akuntansi, perpajakan dan bisnis',
  'Manajemen, audit dan sektor publik',
  'Akuntansi manajemen dan pasar modal',
  'Strategi dan praktik akuntansi',
];
const key = 'ah:campus-index:1';
type Props = {
  canContinue: boolean;
  lastSemester: number;
  onCourse: (course: Course) => void;
  onSelectSemester: (id: string) => void;
  onOpenCourseDirectly?: (code: string, activity: string) => void;
};

export default function CampusIndex({ canContinue, lastSemester, onCourse, onSelectSemester, onOpenCourseDirectly }: Props) {
  const [selection, setSelection] = useState(() => {
    try {
      const saved = sessionStorage.getItem(key);
      if (saved === 'uas' || semesters.some(s => s.id === saved)) return saved!;
    } catch { /* Use the current learning history. */ }
    return semesters[lastSemester]?.id ?? semesters[0].id;
  });
  const { countDone } = useStudyProgress();
  const semester = semesters.find(s => s.id === selection);
  const courses = semester ? semester.groups.flatMap(g => g.courses) : exams;
  const published = courses.filter(c => publishedMeetingCount(c));
  const index = published.map(course => {
    const meetings = semester ? [...(course.materiTM1_7 ?? []), ...(course.materiTM8_14 ?? [])] : course.materiTM8_14 ?? [];
    return { course, meetings, done: countDone(meetings.map(m => materialKey(course.code, m.tm))) };
  });
  function choose(id: string) {
    setSelection(id);
    try { sessionStorage.setItem(key, id); } catch { /* Selection still works in memory. */ }
  }
  return <div className="campus">
    <section className="campus-opening" aria-labelledby="archive-title">
      <div className="campus-copy">
        <p className="campus-kicker">S1 Akuntansi <span aria-hidden="true">✳</span> FEB Universitas Airlangga</p>
        <h1 id="archive-title" tabIndex={-1}>Akuntansi<em>Hub</em></h1>
        <p className="campus-intro">Pelajari konsep akuntansi lewat contoh jurnal, simulasi kasus, dan latihan per pertemuan.</p>
        <div className="campus-actions">
          {canContinue ? <a href="#ruang-belajar">Lanjutkan belajar <ArrowDown size={17}/></a> :
            <a href="#katalog-semester" onClick={() => { if (!semester) choose(semesters[lastSemester]?.id ?? semesters[0].id); }}>Pilih semester <ArrowDown size={17}/></a>}
          <a href="#katalog-semester" onClick={() => choose('uas')}>Persiapan UAS <ArrowUpRight size={17}/></a>
        </div>
      </div>
      <OpeningLedger />
    </section>
    <section id="course-catalog" tabIndex={-1} className="campus-catalog" aria-labelledby="catalog-title">
      <div className="campus-head">
        <h2 id="catalog-title">Katalog semester</h2>
        <div role="group" aria-label="Pilih semester atau persiapan UAS">
          {semesters.map(s => <button key={s.id} type="button" aria-label={s.title} aria-pressed={selection === s.id}
            onClick={() => choose(s.id)}>{String(s.number).padStart(2,'0')}</button>)}
          <button type="button" aria-pressed={!semester} onClick={() => choose('uas')}>UAS</button>
        </div>
      </div>
      <div className="campus-spread" key={selection}>
        <div className="campus-summary">
          <p className="campus-kicker"><BookOpen size={16} aria-hidden="true"/>{semester?.title ?? 'Persiapan UAS'}</p>
          <h3 aria-live="polite">{semester ? subjects[semester.number - 1] : 'Materi dan latihan akhir semester'}</h3>
          <p>{semester ? published.length + ' dari ' + courses.length + ' mata kuliah memiliki bacaan.' : 'Pilih mata kuliah untuk membuka daftar materi setelah UTS dan latihan ujian.'}</p>
          {semester && <button type="button" onClick={() => onSelectSemester(semester.id)}>Buka ruang semester <ArrowUpRight size={17}/></button>}
        </div>
        <div className="campus-rows">
          {index.map(({ course, meetings, done }) => <button key={course.code} type="button" onClick={() =>
            !semester && onOpenCourseDirectly ? onOpenCourseDirectly(course.code, 'pra-uas') : onCourse(course)}>
            <small>{course.code}</small>
            <span>{course.name}</span>
            <small>{done === meetings.length && done > 0 ? <Check size={15} aria-label="Selesai"/> : null}
              {done > 0 ? done + '/' : ''}{meetings.length} TM</small>
            <ArrowRight size={19} strokeWidth={1.5} aria-hidden="true"/>
          </button>)}
          {courses.length > published.length && <details><summary>Belum ada bacaan ({courses.length - published.length})</summary>
            <ul>{courses.filter(c => !publishedMeetingCount(c)).map(c => <li key={c.code}>{c.name}</li>)}</ul>
          </details>}
        </div>
      </div>
    </section>
  </div>;
}
