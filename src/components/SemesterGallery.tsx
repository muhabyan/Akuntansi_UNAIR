import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, LockKeyhole, Pause, Play } from 'lucide-react';
interface Props {
  semesters: {
    id: string;
    number: number;
    title: string;
    locked?: boolean;
    totalSks: number;
  }[];
  initialIndex: number;
  openIndex: number | null;
  onOpen: (index: number) => void;
}
const titles = ['Dasar akuntansi', 'Akuntansi & bisnis', 'Keuangan & sistem', 'Audit & pelaporan', 'Teori & penelitian'];
const wrap = (n: number, size: number) => ((n % size) + size) % size;
// Printed curves are live vector paths. Keep the title and controls selectable.
const covers = Array.from({length:8}, (_,n) => {
  const paths: string[] = [];
  for (let i=0; i<28; i++) {
    const a=i/27;
    const rx=28+a*65;
    const ry=83-53*a;
    paths.push('M '+(-rx)+' 0 a '+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0 a '+rx+' '+ry+' 0 1 0 '+(-2*rx)+' 0');
  }
  return <svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
    {paths.map((path,i) => <path key={i} d={path} transform={'rotate('+(n*23+i*(2+n*.8))+') translate('+(Math.cos(i*.12)*n*4)+' 0)'}/>)}
  </svg>;
});
function projectCard(width: number, height: number, left: number, right: number) {
  const stretch = left / right;
  const perspective = (stretch - 1) / width;
  const leftTop = (height - left) / 2;
  const rightTop = (height - right) / 2;
  const slope = (rightTop * stretch - leftTop) / width;
  // Transform the whole card plane, including its artwork and text.
  return `matrix3d(${stretch},${slope},0,${perspective},0,${left / height},0,0,0,0,1,0,0,${leftTop},0,1)`;
}
export default function SemesterGallery({ semesters, initialIndex, openIndex, onOpen }: Props) {
  const rail = useRef<HTMLDivElement>(null);
  const syncPlayback = useRef<() => void>(() => { });
  const select = useRef<(index: number) => void>(() => { });
  const [center, setCenter] = useState(initialIndex);
  const [onscreen, setOnscreen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const hold = useRef(false), selected = useRef(openIndex), dragged = useRef(false);
  const chooseAfterDrag = useRef(choose);
  chooseAfterDrag.current = choose;
  hold.current = paused;
  selected.current = openIndex;
  const count = semesters.length;
  useLayoutEffect(() => {
    const stage = rail.current;
    if (!stage || !count)
      return;
    const cards = Array.from(stage.querySelectorAll<HTMLButtonElement>('.reel-card'));
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const clock = document.documentElement.animate?.([], { duration: 1e9, iterations: Infinity });
    const currentTime = () => Number(clock?.currentTime ?? performance.now());
    let w = 0, h = 0, u = 1, visible = false, hover = false, frame = 0, previousTime = 0;
    let offset = initialIndex * 196, velocity = 0, lastCenter = initialIndex;
    let drag: {
      id: number;
      start: number;
      last: number;
      time: number;
      origin: number;
    } | null = null;
    let destination: number | null = null, disposed = false;
    // Undo the outward projection so a grabbed card stays under the finger even at the rim.
    function projectedToTrack(clientX: number) {
      if (!stage)
        return 0;
      const x = (clientX - stage.getBoundingClientRect().left - w / 2) / u;
      const radius = w / (2 * u) * .981;
      let t = x;
      for (let i = 0; i < 4; i++) {
        const k = .083 * (t / radius) ** 2;
        t -= (t * (1 + k) - x) / (1 + 3 * k);
      }
      return t;
    }
    function render() {
      if (!stage || !w || !h)
        return;
      cards.forEach((card, i) => {
        const cycle = count * 196, t = wrap(i * 196 - offset + cycle / 2, cycle) - cycle / 2;
        const normal = w / (2 * u) * .981;
        const d = Math.abs(t / normal);
        const x = t * (1 + .083 * (t / normal) ** 2);
        const width = (170 + 48 * Math.min(1.4, d * d)) * u;
        const edge = (side: number) => (280 + 92 * Math.min(1.34, Math.abs((x + side * width / (2 * u)) / normal)) ** 2.6) * u;
        const left = edge(-1), right = edge(1), height = Math.max(left, right);
        const cx = w / 2 + x * u;
        if (cx + width / 2 < 0 || cx - width / 2 > w) {
          card.style.visibility = 'hidden';
          return;
        }
        const y = h / 2 - 12 * Math.min(1.4, d * d) * u;
        card.style.visibility = 'visible';
        card.style.width = width + 'px';
        card.style.height = height + 'px';
        card.style.transform = `translate(${cx - width / 2}px,${y - height / 2}px) ${projectCard(width, height, left, right)}`;
      });
      const nearest = wrap(Math.round(offset / 196), count);
      if (nearest !== lastCenter) {
        lastCenter = nearest;
        setCenter(nearest);
      }
    }
    function tick() {
      frame = 0;
      if (disposed || !visible || document.hidden)
        return;
      const now = currentTime(), dt = previousTime ? Math.min(.065, (now - previousTime) / 1000) : 0;
      previousTime = now;
      const still = hold.current || media.matches;
      if (destination !== null) {
        const delta = destination - offset;
        offset += delta * (still ? 1 : 1 - Math.exp(-15 * dt));
        if (Math.abs(delta) < .12 || still) {
          offset = destination;
          destination = null;
        }
      }
      else if (!drag) {
        offset += velocity * dt;
        velocity *= Math.exp(-3 * dt);
        if (Math.abs(velocity) < .25)
          velocity = 0;
        if (!still && !hover && selected.current === null && !stage?.contains(document.activeElement))
          offset += 50 * dt;
      }
      render();
      if (visible && !disposed && ((!still && selected.current === null) || destination !== null || Math.abs(velocity) > .25 || drag))
        frame = requestAnimationFrame(tick);
    }
    function wake() { if (!disposed && visible && !frame && !document.hidden)
      frame = requestAnimationFrame(tick); }
    function resize() {
      if (!stage)
        return;
      w = stage.clientWidth;
      h = stage.clientHeight;
      u = w <= 820 ? Math.min(w / 640, .62) : Math.min(w / 1470, 1.5);
      render();
      wake();
    }
    function playback() {
      previousTime = 0;
      setOnscreen(visible && !document.hidden);
      wake();
    }
    function motion() { setReduced(media.matches); velocity = 0; playback(); render(); }
    function pointerDown(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0)
        return;
      drag = { id: e.pointerId, start: e.clientX, last: e.clientX, time: performance.now(), origin: offset };
      destination = null;
      velocity = 0;
      dragged.current = false;
    }
    function pointerMove(e: PointerEvent) {
      if (!drag || !stage || drag.id !== e.pointerId)
        return;
      const dx = e.clientX - drag.start;
      if (!dragged.current && Math.abs(dx) < 5)
        return;
      if (!dragged.current)
        stage.setPointerCapture?.(e.pointerId);
      dragged.current = true;
      stage.dataset.dragging = 'true';
      const now = performance.now();
      velocity = Math.max(-2100, Math.min(2100, (projectedToTrack(drag.last) - projectedToTrack(e.clientX)) * 1000 / Math.max(8, now - drag.time)));
      offset = drag.origin + projectedToTrack(drag.start) - projectedToTrack(e.clientX);
      drag.last = e.clientX;
      drag.time = now;
      render();
    }
    function end(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId || !stage)
        return;
      if (performance.now() - drag.time > 100 || media.matches || e.type === 'pointercancel')
        velocity = 0;
      drag = null;
      delete stage.dataset.dragging;
      if (stage.hasPointerCapture?.(e.pointerId))
        stage.releasePointerCapture(e.pointerId);
      if (dragged.current && e.type !== 'pointercancel') {
        const nearest = wrap(Math.round((offset + velocity * .1) / 196), count);
        chooseAfterDrag.current(nearest);
      } else wake();
    }
    function enter() { hover = true; }
    function leave() { hover = false; wake(); }
    select.current = i => {
      const cycle = count * 196;
      destination = offset + wrap(i * 196 - offset + cycle / 2, cycle) - cycle / 2;
      velocity = 0;
      if (!visible || media.matches) {
        offset = destination;
        destination = null;
        render();
      }
      wake();
    };
    const size = new ResizeObserver(resize);
    size.observe(stage);
    resize();
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; playback(); });
    io.observe(stage);
    media.addEventListener('change', motion);
    stage.addEventListener('pointerdown', pointerDown);
    stage.addEventListener('pointermove', pointerMove);
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
    stage.addEventListener('pointerenter', enter);
    stage.addEventListener('pointerleave', leave);
    syncPlayback.current = playback;
    document.addEventListener('visibilitychange', playback);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      clock?.cancel();
      io.disconnect();
      size.disconnect();
      media.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', playback);
      stage.removeEventListener('pointerdown', pointerDown);
      stage.removeEventListener('pointermove', pointerMove);
      stage.removeEventListener('pointerup', end);
      stage.removeEventListener('pointercancel', end);
      stage.removeEventListener('pointerenter', enter);
      stage.removeEventListener('pointerleave', leave);
      syncPlayback.current = () => { };
    };
  }, [initialIndex, count]);
  useLayoutEffect(() => { syncPlayback.current(); }, [paused]);
  function choose(index: number) {
    if (semesters[index].locked) {
      select.current(selected.current ?? initialIndex);
      return;
    }
    select.current(index);
    onOpen(index);
  }
  return <div className="semester-reels">

  <div className="reel-band" ref={rail} role="group" aria-label="Katalog semester" aria-describedby="archive-gesture-hint">
   {semesters.map((s, i) => <button key={s.id} type="button" tabIndex={-1} className="reel-card" data-volume={s.number} aria-label={"Buka " + s.title} aria-disabled={s.locked || undefined} aria-expanded={s.locked ? undefined : openIndex === i} onClick={e => { if (!e.detail || !dragged.current)
      choose(i); }}>
    <span className="folio-spine" aria-hidden="true">{String(s.number).padStart(2, '0')}</span>
    <span className="folio-orbit" data-spinning={onscreen && !paused && !reduced || undefined}>{covers[i]}</span>
      <span className="reel-caption"><b>{s.title}</b><span>{s.locked ? 'Belum tersedia' : titles[i]}</span></span>
      <span className="reel-link" aria-hidden="true">{s.locked ? <LockKeyhole size={14}/> : <ArrowUpRight size={18}/>}</span>
   </button>)}
  </div>
  <div className="ah-shelf-controls" aria-label="Pilih semester">
   {semesters.map((s, i) => <button key={s.id} type="button" aria-label={s.title + (s.locked ? ', belum tersedia' : '')} disabled={s.locked} aria-pressed={center === i} aria-controls="course-index" onClick={() => choose(i)}>{String(s.number).padStart(2, '0')}</button>)}
   {!reduced && <button className="reel-pause" type="button" aria-label={paused ? 'Putar katalog' : 'Jeda katalog'} aria-pressed={paused} onClick={() => setPaused(v => !v)}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button>}
  </div>
 </div>;
}
