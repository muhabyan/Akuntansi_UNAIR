import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import FragmentTitle from './FragmentTitle';
import SurfaceCanvas from './SurfaceCanvas';

export default function HomeHero({ canContinue, onBrowse, onExams }: { canContinue: boolean; onBrowse: () => void; onExams: () => void }) {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = hero.current;
    if (!node) return;
    const sheet = node.nextElementSibling as HTMLElement | null;
    if(!sheet) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0;
    function paint(){
      frame=0;
      if(!node || !sheet) return;
      const progress=reduced.matches ? 0 : Math.max(0,Math.min(1,1-sheet.getBoundingClientRect().top/node.offsetHeight));
      node.toggleAttribute('data-entry-screen',sheet.getBoundingClientRect().top>node.offsetHeight*.48);
      node.style.setProperty('--hero-scale',String(1-.075*progress));
      node.style.setProperty('--hero-radius',progress*38+'px');
      node.style.setProperty('--hero-shade',String(progress*.14));
    }
    function update(){if(!frame)frame=requestAnimationFrame(paint);}
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);reduced.addEventListener('change',update);
    paint();
    return ()=>{ cancelAnimationFrame(frame);window.removeEventListener('scroll',update);
      window.removeEventListener('resize',update);reduced.removeEventListener('change',update);};
  }, []);

  return (
    <section ref={hero} className="archive-hero campus-opening" aria-labelledby="archive-title">
      <div className="ah-hero-frame"><SurfaceCanvas surface="hero" /></div>
      <div className="archive-hero-content">
        <p className="folio-faculty">S1 Akuntansi <span aria-hidden="true" /> FEB Universitas Airlangga</p>
        <h1 id="archive-title" tabIndex={-1}><FragmentTitle mark>AkuntansiHub</FragmentTitle></h1>
        <div className="campus-actions">
          {canContinue && <a href="#ruang-belajar">Lanjutkan belajar <ArrowUpRight size={17} /></a>}
          <a href="#katalog-semester" onClick={onBrowse}>Pilih semester <ArrowDown size={17} /></a>
          <a href="#katalog-semester" onClick={onExams}>Persiapan UAS <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}
