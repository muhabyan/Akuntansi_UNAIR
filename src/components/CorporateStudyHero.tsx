import { ArrowDown } from 'lucide-react';
import { useLayoutEffect, useRef } from 'react';
import type { Course, Semester } from '../types';
import { CurriculumCatalogHeader, CurriculumCourseIndex } from './CurriculumCatalog';
import CurriculumShelf from './CurriculumShelf';
import '../styles/home-edition-scene.css';

interface Props {
  semesters: readonly Semester[];
  selectedSemester: Semester | null;
  onChoose: (id: string) => void;
  onOpenCourse: (course: Course) => void;
  onOpenSemester: (id: string) => void;
  canContinue: boolean;
}

function easeBetween(progress: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

export default function CorporateStudyHero({
  semesters, selectedSemester, onChoose, onOpenCourse, onOpenSemester, canContinue,
}: Props) {
  const sequence = useRef<HTMLElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const catalogHeader = useRef<HTMLDivElement>(null);
  const rack = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const restoreCatalog = useRef(Boolean(selectedSemester));
  const focusNewPanel = useRef(false);
  const unavailable = semesters.filter(semester => semester.locked).map(semester => String(semester.number));
  const unavailableLabel = unavailable.length > 1
    ? `${unavailable.slice(0, -1).join(', ')} dan ${unavailable[unavailable.length - 1]}`
    : unavailable[0];

  useLayoutEffect(() => {
    const scene = sequence.current;
    const destination = anchor.current;
    const intro = story.current;
    const heading = catalogHeader.current;
    const books = rack.current;
    if (!scene || !destination || !intro || !heading || !books) return;
    const shelfViewport = books.querySelector<HTMLElement>('.curriculum-shelf-viewport');

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let wasCatalogReady: boolean | undefined;
    let catalogShelfOffset = 0;
    function draw() {
      frame = 0;
      if (!scene || !destination || !intro || !heading || !books) return;
      const progress = motion.matches ? 1 : Math.max(0, Math.min(1,
        -scene.getBoundingClientRect().top / Math.max(1, destination.offsetTop),
      ));
      const catalogReady = motion.matches || progress >= .92;
      const heroReady = motion.matches || progress < .45;
      if (shelfViewport && wasCatalogReady && !catalogReady) catalogShelfOffset = shelfViewport.scrollLeft;
      if (!catalogReady) scene.removeAttribute('data-catalog-ready');
      scene.style.setProperty('--edition-pullback', String(easeBetween(progress, 0, .96)));
      scene.style.setProperty('--edition-copy-out', String(easeBetween(progress, .10, .49)));
      scene.style.setProperty('--edition-index-in', String(easeBetween(progress, .51, .94)));
      scene.style.setProperty('--edition-book-turn', String(easeBetween(progress, .49, .89)));
      if (shelfViewport && (!catalogReady || wasCatalogReady === false)) {
        // Keep the first volumes framed in the hero, then return to the user's catalogue position.
        const shelfOffset = catalogShelfOffset * easeBetween(progress, .18, .89);
        if (Math.abs(shelfViewport.scrollLeft - shelfOffset) > .5) shelfViewport.scrollLeft = shelfOffset;
      }
      scene.toggleAttribute('data-entry-screen', !motion.matches && progress < .70);
      scene.toggleAttribute('data-catalog-ready', catalogReady);
      intro.inert = !heroReady;
      heading.inert = !catalogReady;
      books.inert = !catalogReady;
      wasCatalogReady = catalogReady;
    }
    function requestDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function goToCatalog(focus: boolean) {
      if (!destination) return;
      window.scrollTo({ top: window.scrollY + destination.getBoundingClientRect().top, behavior: 'instant' });
      if (focus) destination.focus({ preventScroll: true });
      draw();
    }
    function followCatalogLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element) || !event.target.closest('a[href="#course-catalog"]')) return;
      event.preventDefault();
      if (window.location.hash !== '#course-catalog') {
        window.history.pushState(window.history.state, '', '#course-catalog');
      }
      goToCatalog(true);
    }
    function onHashChange() {
      if (window.location.hash === '#course-catalog') goToCatalog(false);
      else requestDraw();
    }
    if (window.location.hash === '#course-catalog' || (restoreCatalog.current && !window.location.hash)) {
      goToCatalog(false);
    } else {
      draw();
    }
    document.addEventListener('click', followCatalogLink);
    window.addEventListener('scroll', requestDraw, { passive: true });
    window.addEventListener('resize', requestDraw, { passive: true });
    window.addEventListener('hashchange', onHashChange);
    motion.addEventListener('change', requestDraw);
    const observer = new ResizeObserver(requestDraw);
    observer.observe(scene);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('click', followCatalogLink);
      window.removeEventListener('scroll', requestDraw);
      window.removeEventListener('resize', requestDraw);
      window.removeEventListener('hashchange', onHashChange);
      motion.removeEventListener('change', requestDraw);
    };
  }, []);

  useLayoutEffect(() => {
    if (!selectedSemester || !focusNewPanel.current) return;
    focusNewPanel.current = false;
    const index = panel.current;
    index?.focus({ preventScroll: true });
    if (!index) return;
    const top = index.getBoundingClientRect().top;
    const revealTop = window.innerHeight - 180;
    if (top > revealTop) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollBy({ top: top - revealTop, behavior: reduced ? 'instant' : 'smooth' });
    }
  }, [selectedSemester]);

  function choose(id: string) {
    if (selectedSemester?.id === id) {
      panel.current?.focus();
      return;
    }
    focusNewPanel.current = true;
    onChoose(id);
  }

  return (
    <div className="edition-entry">
      <section className="edition-opening" ref={sequence} aria-labelledby="archive-title">
        <div id="course-catalog" className="edition-anchor" ref={anchor} tabIndex={-1} role="region" aria-label="Katalog mata kuliah" />
        <div className="edition-frame">
          <div className="edition-lighting" aria-hidden="true" />
          <div className="edition-story edition-container" ref={story}>
            <div className="edition-intro">
              <h1 id="archive-title" aria-label="AkuntansiHub">
                <span className="edition-mark" aria-hidden="true">
                  <span>Akuntansi</span><span>Hub</span>
                </span>
              </h1>
              <p>Materi dan latihan untuk S1 Akuntansi FEB Universitas Airlangga.</p>
              <div className="edition-actions">
                <a className="edition-enter" href="#course-catalog">
                  Jelajahi katalog <ArrowDown size={17} strokeWidth={1.8} aria-hidden="true" />
                </a>
                {canContinue && <a className="edition-resume" href="#continue-learning">Lanjutkan belajar</a>}
              </div>
            </div>
          </div>
          <div className="edition-index-heading edition-container" ref={catalogHeader}>
            <CurriculumCatalogHeader
              semesters={semesters}
              selectedSemesterId={selectedSemester?.id ?? null}
              onSelectSemester={choose}
            />
          </div>
          <div className="edition-rack" ref={rack}>
            <CurriculumShelf
              semesters={semesters}
              activeId={selectedSemester?.id}
              onSelect={choose}
              controls="course-index"
            />
          </div>
          {unavailableLabel && <p className="edition-availability edition-container" aria-hidden="true">
            Semester {unavailableLabel} belum tersedia
          </p>}
        </div>
      </section>
      <div className="edition-course-section">
        <CurriculumCourseIndex
          semester={selectedSemester}
          panelRef={panel}
          onOpenSemester={onOpenSemester}
          onOpenCourse={onOpenCourse}
          getCourseHref={course => `/course/${encodeURIComponent(course.code)}`}
          getSemesterHref={semester => `/semester/${encodeURIComponent(semester.id)}`}
        />
      </div>
    </div>
  );
}
