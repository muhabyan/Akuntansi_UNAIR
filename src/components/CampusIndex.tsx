import HomeHero from './HomeHero';
import SemesterGallery from './SemesterGallery';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Check } from 'lucide-react';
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
  const selected = semesters.findIndex(item => item.id === selection);
  const [galleryStart, setGalleryStart] = useState(() => Math.max(0, selected));
  function toggleExams() {
    if (semester) {
      setGalleryStart(selected);
      choose('uas');
    } else choose(semesters[galleryStart].id);
  }
  return <div className="campus ah-sequence">
    <HomeHero canContinue={canContinue} onBrowse={() => {
      if (!semester) toggleExams();
    }} onExams={() => { if (semester) toggleExams(); }} />
    <section id="course-catalog" tabIndex={-1} className="campus-catalog" aria-labelledby="catalog-title">
      <div className="campus-head">
        <h2 id="catalog-title">Katalog semester</h2>
        <button className="exam-link" type="button" aria-pressed={!semester} onClick={toggleExams}>
          {semester ? 'Persiapan UAS' : 'Semua semester'} <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
      {semester && <>
        <p className="sr-only" id="archive-gesture-hint">Geser koleksi atau pilih nomor semester untuk melihat mata kuliah.</p>
        <SemesterGallery semesters={SEMESTERS} initialIndex={galleryStart} openIndex={selected}
          onOpen={i => choose(SEMESTERS[i].id)} />
      </>}
      <div id="course-index">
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
      </div>
    </section>
  </div>;
}
