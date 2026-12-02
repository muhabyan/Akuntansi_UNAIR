import { useEffect, useRef } from 'react';
import { fracture, renderFracture, type Cell, type SceneOffset } from '../utils/homeSurfaces';
import { HomeWordmark } from './brand/HomeWordmarks';

const pad = 42;
const pixelSize = 6;

export default function FragmentTitle({ children, reveal = false, mark = false }: { children: string; reveal?: boolean; mark?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const original = useRef<HTMLSpanElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const title = root.current, text = original.current, canvas = overlay.current;
    const scope = title?.closest('.ah-entrance,.archive-hero,.ah-footer');
    if (!title || !text || !canvas || !scope) return;
    const context = canvas.getContext('2d');
    const plate = document.createElement('canvas');
    const source = plate.getContext('2d');
    if (!context || !source) return;
    const art = new Image();
    if (mark) art.src = '/brand/akuntansihub.svg';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const cells = new Map<string, Cell>();
    let previous: SceneOffset | null = null;
    let frame = 0, last = 0, ratio = 1, width = 0, height = 0;
    let paintedColor = '';

    function draw(now: number) {
      frame = 0;
      if (!canvas || !context || !title) return;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(plate, 0, 0);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      renderFracture(context, plate, ratio, ratio, cells, last ? Math.min(.05, (now - last) / 1000) : 0, pixelSize);
      last = now;
      title.toggleAttribute('data-scattering', cells.size > 0);
      if (cells.size) frame = requestAnimationFrame(draw);
      else last = 0;
    }

    function sample() {
      if (!text || !canvas || !source || (mark && !art.naturalWidth)) return false;
      const style = getComputedStyle(text);
      const w = text.offsetWidth, h = text.offsetHeight;
      if (!w || !h) return false;
      const scale = Math.min(2, window.devicePixelRatio || 1);
      if (paintedColor === style.color && width === w + pad * 2 && height === h + pad * 2 && ratio === scale) return true;
      width = w + pad * 2; height = h + pad * 2; ratio = scale;
      canvas.width = plate.width = Math.ceil(width * ratio);
      canvas.height = plate.height = Math.ceil(height * ratio);
      source.scale(ratio, ratio);
      source.fillStyle = style.color;
      if (mark) {
        source.drawImage(art, pad, pad, w, h);
        source.globalCompositeOperation = 'source-in';
        source.fillRect(0, 0, width, height);
        source.globalCompositeOperation = 'source-over';
      } else {
        source.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ');
        source.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
        const metrics = source.measureText(children);
        const baseline = pad + (h + metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
        source.textAlign = 'center';
        source.fillText(children, pad + w / 2, baseline);
      }
      previous = null;
      cells.clear();
      paintedColor = style.color;
      return true;
    }

    function follow(event: Event) {
      const pointer = event as PointerEvent;
      if (!title || !scope || reduced.matches || pointer.pointerType === 'touch' || scope.closest('[inert]')) return;
      const area = title.getBoundingClientRect();
      if (pointer.clientX < area.left - 3 || pointer.clientX > area.right + 3 ||
          pointer.clientY < area.top - 3 || pointer.clientY > area.bottom + 3) {
        previous = null;
        return;
      }
      if (!sample()) return;
      const point = {
        x: pad + (pointer.clientX - area.left) * (width - 2 * pad) / area.width,
        y: pad + (pointer.clientY - area.top) * (height - 2 * pad) / area.height,
      };
      if (previous) fracture(cells, previous, point, width, height, pixelSize);
      previous = point;
      if (cells.size && !frame) frame = requestAnimationFrame(draw);
    }

    function reset() {
      previous = null;
      cells.clear();
      title?.removeAttribute('data-scattering');
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      paintedColor = '';
    }

    scope.addEventListener('pointermove', follow, { passive: true });
    reduced.addEventListener('change', reset);
    return () => {
      scope.removeEventListener('pointermove', follow);
      reduced.removeEventListener('change', reset);
      reset();
    };
  }, [children, mark]);

  return <span className="fragment-render" data-mark={mark || undefined} data-reveal={reveal || undefined} ref={root}>
    <span ref={original} className="fragment-original">{mark ? <HomeWordmark /> : children}</span>
    <canvas ref={overlay} aria-hidden="true" />
  </span>;
}

