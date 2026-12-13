import { teachingNumber } from '../lib/meetingNumber';
// =============================================================
// src/components/SearchBar.tsx
// Pencarian mata kuliah + materi (tanpa backend). Memfilter ALL_COURSES.
// =============================================================
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Search, X, ChevronRight } from 'lucide-react';
import { ALL_COURSES } from '../data/courseData';
import { courseHasDraftReadings } from '../data/courses/readingPublication';
import { CourseIcon } from '../lib/icons';
import type { Course, Material } from '../types';

const synonyms: Record<string,string[]> = {
  piutang: ['receivable'], utang: ['liabilit', 'payable', 'debt'], persediaan: ['inventor'],
  obligasi: ['bond'], kas: ['cash'], sewa: ['leas'], penyusutan: ['depreciat'],
  saham: ['share', 'equity'], aset: ['asset'], pendapatan: ['revenue'], investasi: ['investmen'],
  biaya: ['cost'], akm: ['akuntansi keuangan menengah'], sia: ['sistem informasi akuntansi'],
  pbr: ['pengauditan berbasis risiko'], asp: ['akuntansi sektor publik'],
};
interface SearchResult {
  course: Course;
  semesterTitle: string;
  material?: Material;
}

interface SearchBarProps {
  onSelectCourse: (course: Course, tab?: 'tm1-7' | 'tm8-14') => void;
  onSelectMaterial?: (course: Course, tm: number) => void;
}

export default function SearchBar({ onSelectCourse, onSelectMaterial }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const resultsId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const results = useMemo<SearchResult[]>(() => {
    const value = query.trim().toLowerCase();
    if (value.length < 2) return [];
    const words = value.split(/\s+/);
    const meeting = /\btm\s*(\d{1,2})\b/.exec(value);
    const matches = (text: string) => words.every(word => text.includes(word) || Boolean(Array.isArray(synonyms[word]) && synonyms[word].some(term => text.includes(term))));
    const courseResults: SearchResult[] = [];
    const materialResults: SearchResult[] = [];

    for (const { course, semesterTitle } of ALL_COURSES) {
      const courseText = `${course.name} ${course.code} ${course.newCode ?? ''}`.toLowerCase();
      const inCourse = matches(courseText);
      if (inCourse) courseResults.push({ course, semesterTitle });

      if (courseHasDraftReadings(course.code)) continue;
      for (const material of [...(course.materiTM1_7 ?? []), ...(course.materiTM8_14 ?? [])]) {
        if (meeting && teachingNumber(course.code,material.tm) !== Number(meeting[1])) continue;
        const title = material.title.toLowerCase();
        if (matches(title) || (!inCourse && matches(`${courseText} ${title} tm ${teachingNumber(course.code,material.tm)} tm${teachingNumber(course.code,material.tm)}`))) {
          materialResults.push({ course, semesterTitle, material });
        }
      }
    }
    return [...courseResults, ...materialResults].slice(0, 8);
  }, [query]);

  const showResults = open && query.trim().length >= 2;

  const select = ({ course, material }: SearchResult) => {
    setOpen(false);
    setQuery('');
    if (material && onSelectMaterial) onSelectMaterial(course, material.tm);
    else onSelectCourse(course, material && material.tm > 7 ? 'tm8-14' : 'tm1-7');
  };

  const handleKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!showResults || event.currentTarget.closest('#navbar-compact-search') && event.key === 'Escape') return;
    if (event.key === 'Enter' && event.target === inputRef.current && results.length === 1) {
      event.preventDefault();
      select(results[0]);
      return;
    }
    if (event.key === 'Escape') {
      event.stopPropagation();
      inputRef.current?.focus();
      setOpen(false);
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[data-search-result]')];
    if (buttons.length === 0) return;
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    event.preventDefault();
    if (event.key === 'ArrowDown') buttons[Math.min(index + 1, buttons.length - 1)]?.focus();
    else if (index > 0) buttons[index - 1]?.focus();
    else inputRef.current?.focus();
  };

  return (
    <div
      ref={containerRef}
      role="search"
      className="relative w-full"
      onKeyDown={handleKeys}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="mobile-search-shell flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-3 py-2.5 transition-colors duration-200 focus-within:border-focus">
        <Search size={16} className="shrink-0 text-muted" />
        <input
          ref={inputRef}
          type="text"
          role="searchbox"
          aria-label="Cari mata kuliah atau materi"
          aria-keyshortcuts="/"
          aria-controls={showResults ? resultsId : undefined}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Cari mata kuliah atau topik…"
          className="w-full bg-transparent text-sm font-semibold text-ink outline-none placeholder:text-muted"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="rounded-full p-1 text-muted transition-colors hover:bg-elevated hover:text-ink"
            aria-label="Hapus pencarian"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {showResults && (
        <div id={resultsId} className="mobile-search-results absolute left-0 top-full z-50 mt-2 w-[24rem] max-w-[92vw] overflow-hidden rounded-xl border border-line bg-surface px-1.5 py-1 shadow-md">
          <p role="status" className="px-3 py-2 text-xs text-secondary">
            {results.length > 0 ? `${results.length} hasil ditampilkan` : 'Belum ada hasil. Coba judul materi atau kode mata kuliah.'}
          </p>
          {results.length > 0 && (
            <div className="max-h-[min(26rem,52dvh)] overflow-y-auto">
              {results.map((result) => (
                <button
                  key={`${result.course.code}-${result.material?.tm ?? 'course'}`}
                  type="button"
                  data-search-result
                  onClick={() => select(result)}
                  className="group flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-elevated focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus"
                >
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center text-muted">
                    <CourseIcon iconKey={result.course.iconKey} size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-snug text-ink">
                      {result.material?.title ?? result.course.name}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-secondary">
                      {result.material ? `${result.course.name} · Pertemuan ${teachingNumber(result.course.code,result.material.tm)}` : `${result.semesterTitle} · ${result.course.code}`}
                    </span>
                  </span>
                  <ChevronRight size={15} aria-hidden="true" className="shrink-0 text-muted" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
