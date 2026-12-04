import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Search } from 'lucide-react';
import { materialKey, useStudyProgress } from '../hooks/useStudyProgress';
import type { Course, Semester } from '../types';
import { courseHasDraftReadings } from '../data/courses/readingPublication';
import { CourseIcon } from '../lib/icons';
import '../styles/semester-room.css';

interface SemesterViewProps {
  semester: Semester;
  onCourseClick: (course: Course) => void;
}

export default function SemesterView({ semester, onCourseClick }: SemesterViewProps) {
  const { countDone } = useStudyProgress();
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const groups = semester.groups.map((group, index) => ({
    title: group.title,
    id: `kelompok-${index + 1}`,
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
  const visibleGroups = groups.map(group => ({
    ...group,
    courses: group.courses.filter(({ course }) => {
      const text = `${course.name} ${course.code} ${course.newCode ?? ''}`.toLowerCase();
      return words.every(word => text.includes(word));
    }),
  })).filter(group => group.courses.length > 0);
  const visibleTotal = visibleGroups.reduce((sum, group) => sum + group.courses.length, 0);
  const description = semester.desc.replace(/\s*\(\d+\s+SKS\)$/i, '');

  return (
    <section className="semester-room" aria-labelledby="semester-room-title">
      <header className="semester-room-cover">
        <div className="semester-room-intro">
          <h1 id="semester-room-title">{semester.title}</h1>
          {description && <p>{description}</p>}
        </div>
        {!semester.locked && (
          <div className="semester-room-summary">
            <dl className="semester-room-stats">
              <div><dt>Mata kuliah</dt><dd>{courses.length}</dd></div>
              <div><dt>SKS</dt><dd>{semester.totalSks}</dd></div>
            </dl>
            {total > 0 && (
              <div className="semester-room-progress">
                <label htmlFor="semester-room-progress">{done} dari {total} pertemuan dipelajari</label>
                <progress id="semester-room-progress" value={done} max={total} />
              </div>
            )}
          </div>
        )}
      </header>

      {courses.length === 0 ? (
        <p className="semester-room-empty">{semester.locked ? 'Ruang semester ini belum dibuka.' : 'Daftar mata kuliah masih disiapkan.'}</p>
      ) : (
        <div className="semester-room-directory">
          <div className="semester-room-toolbar">
            <h2>Daftar mata kuliah</h2>
            <div className="semester-room-search" role="search" aria-label="Pencarian mata kuliah semester">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                aria-label="Cari mata kuliah semester ini"
                placeholder="Nama atau kode mata kuliah"
                value={query}
                onChange={event => setQuery(event.target.value)}
              />
            </div>
          </div>
          {visibleGroups.length > 1 && (
            <nav className="semester-room-jumps" aria-label="Kelompok mata kuliah">
              {visibleGroups.map(group => (
                <a key={group.id} href={`#${group.id}`}>{group.title} <ArrowDown size={13} aria-hidden="true" /></a>
              ))}
            </nav>
          )}
          <p className="semester-room-results" aria-live="polite" hidden={words.length === 0}>
            {visibleTotal > 0 ? `${visibleTotal} mata kuliah ditemukan` : 'Mata kuliah tidak ditemukan. Coba nama atau kode lain.'}
          </p>
          {visibleGroups.map(group => (
            <section key={group.id} id={group.id} className="semester-room-group" aria-labelledby={`${group.id}-title`} tabIndex={-1}>
              <h3 id={`${group.id}-title`}>{group.title}</h3>
              <ul className="semester-room-courses">
                {group.courses.map(({ course, done, total }) => (
                  <li key={course.code}>
                    <a
                      href={`/course/${encodeURIComponent(course.code)}`}
                      className="semester-room-course"
                      onClick={event => {
                        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        event.preventDefault();
                        onCourseClick(course);
                      }}
                    >
                      <span className="semester-room-course-meta">
                        <span aria-hidden="true"><CourseIcon iconKey={course.iconKey} size={17} /></span>
                        <span>{course.code} <span aria-hidden="true">·</span> {course.sks} SKS</span>
                      </span>
                      <strong>{course.name}</strong>
                      <span className="semester-room-course-status" data-ready={total > 0 || undefined}>
                        {total > 0 && done === total
                          ? <><Check size={15} aria-hidden="true" /> Selesai</>
                          : total > 0 ? `${done}/${total} pertemuan dipelajari` : 'Bacaan disiapkan'}
                      </span>
                      <ArrowUpRight className="semester-room-course-arrow" size={18} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            ))}
        </div>
      )}
    </section>
  );
}
