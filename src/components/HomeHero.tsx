import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import FragmentTitle from './FragmentTitle';
import SurfaceCanvas from './SurfaceCanvas';

export default function HomeHero({ canContinue = false }: { canContinue?: boolean }) {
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
    <section ref={hero} className="archive-hero" aria-labelledby="archive-title">
      <div className="ah-hero-frame"><SurfaceCanvas surface="hero" /></div>
      <div className="archive-hero-content">
        <h1 id="archive-title" tabIndex={-1} ><FragmentTitle mark>AkuntansiHub</FragmentTitle></h1>
        <p className="ah-hero-description">Ruang belajar mahasiswa Akuntansi UNAIR.</p>
        {canContinue && <a className="ah-hero-resume" href="#ruang-belajar">
          Lanjutkan belajar <ArrowUpRight size={16} aria-hidden="true" />
        </a>}
      </div>
      <a className="ah-scroll-cue" href="#katalog-semester" aria-label="Gulir ke katalog semester">
        <ArrowDown size={25} strokeWidth={1.35} aria-hidden="true" />
      </a>
    </section>
  );
}
