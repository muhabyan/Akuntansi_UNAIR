import HomeHero from './HomeHero';
import SemesterGallery from './SemesterGallery';
import CorporateStudyHero from './CorporateStudyHero';
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Layers, Plus } from 'lucide-react';
import { SEMESTERS } from '../data/courseData';
import { courseHasDraftReadings } from '../data/courses/readingPublication';
import { useState, useMemo } from 'react';
import type { Course } from '../types';
import '../styles/home-archive.css';
import '../styles/home-corporate.css';
import { materialKey, useStudyProgress } from '../hooks/useStudyProgress';
import { studyTools } from './StudyUtilityDock';
import StudyScheduleWidget from './StudyScheduleWidget';
import { useLearningJournal } from '../hooks/useLearningJournal';
import { useAuth } from '../contexts/AuthContext';

interface HomeViewProps {
  corporatePreview?: boolean;
  onCourse: (course: Course) => void;
  onSelectSemester: (semesterId: string) => void;
  onOpenCourseDirectly?: (courseCode: string, activityId: string) => void;
}

const ACTIVE_SEMESTERS = SEMESTERS.filter((semester) => !semester.locked);
export default function HomeView({ corporatePreview = false, onCourse, onSelectSemester, onOpenCourseDirectly }: HomeViewProps) {
  const { countDone, isDone } = useStudyProgress();
  const { visits } = useLearningJournal();
  const { user, signIn } = useAuth();

  const shelf = useMemo(() => {
    const entries = ACTIVE_SEMESTERS.flatMap(semester =>
      semester.groups.flatMap(group => group.courses.filter(course => !courseHasDraftReadings(course.code)).map(course => {
        const materials = [...(course.materiTM1_7 ?? []), ...(course.materiTM8_14 ?? [])];
        const completed = countDone(materials.map(material => materialKey(course.code, material.tm)));
        return {
          course, materials, completed, volume: semester.number,
          next: materials.find(material => !isDone(materialKey(course.code, material.tm))),
        };
      }))
    );
    const recent = visits.flatMap(visit => {
      const entry = entries.find(item => item.course.code === visit.courseCode);
      const material = entry?.materials.find(item => item.tm === visit.tm);
      return entry && material ? [{ entry, material }] : [];
    }).slice(0, 2);
    const inProgress = entries.filter(entry => entry.completed > 0 && entry.next)
      .sort((first, second) => second.completed - first.completed).slice(0, 2);
    const selectedCourses = new Set([...recent.map(item => item.entry), ...inProgress]);
    return Array.from(selectedCourses).flatMap(entry => {
      const last = recent.find(item => item.entry === entry)?.material;
      const target = last ?? entry.next;
      return target ? [{ ...entry, target, last }] : [];
    });
  }, [countDone, isDone, visits]);
  const canContinue = Boolean(onOpenCourseDirectly) && shelf.length > 0;

  const [initialIndex] = useState(() => {
    const lastCourse = visits[0]?.courseCode;
    const index = SEMESTERS.findIndex(item =>
      item.groups.some(group => group.courses.some(course => course.code === lastCourse)));
    return Math.max(0, index);
  });
  const [initialSelection] = useState(() => {
    if (!corporatePreview) return null;
    const id = new URLSearchParams(window.location.search).get('semester');
    const index = SEMESTERS.findIndex(item => item.id === id && !item.locked);
    return index === -1 ? null : index;
  });
  const [openIndex, setOpenIndex] = useState<number | null>(initialSelection);
  const semester = openIndex === null ? undefined : SEMESTERS[openIndex];
  const courses = semester?.groups.flatMap(group => group.courses) ?? [];
  function selectCorporateSemester(id: string) {
    const index = SEMESTERS.findIndex(item => item.id === id && !item.locked);
    if (index === -1) return;
    setOpenIndex(index);
    const url = new URL(window.location.href);
    url.searchParams.set('semester', id);
    window.history.replaceState(window.history.state, '', url);
  }

  return (
    <div className="archive-home" id="home-top">
      {corporatePreview ? (
        <CorporateStudyHero
          semesters={SEMESTERS}
          selectedSemester={semester ?? null}
          onChoose={selectCorporateSemester}
          onOpenCourse={onCourse}
          onOpenSemester={onSelectSemester}
          canContinue={canContinue}
        />
      ) : (
      <div className="study-sequence ah-sequence">
        <HomeHero canContinue={canContinue} />
        <section id="course-catalog" className="archive-catalog" tabIndex={-1} aria-labelledby="archive-catalog-title">
          <div className="archive-catalog-heading">
            <h2 id="archive-catalog-title">Katalog semester</h2>
            <p id="archive-gesture-hint">Geser untuk menjelajah. Pilih semester untuk membuka daftar mata kuliah.</p>
          </div>
          <div className="archive-catalog-grid">
              <SemesterGallery semesters={SEMESTERS} initialIndex={initialIndex} openIndex={openIndex}
                onOpen={index => setOpenIndex(previous => previous === index ? null : index)} />
            <div className="archive-index" id="course-index" aria-labelledby={semester ? 'course-index-title' : undefined} hidden={!semester}>
              {semester && <>
                    <div className="archive-index-heading">
                      <div><h3 id="course-index-title" aria-live="polite">{semester.title}</h3></div>
                      <p>{courses.length} mata kuliah / {semester.totalSks} SKS</p>
                    </div>
                    <div key={semester.id} className="archive-list">
                      {courses.map(course => (
                        <button type="button" className="archive-row" key={course.code} onClick={() => onCourse(course)}>
                          <small>{course.code}</small><span>{course.name}</span><ChevronRight size={16} aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                    <div className="archive-index-actions">
                      <button type="button" className="archive-link" onClick={() => onSelectSemester(semester.id)}>Buka ruang semester <ArrowUpRight size={15} aria-hidden="true" /></button>
                    </div>
              </>}
            </div>
          </div>
        </section>
      </div>
      )}
      <section id="continue-learning" className="archive-shelf ah-study">
        <div className="archive-shelf-heading">
          <h2>Ruang belajar</h2>
        </div>
        <div className="ah-study-grid">
        {onOpenCourseDirectly && <section className="ah-study-card ah-schedule-card" id="home-study-schedule" aria-labelledby="ah-schedule-title">
          <CalendarDays size={24} strokeWidth={1.45} aria-hidden="true" />
          <h3 id="ah-schedule-title">Jadwal belajar</h3>
          {user ? <div className="archive-schedule"><StudyScheduleWidget onOpenCourseDirectly={onOpenCourseDirectly} /></div>
            : <><p>Atur jadwal untuk materi yang ingin kamu pelajari.</p>
              <button className="archive-link" type="button" onClick={signIn}>Masuk untuk membuka jadwal <ArrowRight size={16} aria-hidden="true" /></button></>}
        </section>}
        <section className="ah-study-card ah-progress-card" aria-labelledby="ah-continue-title">
          <h3 id="ah-continue-title">Lanjutkan belajar</h3>
        {shelf.map(({ course, materials, completed, target, last, next, volume }) => (
          <article className="archive-reading" key={course.code}>
            <div className="archive-book" data-volume={volume} aria-hidden="true">
              <small>{course.code}</small><strong>{course.name}</strong>
            </div>
            <div className="archive-reading-info">
              <small>{course.code}</small><h3>{course.name}</h3>
              <p>{last ? 'Bacaan terakhir' : 'Materi berikutnya'} · TM {target.tm} · {target.title}</p>
              <progress aria-label={'Progres ' + course.name} max={materials.length} value={completed} />
              <small> {completed}/{materials.length} TM</small>
            </div>
            <div className="archive-reading-actions">
              <button className="archive-primary" type="button" aria-label={`Lanjutkan ${course.name}, TM ${target.tm}`} onClick={() => onOpenCourseDirectly?.(course.code, 'tm-' + target.tm)}>
                Lanjutkan <ArrowRight size={16} aria-hidden="true" />
              </button>
              {last && next && completed > 0 && next.tm !== last.tm && (
                <button className="archive-link" onClick={() => onOpenCourseDirectly?.(course.code, 'tm-' + next.tm)}>
                  Lanjut ke TM {next.tm} <ArrowRight size={16} />
                </button>
              )}
            </div>
          </article>
        ))}
        {!canContinue && <div className="archive-empty"><p>Materi yang terakhir kamu baca akan muncul di sini.</p><a className="archive-link" href="#course-catalog">Cari materi <ArrowRight size={16} aria-hidden="true" /></a></div>}
        <details className="archive-tools">
          <summary><span><Layers size={17} aria-hidden="true" />Alat belajar</span><Plus size={17} aria-hidden="true" /></summary>
          <div>{studyTools.map(({ label, icon: Icon, event }) => (
            <button type="button" key={event} onClick={() => window.dispatchEvent(new Event(event))}>
              <Icon size={18} aria-hidden="true" />{label}
            </button>
          ))}</div>
        </details>
        </section>
        </div>
      </section>
    </div>
  );
}
