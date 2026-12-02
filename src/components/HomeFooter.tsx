import { useLayoutEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import FragmentTitle from './FragmentTitle';
import { StudioWordmark } from './brand/HomeWordmarks';
import SurfaceCanvas from './SurfaceCanvas';

interface HomeFooterProps {
  onOpenGuide: () => void;
  onOpenTour?: () => void;
}

function openStudyTour() {
  window.dispatchEvent(new Event('open-study-tour'));
}

export default function HomeFooter({ onOpenGuide, onOpenTour = openStudyTour }: HomeFooterProps) {
  const footer = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const page = footer.current?.previousElementSibling;
    if (!(page instanceof HTMLElement) || page.tagName !== 'MAIN') return;
    const measure = () => page.style.setProperty('--footer-stick-top', Math.min(0, window.innerHeight - page.offsetHeight) + 'px');
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    window.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      page.style.removeProperty('--footer-stick-top');
    };
  }, []);
  return (
    <footer ref={footer} id="footer" className="ah-footer">
      <SurfaceCanvas surface="footer" />
      <div className="ah-footer-inner">
        <div className="ah-footer-head">
          <div><h2>Jelajahi arsip</h2><p>S1 Akuntansi FEB Universitas Airlangga</p></div>
          <nav aria-label="Tautan footer">
            <a href="#katalog-semester">Pilih semester</a>
            <a href="#ruang-belajar">Lanjutkan belajar</a>
            <button type="button" onClick={onOpenGuide}>Panduan</button>
            <button type="button" onClick={onOpenTour}>Tur situs</button>
          </nav>
          <StudioWordmark />
        </div>
        <div>
          <div className="ah-footer-mark"><FragmentTitle>AkuntansiHub</FragmentTitle></div>
          <div className="ah-footer-bottom">
            <span>© {new Date().getFullYear()} AkuntansiHub</span>
            <a href="#beranda">Kembali ke atas <ArrowUp size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
