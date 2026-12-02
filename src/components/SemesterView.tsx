import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { materialKey, useStudyProgress } from '../hooks/useStudyProgress';
import type { Course, Semester } from '../types';
import { courseHasDraftReadings } from '../data/courses/readingPublication';

interface SemesterViewProps {
  semester: Semester;
  onBack: () => void;
  onCourseClick: (course: Course) => void;
}

export default function SemesterView({ semester, onBack, onCourseClick }: SemesterViewProps) {
  const { countDone } = useStudyProgress();
  const groups = semester.groups.map(group => ({
    title: group.title,
    courses: group.courses.map(course => {
      const materials = courseHasDraftReadings(course.code) ? [] : [
        ...(course.materiTM1_7 ?? []),
        ...(course.materiTM8_14 ?? []),
      ];
      return {
        course,
        done: countDone(materials.map(material => materialKey(course.code, material.tm))),
        total: materials.length,
      };
    }),
  }));
  const courses = groups.flatMap(group => group.courses);
  const total = courses.reduce((sum, item) => sum + item.total, 0);
  const done = courses.reduce((sum, item) => sum + item.done, 0);

  return (
    <section className="semester-workspace" aria-labelledby="semester-workspace-title">
      <header className="semester-workspace-cover">
        <div>
          <button type="button" className="semester-workspace-back" onClick={onBack}>
            <ArrowLeft size={15} aria-hidden="true" /> Beranda
          </button>
          <h1 id="semester-workspace-title">{semester.title}</h1>
          {semester.desc && <p>{semester.desc}</p>}
        </div>
        <div className="semester-workspace-meta">
          <p>{courses.length} mata kuliah <span aria-hidden="true">·</span> {semester.totalSks} SKS</p>
          {total > 0 && <div>
            <label htmlFor="semester-workspace-progress">{done} dari {total} pertemuan dipelajari</label>
            <progress id="semester-workspace-progress" value={done} max={total} />
          </div>}
        </div>
      </header>

      {groups.length > 1 && (
        <nav className="semester-group-nav" aria-label="Kelompok mata kuliah">
          {groups.map((group, index) => <a key={group.title} href={`#kelompok-${index + 1}`}>{group.title}</a>)}
        </nav>
      )}

      {groups.map((group, index) => (
        <section key={group.title} className="semester-course-group" id={`kelompok-${index + 1}`} aria-labelledby={`kelompok-title-${index + 1}`}>
          <header>
            <h2 id={`kelompok-title-${index + 1}`}>{group.title}</h2>
            <span>{group.courses.length} mata kuliah</span>
          </header>
          <ul>
            {group.courses.map(({course, done, total}) => (
              <li key={course.code}>
                <button type="button" className="semester-course-row" onClick={() => onCourseClick(course)}>
                  <span className="semester-course-code">{course.code} <span>{course.sks} SKS</span></span>
                  <strong>{course.name}</strong>
                  <span className="semester-course-status">
                    {total > 0 && done === total
                      ? <><Check size={16} aria-hidden="true" /> Selesai</>
                      : total > 0 ? `${done}/${total} pertemuan` : 'Sedang disiapkan'}
                  </span>
                  <ArrowUpRight className="semester-course-arrow" size={19} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}
