import { useLayoutEffect } from 'react';

const sections = [
  ['beranda', 'home-top'],
  ['katalog-semester', 'course-catalog'],
  ['ruang-belajar', 'continue-learning'],
  ['footer', 'footer'],
] as const;

export function homeAnchor(id: string) {
  return sections.find(([slug]) => slug === id)?.[1] ?? id;
}

export function useHomeAddress(enabled: boolean) {
  useLayoutEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const goToHash = (event?: HashChangeEvent) => {
      const behavior = event && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'smooth' : 'instant';
      const id = window.location.hash.slice(1);
      if (!id || id === 'beranda' || id === 'home-top') {
        window.scrollTo({ top: 0, behavior });
      } else if (sections.some(([slug, target]) => slug === id || target === id)) {
        document.getElementById(homeAnchor(id))?.scrollIntoView({ block: 'start', behavior });
      }
    };
    const updateAddress = () => {
      frame = 0;
      if (window.location.pathname !== '/') return;
      const hash = window.location.hash.slice(1);
      if (hash && !sections.some(([slug, target]) => slug === hash || target === hash)) return;
      const readingLine = window.innerHeight * .46;
      let current: string = sections[0][0];
      for (const [slug, id] of sections.slice(1)) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= readingLine) current = slug;
      }
      if (hash !== current) window.history.replaceState(window.history.state, '', '/' + window.location.search + '#' + current);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(updateAddress);
    };
    // An existing history entry can be returning from login or from a course.
    if (window.location.hash) goToHash();
    queue();
    window.addEventListener('hashchange', goToHash);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', goToHash);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [enabled]);
}

