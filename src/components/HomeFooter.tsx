import { ArrowUp } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { HomeWordmark, StudioWordmark } from './brand/HomeWordmarks';
import '../styles/home-footer.css';

interface HomeFooterProps {
  onOpenGuide: () => void;
  onOpenTour?: () => void;
}

function openStudyTour() {
  window.dispatchEvent(new Event('open-study-tour'));
}

export default function HomeFooter({ onOpenGuide, onOpenTour = openStudyTour }: HomeFooterProps) {
  const footer = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = footer.current;
    const sheet = element?.querySelector<HTMLElement>('.ah-footer-sheet');
    if (!element || !sheet) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const observer = CSS.supports('animation-timeline', 'view()') ? null : new IntersectionObserver(([entry]) => {
      element.toggleAttribute('data-lift', entry.isIntersecting);
    }, { rootMargin: '0px 0px -8px' });
    observer?.observe(element);

    let rebound: Animation | undefined;
    let lastWheel = -Infinity;
    let origin: Touch | undefined;
    const atEnd = () => {
      const scroller = document.scrollingElement;
      return Boolean(scroller && scroller.scrollTop > 0 && scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight <= 2);
    };
    const nudge = () => {
      if (reduced.matches || rebound?.playState === 'running' || !atEnd()) return;
      rebound = sheet.animate([
        { translate: '0 0', easing: 'cubic-bezier(.23, 1, .32, 1)' },
        { translate: '0 -7px', offset: .35, easing: 'cubic-bezier(.36, 0, .38, 1)' },
        { translate: '0 1px', offset: .75 },
        { translate: '0 0' },
      ], { duration: 285 });
    };
    const onWheel = (event: WheelEvent) => {
      const fresh = event.timeStamp - lastWheel > 170;
      lastWheel = event.timeStamp;
      if (fresh && event.deltaY > Math.abs(event.deltaX) && !event.ctrlKey) nudge();
    };
    const onTouchStart = (event: TouchEvent) => {
      origin = event.touches.length === 1 && atEnd() ? event.touches[0] : undefined;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!origin || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const up = origin.clientY - touch.clientY;
      if (up > 13 && up > Math.abs(origin.clientX - touch.clientX)) {
        origin = undefined;
        nudge();
      }
    };
    const cancel = () => rebound?.cancel();
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    reduced.addEventListener('change', cancel);
    return () => {
      cancel();
      observer?.disconnect();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      reduced.removeEventListener('change', cancel);
    };
  }, []);

  return (
    <footer ref={footer} id="footer" className="ah-footer">
      <div className="ah-footer-sheet">
        <div className="ah-footer-inner">
          <div className="ah-footer-head">
            <div className="ah-footer-identity">
              <HomeWordmark />
              <p>S1 Akuntansi FEB Universitas Airlangga</p>
            </div>
            <nav aria-label="Tautan footer">
              <a href="#katalog-semester">Pilih semester</a>
              <button type="button" onClick={onOpenGuide}>Panduan</button>
              <a href="#ruang-belajar">Lanjutkan belajar</a>
              <button type="button" onClick={onOpenTour}>Tur situs</button>
            </nav>
          </div>
          <div className="ah-footer-bottom">
            <small>© {new Date().getFullYear()} AkuntansiHub</small>
            <StudioWordmark />
            <a className="ah-footer-return" href="#beranda">Kembali ke atas <ArrowUp size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
