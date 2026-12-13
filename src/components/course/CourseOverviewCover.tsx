import { ArrowLeft, ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import { useId, useState } from 'react';
import { SEMESTERS } from '../../data/courseData';
import type { Course } from '../../types';

interface CoverProps {
  course: Course;
  onBack: () => void;
  completedCount: number;
  totalCount: number;
  search?: { query: string; change: (query: string) => void };
}

export default function CourseOverviewCover({ course, onBack, completedCount, totalCount, search }: CoverProps) {
  const [expanded, setExpanded] = useState(true);
  const detail = useId();
  const semester = SEMESTERS.find(item => item.groups.some(group => group.courses.some(candidate => candidate.code === course.code)));
  const percent = totalCount > 0 ? Math.round(completedCount / totalCount * 100) : 0;
  return <>
    <button type="button" onClick={onBack} className="study-course-back"><ArrowLeft size={16} /> Kembali</button>
    <header className="course-cover" data-expanded={expanded}>
      <div className="course-cover-main">
        <div className="course-cover-title">
          <p>{[semester && `Semester ${semester.number}`, course.code, `${course.sks} SKS`].filter(Boolean).join(' · ')}</p>
          <h1>{course.name}</h1>
        </div>
        {totalCount > 0 && <button type="button" className="course-cover-toggle" aria-expanded={expanded}
          aria-controls={detail} onClick={() => setExpanded(value => !value)}>
          {expanded ? 'Ringkas' : 'Detail'} {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>}
        <div id={detail} className="course-cover-info" hidden={!expanded}>
          {(course.prasyarat || course.driveFolderUrl) && <div className="course-cover-source">
            {course.prasyarat && <span>Prasyarat · {course.prasyarat}</span>}
            {course.driveFolderUrl && <a href={course.driveFolderUrl} target="_blank" rel="noopener noreferrer">Folder sumber <ExternalLink size={14} /></a>}
          </div>}
          {totalCount > 0 && <div className="course-cover-progress">
            <span>{completedCount} dari {totalCount} TM selesai</span><strong>{percent}%</strong>
            <progress aria-label={`Progres ${course.name}`} value={completedCount} max={totalCount} />
          </div>}
        </div>
      </div>
      {search && <label className="course-index-search">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">Cari materi dalam mata kuliah</span>
        <input type="search" value={search.query} onChange={event => search.change(event.target.value)}
          placeholder="Cari materi, rumus, atau jurnal" />
      </label>}
    </header>
  </>;
}

