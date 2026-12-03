import { ArrowUp } from 'lucide-react';
import { HomeWordmark, StudioWordmark } from './brand/HomeWordmarks';
import SurfaceCanvas from './SurfaceCanvas';
import '../styles/home-footer.css';

interface HomeFooterProps {
  onOpenGuide: () => void;
  onOpenTour?: () => void;
}

function openStudyTour() {
  window.dispatchEvent(new Event('open-study-tour'));
}

export default function HomeFooter({ onOpenGuide, onOpenTour = openStudyTour }: HomeFooterProps) {
  return (
    <footer id="footer" className="ah-footer">
      <SurfaceCanvas surface="footer" />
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
    </footer>
  );
}
