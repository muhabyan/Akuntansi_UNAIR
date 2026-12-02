import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { StudioWordmark } from './brand/HomeWordmarks';
import { facultyContours } from './brand/facultyContours';
import EntranceTitle from './EntranceTitle';
import SurfaceCanvas from './SurfaceCanvas';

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
// Adjacent triangles share their vertices, so the assembled pieces cover the original artwork exactly.
const knots = Array.from({ length: 6 }, (_, row) => Array.from({ length: 7 }, (_, col) => [
  col * 100 / 6 + (col > 0 && col < 6 ? 3.5 * Math.sin(col * 13 + row * 3) : 0),
  row * 20 + (row > 0 && row < 5 ? 4.5 * Math.cos(col * 3 + row * 7) : 0),
]));
const shards = knots.slice(0, -1).flatMap((line, row) => line.slice(0, -1).flatMap((a, col) => {
  const b=line[col+1], c=knots[row+1][col+1], d=knots[row+1][col];
  return [[a,b,c],[a,c,d]].map((points, half) => {
    const x=(points[0][0]+points[1][0]+points[2][0])/3-50;
    const y=(points[0][1]+points[1][1]+points[2][1])/3-52;
    const seed=Math.sin(row*6+col*11+half*2);
    return {
      clip: 'polygon('+points.map(p=>p[0]+'% '+p[1]+'%').join(',')+')',
      x:x*.35+seed*3, y:y*.29+seed*3, yaw:seed*36, roll:x*.4+seed*31,
      depth:85+(1-Math.abs(seed))*125, delay:Math.round((Math.abs(x)+Math.abs(y))*.85),
    };
  });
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
          <div className="ah-seal-camera" style={{ '--faculty-face': 'url("'+facultyLogo+'")' } as CSSProperties} role={opening ? undefined : 'img'} aria-label={opening ? undefined : 'Lambang Akuntansi UNAIR'}>
            <div className="ah-seal-rotation" aria-hidden={opening || undefined}>
              {opening && shards.map(shard => (
                <span className="ah-seal-piece" key={shard.clip} style={{
                  '--piece-clip': shard.clip, '--piece-x': shard.x + 'vw', '--piece-y': shard.y + 'vh',
                  '--piece-yaw': shard.yaw + 'deg', '--piece-roll': shard.roll + 'deg',
                  '--piece-z': shard.depth + 'px', '--piece-delay': shard.delay + 'ms',
                } as CSSProperties} />
              ))}
              <div className="ah-seal-solid">
                {sides.map((side, index) => <span key={index} aria-hidden="true" className="ah-seal-side"
                  style={side as CSSProperties} />)}
                <img className="ah-seal-face" src={facultyLogo} alt="" draggable={false} />
                <img className="ah-seal-face ah-seal-back" src={facultyLogo} alt="" draggable={false} />
              </div>
            </div>
          </div>
        </div>
        <div className="ah-entrance-copy">
          <EntranceTitle />
          
          <button type="button" className="ah-enter-button" aria-disabled={opening || undefined}
            onClick={() => {
              if (opening) return;
              if (matchMedia('(prefers-reduced-motion: reduce)').matches) enter();
              else {
                const mark=section.current?.querySelector<HTMLElement>('.ah-seal-rotation');
                if(mark) mark.style.setProperty('--release-pose',getComputedStyle(mark).transform);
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
