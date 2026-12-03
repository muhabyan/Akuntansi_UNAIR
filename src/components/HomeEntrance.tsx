import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { StudioWordmark } from './brand/HomeWordmarks';
import { facultyContours } from './brand/facultyContours';
import EntranceTitle from './EntranceTitle';
import SurfaceCanvas from './SurfaceCanvas';
import SealBurst from './SealBurst';

const facultyLogo = '/aks1-logo.png';
const sides = facultyContours.flatMap(contour => contour.map(([x, y], index) => {
  const [nextX, nextY] = contour[(index + 1) % contour.length];
  const angle = Math.atan2(nextY - y, nextX - x);
  return {
    left: (x / 583 * 100) + '%',
    top: (y / 474 * 100) + '%',
    width: (Math.hypot(nextX - x, nextY - y) / 583 * 100) + '%',
    '--edge-turn': angle + 'rad',
    '--edge-light': String(.78 + .22 * Math.cos(angle + .6)),
  };
}));
const entranceKey = 'ah:beranda-dibuka-v4';

export function shouldShowEntrance() {
  if (window.location.pathname !== '/' || window.location.hash) return false;
  if (window.location.search === '?intro=1') return true;
  if (window.location.search) return false;
  try { return sessionStorage.getItem(entranceKey) !== '1'; } catch { return true; }
}

export default function HomeEntrance({ onEnter }: { onEnter: () => void }) {
  const [opening, setOpening] = useState(false);
  const section = useRef<HTMLElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const rotation = useRef<HTMLDivElement>(null);
  const complete = useRef(false);
  const enter = useCallback(() => {
    if (complete.current) return;
    complete.current = true;
    try { sessionStorage.setItem(entranceKey, '1'); } catch { /* Continue in memory. */ }
    onEnter();
  }, [onEnter]);

  useEffect(() => { section.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    if (!opening) return;
    const fallback = window.setTimeout(enter, 1120);
    return () => clearTimeout(fallback);
  }, [enter, opening]);

  return (
    <section ref={section} tabIndex={-1} className="ah-entrance" data-opening={opening || undefined} onAnimationEnd={event => { if (event.target === section.current && event.animationName === 'entrance-open') enter(); }}
      aria-labelledby="ah-entrance-title" onKeyDown={event => { if (event.key === 'Escape') enter(); }}>
      <SurfaceCanvas surface="entrance" />
      <div className="ah-entrance-header"><StudioWordmark /></div>
      <div className="ah-entrance-content">
        <div className="ah-seal" data-scene-object>
          <div className="ah-seal-camera" role={opening ? undefined : 'img'} aria-label={opening ? undefined : 'Lambang Akuntansi UNAIR'}>
            <div ref={rotation} className="ah-seal-rotation" aria-hidden={opening || undefined}>
              <div className="ah-seal-solid">
                {sides.map((side, index) => <span key={index} aria-hidden="true" className="ah-seal-side"
                  style={side as CSSProperties} />)}
                <img ref={logo} className="ah-seal-face" src={facultyLogo} alt="" draggable={false} />
                <img className="ah-seal-face ah-seal-back" src={facultyLogo} alt="" draggable={false} />
              </div>
            </div>
          </div>
          {opening && <SealBurst source={logo.current} />}
        </div>
        <div className="ah-entrance-copy">
          <EntranceTitle />
          
          <button type="button" className="ah-enter-button" aria-disabled={opening || undefined}
            onClick={() => {
              if (opening) return;
              if (matchMedia('(prefers-reduced-motion: reduce)').matches) enter();
              else {
                const mark = rotation.current;
                if (mark) mark.style.setProperty('--release-pose', getComputedStyle(mark).transform);
                setOpening(true);
              }
            }}>
            <span className="ah-enter-label">Telusuri</span>
            <span className="ah-enter-arrow" aria-hidden="true">
              <ArrowUpRight size={20} strokeWidth={1.65} />
              <ArrowUpRight size={20} strokeWidth={1.65} />
            </span>
          </button>
        </div>
      </div>

    </section>
  );
}
