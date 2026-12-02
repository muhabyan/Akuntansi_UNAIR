import { useRef, type MouseEvent, type RefObject } from 'react';
import { ArrowRight, ChevronDown, LockKeyhole } from 'lucide-react';
import type { Course, Semester } from '../types';
import { publishedMeetingCount } from '../data/courses/readingPublication';
import '../styles/curriculum-catalog.css';

interface CurriculumCatalogHeaderProps {
  semesters: readonly Semester[];
  selectedSemesterId: string | null;
  onSelectSemester: (id: string) => void;
}

export function CurriculumCatalogHeader({
  semesters,
  selectedSemesterId,
  onSelectSemester,
}: CurriculumCatalogHeaderProps) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);

  return (
    <div className="curriculum-catalog-heading">
      <h2 id="archive-catalog-title">Katalog mata kuliah</h2>
      <details
        className="curriculum-catalog-switch"
        ref={disclosure}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            event.currentTarget.open = false;
          }
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && event.currentTarget.open) {
            event.stopPropagation();
            event.currentTarget.open = false;
            trigger.current?.focus();
          }
        }}
      >
        <summary ref={trigger}>
          Semua semester
          <ChevronDown size={16} aria-hidden="true" />
        </summary>
        <ul className="curriculum-semester-list" aria-label="Pilihan semester">
          {semesters.map((semester) => {
            const selected = semester.id === selectedSemesterId;
            return (
              <li key={semester.id}>
                <button
                  type="button"
                  disabled={semester.locked}
                  aria-expanded={semester.locked ? undefined : selected}
                  aria-controls={semester.locked ? undefined : 'course-index'}
                  aria-label={semester.locked ? `${semester.title}, belum tersedia` : semester.title}
                  onClick={() => {
                    if (disclosure.current) disclosure.current.open = false;
                    trigger.current?.focus({ preventScroll: true });
                    onSelectSemester(semester.id);
                  }}
                >
                  <span className="curriculum-semester-number" aria-hidden="true">
                    {String(semester.number).padStart(2, '0')}
                    {semester.locked && <LockKeyhole size={13} />}
                  </span>
                  {semester.locked && <span aria-hidden="true">Belum tersedia</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </details>
    </div>
  );
}

interface CurriculumCourseIndexProps {
  semester: Semester | null;
  onOpenSemester: (id: string) => void;
  onOpenCourse: (course: Course) => void;
  panelRef?: RefObject<HTMLElement>;
  getCourseHref?: (course: Course) => string;
  getSemesterHref?: (semester: Semester) => string;
}

function navigate(event: MouseEvent<HTMLAnchorElement>, open: () => void) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.altKey ||
    event.ctrlKey ||
    event.shiftKey
  ) return;
  event.preventDefault();
  open();
}

export function CurriculumCourseIndex({
  semester,
  onOpenSemester,
  onOpenCourse,
  panelRef,
  getCourseHref,
  getSemesterHref,
}: CurriculumCourseIndexProps) {
  const current = semester?.locked ? null : semester;
  const courseCount = current?.groups.reduce((count, group) => count + group.courses.length, 0) ?? 0;

  return (
    <>
      <p className="sr-only" role="status">
        {current && `${current.title}, ${courseCount} mata kuliah`}
      </p>
      <section
        className="curriculum-course-panel"
        id="course-index"
        ref={panelRef}
        tabIndex={-1}
        aria-labelledby={current ? 'curriculum-course-panel-title' : undefined}
        hidden={!current}
      >
        {current && (
          <div className="edition-container curriculum-course-panel-layout" key={current.id}>
            <header className="curriculum-course-summary">
              <h3 id="curriculum-course-panel-title">{current.title}</h3>
              <p>{courseCount} mata kuliah <span aria-hidden="true">·</span> {current.totalSks} SKS</p>
              {getSemesterHref ? (
                <a
                  className="curriculum-open-semester"
                  href={getSemesterHref(current)}
                  onClick={(event) => navigate(event, () => onOpenSemester(current.id))}
                >
                  Lihat halaman semester <ArrowRight size={16} aria-hidden="true" />
                </a>
              ) : (
                <button className="curriculum-open-semester" type="button" onClick={() => onOpenSemester(current.id)}>
                  Lihat halaman semester <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </header>
            <div className="curriculum-course-groups">
              {courseCount === 0 && <p>Daftar mata kuliah sedang disiapkan.</p>}
              {current.groups.filter((group) => group.courses.length > 0).map((group) => (
                <section className="curriculum-course-group" key={group.title}>
                  <h4>{group.title}</h4>
                  <ul>
                    {group.courses.map((course) => {
                      const meetings = publishedMeetingCount(course);
                      const label = (
                        <>
                          <span className="curriculum-course-name">{course.name}</span>
                          <span className="curriculum-course-code">{course.code}</span>
                          <span className="curriculum-course-facts">
                            {course.sks} SKS <span aria-hidden="true">·</span> {meetings ? `${meetings} TM` : 'Materi disiapkan'}
                          </span>
                          <ArrowRight size={17} aria-hidden="true" />
                        </>
                      );
                      const href = getCourseHref?.(course);

                      return (
                        <li key={course.code}>
                          {href ? (
                            <a
                              className="curriculum-course-row"
                              href={href}
                              onClick={(event) => navigate(event, () => onOpenCourse(course))}
                            >
                              {label}
                            </a>
                          ) : (
                            <button className="curriculum-course-row" type="button" onClick={() => onOpenCourse(course)}>
                              {label}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
