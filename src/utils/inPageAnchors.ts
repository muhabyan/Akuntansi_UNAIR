// In-page links (Daftar Isi, the skip link, "#" links in the materi) scroll to their target without a history entry.
// A fragment navigation fires popstate, which App and CourseLayout read as Back, so it closed the open reading.
// How far below the header the target lands is set in CSS: html scroll-padding-top plus the target's scroll-margin-top.
import { homeAnchor } from '../hooks/useHomeAddress';

export function handleInPageAnchorClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
  if (!link || (link.target && link.target !== '_self')) return;

  let id: string;
  try {
    id = decodeURIComponent(link.getAttribute('href')!.slice(1));
  } catch {
    return;
  }
  const target = id ? link.ownerDocument.getElementById(window.location.pathname === '/' ? homeAnchor(id) : id) : null;
  if (!target) return;

  event.preventDefault();
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduceMotion ? 'instant' : 'smooth';
  const sheet = target.closest<HTMLElement>('[data-home] > main');
  if (sheet?.style.getPropertyValue('--footer-stick-top') && getComputedStyle(sheet).position === 'sticky') {
    // The footer can pin the whole page. Measure the anchor at its normal document position.
    const previous = sheet.style.position;
    const previousTop = sheet.style.top;
    sheet.style.position = 'relative';
    sheet.style.top = 'auto';
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = homeAnchor(id) === 'home-top' ? 0 : target.getBoundingClientRect().top + window.scrollY - padding - margin;
    sheet.style.position = previous;
    sheet.style.top = previousTop;
    window.scrollTo({ top, behavior });
  } else {
    target.scrollIntoView({ block: 'start', behavior });
  }
  // Like a fragment link, move keyboard focus only to a target that can take it (e.g. <main tabindex="-1">).
  if (target.hasAttribute('tabindex') || target.tabIndex >= 0) target.focus({ preventScroll: true });
}

export function installInPageAnchorHandler(doc: Document = document) {
  doc.addEventListener('click', handleInPageAnchorClick);
  return () => doc.removeEventListener('click', handleInPageAnchorClick);
}
