import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { HomeWordmark, StudioWordmark } from './brand/HomeWordmarks';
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
const reducedMotion = '(prefers-reduced-motion: reduce)';

export function shouldShowEntrance() {
  if (window.location.pathname !== '/' || window.location.hash) return false;
  if (window.location.search === '?intro=1') return true;
  if (window.location.search) return false;
  try { return sessionStorage.getItem(entranceKey) !== '1'; } catch { return true; }
}

export default function HomeEntrance({ onEnter }: { onEnter: () => void }) {
  const [opening, setOpening] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia(reducedMotion).matches);
  const section = useRef<HTMLElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  const rotation = useRef<HTMLDivElement>(null);
  const complete = useRef(false);
  const enter = useCallback(() => {
    if (complete.current) return;
    complete.current = true;
    try { sessionStorage.setItem(entranceKey, '1'); } catch { /* Continue in memory. */ }
    onEnter();
  }, [onEnter]);

  useEffect(() => {
    section.current?.focus({ preventScroll: true });
    const preference = matchMedia(reducedMotion);
    const sync = () => setReduced(preference.matches);
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    if (!opening) return;
    if (reduced) { enter(); return; }
    const fallback = window.setTimeout(enter, 1010);
    return () => clearTimeout(fallback);
  }, [enter, opening, reduced]);

  return (
    <section ref={section} tabIndex={-1} className="ah-entrance" data-opening={opening || undefined}
      data-motion-paused={paused || reduced || undefined}
      aria-labelledby="ah-entrance-title" onKeyDown={event => { if (event.key === 'Escape') enter(); }}>
      <div ref={veil} className="ah-entrance-veil" aria-hidden="true"
        onAnimationEnd={event => { if (event.target === veil.current && event.animationName === 'entrance-rift') enter(); }}>
        <SurfaceCanvas surface="entrance" />
      </div>
      <div className="ah-entrance-header"><HomeWordmark /><StudioWordmark /></div>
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
          <EntranceTitle paused={paused || reduced || opening} />
          <button type="button" className="ah-enter-button" aria-disabled={opening || undefined}
            onClick={event => {
              if (opening) return;
              if (paused || reduced || event.detail === 0) enter();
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
      {!reduced && <button type="button" className="ah-motion-toggle" aria-disabled={opening || undefined}
        aria-label={paused ? 'Lanjutkan animasi' : 'Jeda animasi'}
        onClick={() => { if (!opening) setPaused(value => !value); }}>
        {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
      </button>}
    </section>
  );
}
