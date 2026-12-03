import { useEffect, useRef } from 'react';
import { clamp, fracture, paintSurface, renderFracture, type SceneOffset, type Surface, type Cell } from '../utils/homeSurfaces';
export default function SurfaceCanvas({ surface }: {
  surface: Surface;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el)
      return;
    const ctx = el.getContext('2d');
    const plate = document.createElement('canvas'), src = plate.getContext('2d');
    if (!ctx || !src)
      return;
    const scope = el.closest<HTMLElement>('.ah-entrance,.archive-hero,.ah-footer')!;
    const object = scope.querySelector<HTMLElement>('[data-scene-object]');
    const home = scope.closest('[data-home]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = matchMedia('(pointer: fine)');
    const still = () => scope.hasAttribute('data-opening') || scope.hasAttribute('data-motion-paused');
    let width = 0, height = 0, sx = 1, sy = 1, raf = 0, lastPaint = -100, last = 0, t = 0, visible = true, dirty = true;
    let previous: SceneOffset | null = null;
    const cells = new Map<string, Cell>();
    const target = { x: 0, y: 0 }, movement = { x: 0, y: 0 };
    function queue() { if (!raf && visible && !document.hidden)
      raf = requestAnimationFrame(draw); }
    function draw(now: number) {
      raf = 0;
      if (!el || !ctx || !src || !width || !height)
        return;
      const animated = !reduced.matches && !still() && !home?.hasAttribute('inert');
      if (scope.hasAttribute('data-opening') && !dirty) return;
      const entranceOnTouch = surface === 'entrance' && !finePointer.matches;
      const frameInterval = entranceOnTouch ? 31 : 15;
      if (last && now - last < frameInterval && !dirty && animated) {
        queue();
        return;
      }
      const dt = last ? clamp((now - last) / 1000, 0, .09) : 0;
      last = now;
      if (animated)
        t += dt;
      const damping = 1 - Math.exp(-9 * dt);
      movement.x += (target.x - movement.x) * damping;
      movement.y += (target.y - movement.y) * damping;
      if (object && animated && finePointer.matches)
        object.style.transform = 'translate(' + movement.x * 13 + 'px,' + movement.y * 9 + 'px)';
      const paintInterval = surface === 'entrance' ? (entranceOnTouch ? 31 : 24) : 48;
      const repaint = dirty || (animated && surface !== 'footer' && now - lastPaint >= paintInterval);
      if (repaint) {
        lastPaint = now;
        paintSurface(src, width, height, t, surface, document.documentElement.classList.contains('dark'), movement);
        dirty = false;
      }
      // Copy at device resolution; even fractional CSS sizes cover the entire backing store.
      if (repaint || cells.size) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(plate, 0, 0);
        ctx.setTransform(sx, 0, 0, sy, 0, 0);
        if (cells.size)
          renderFracture(ctx, plate, sx, sy, cells, dt);
      }
      if (animated && (surface !== 'footer' || cells.size))
        queue();
      else
        last = 0;
    }
    function layout() {
      if (!el || !src)
        return;
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h)
        return;
      const dpr = Math.min(surface === 'entrance' && !finePointer.matches ? 1 : 1.5, window.devicePixelRatio || 1);
      if (w === width && h === height && el.width === Math.round(w * dpr))
        return;
      width = w;
      height = h;
      el.width = plate.width = Math.round(w * dpr);
      el.height = plate.height = Math.round(h * dpr);
      sx = el.width / w;
      sy = el.height / h;
      src.setTransform(sx, 0, 0, sy, 0, 0);
      dirty = true;
      cells.clear();
      previous = null;
      cancelAnimationFrame(raf);
      draw(performance.now());
    }
    function follow(ev: PointerEvent) {
      if (!el || !visible || !finePointer.matches || ev.pointerType === 'touch' ||
          reduced.matches || still() || home?.hasAttribute('inert'))
        return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height)
        return;
      const p = { x: (ev.clientX - r.left) * width / r.width, y: (ev.clientY - r.top) * height / r.height };
      if (p.x < 0 || p.y < 0 || p.x > width || p.y > height) {
        leave();
        return;
      }
      target.x = p.x / width * 2 - 1;
      target.y = p.y / height * 2 - 1;
      if (previous)
        fracture(cells, previous, p, width, height);
      previous = p;
      queue();
    }
    function leave() { previous = null; target.x = target.y = 0; }
    function refresh() {
      dirty = true; last = 0; cells.clear(); leave();
      movement.x = movement.y = 0;
      if (object && (reduced.matches || still())) object.style.removeProperty('transform');
      queue();
    }
    function activity() { if (document.hidden || !visible) {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      leave();
    }
    else
      refresh(); }
    const sizes = new ResizeObserver(layout);
    sizes.observe(el);
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; activity(); });
    view.observe(el);
    const theme = new MutationObserver(refresh);
    theme.observe(document.documentElement, { attributeFilter: ['class'] });
    if (surface === 'entrance')
      theme.observe(scope, { attributeFilter: ['data-motion-paused'] });
    if (home)
      theme.observe(home, { attributeFilter: ['inert'] });
    scope.addEventListener('pointermove', follow, { passive: true });
    scope.addEventListener('pointerleave', leave);
    scope.addEventListener('pointercancel', leave);
    reduced.addEventListener('change', refresh);
    finePointer.addEventListener('change', refresh);
    document.addEventListener('visibilitychange', activity);
    layout();
    return () => {
      cancelAnimationFrame(raf);
      sizes.disconnect();
      view.disconnect();
      theme.disconnect();
      scope.removeEventListener('pointermove', follow);
      scope.removeEventListener('pointerleave', leave);
      scope.removeEventListener('pointercancel', leave);
      document.removeEventListener('visibilitychange', activity);
      reduced.removeEventListener('change', refresh);
      finePointer.removeEventListener('change', refresh);
    };
  }, [surface]);
  return <canvas ref={ref} className="ah-surface-canvas" aria-hidden="true"/>;
}
