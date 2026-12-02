export interface SceneOffset {
  x: number;
  y: number;
}
export type Surface = 'entrance' | 'hero' | 'footer';
export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
/** Two banks of engraved lines bend and open like a ribbon of guilloché. */
export function paintSurface(c: CanvasRenderingContext2D, w: number, h: number, t: number, kind: Surface, dark: boolean, mouse: SceneOffset) {
  const footer = kind === 'footer';
  const wash = c.createLinearGradient(0, 0, w, h);
  wash.addColorStop(0, footer ? '#1b3d31' : dark ? '#1b3028' : '#e4ede0');
  wash.addColorStop(.47, footer ? '#244c3c' : dark ? '#21392f' : '#faf9ef');
  wash.addColorStop(1, footer ? '#203f32' : dark ? '#172820' : '#ebe7d4');
  c.fillStyle = wash;
  c.fillRect(0, 0, w, h);
  const lines = w < 720 ? 30 : 48;
  for (let bank = 0; bank < 2; bank++) {
    const bottom = bank === 1;
    function trace(depth: number) {
      const phase = .13 * t + bank * 2.7;
      const breeze = Math.sin(phase) * .035;
      const drift = mouse.y * (4 + depth * 10);
      c.beginPath();
      for (let i = 0; i <= 68; i++) {
        const x = i / 68;
        const u = x + mouse.x * .011 * (depth + .2);
        const swell = Math.sin(u * 5.45 + bank * 1.7 + breeze) * (.064 + depth * .027);
        const fold = Math.sin(u * 8.1 - depth * 2.6 + phase * .38) * .034;
        const span = .09 + .15 * (.5 + .5 * Math.cos(u * 5.4 + phase * .55));
        const coast = .1 + swell + fold + depth * span;
        const y = (bottom ? 1.05 - coast : coast - .096) * h + drift;
        if (i === 0)
          c.moveTo(0, y);
        else
          c.lineTo(x * w, y);
      }
    }
    const ink = footer ? '#90bba0' : dark ? '#9ab49c' : bottom ? '#316d5c' : '#648774';
    trace(1);
    c.lineTo(w, bottom ? h : 0);
    c.lineTo(0, bottom ? h : 0);
    c.closePath();
    c.fillStyle = ink;
    c.globalAlpha = footer ? .015 : .10;
    c.fill();
    for (let k = 0; k < lines; k++) {
      trace(k / (lines - 1));
      c.strokeStyle = k === lines - 4 && !footer ? (dark ? '#e0c78e' : '#ab8b50') : ink;
      c.globalAlpha = (footer ? .08 : bottom ? .43 : .29) * (.6 + .4 * Math.cos(k * .16));
      c.lineWidth = k % 8 === 0 ? 1.25 : .76;
      c.stroke();
    }
  }
  c.globalAlpha = 1;
}
export interface Cell {
  x: number;
  y: number;
  dx: number;
  dy: number;
  age: number;
  duration: number;
}
export const cellSize = 12;
/** Only cells touched by the swept gesture detach. Each remembers its fixed source rectangle. */
export function fracture(cells: Map<string, Cell>, a: SceneOffset, b: SceneOffset, w: number, h: number, size = cellSize) {
  const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy);
  if (length < 1)
    return;
  const steps = Math.min(90, Math.ceil(length / size));
  for (let i = 1; i <= steps; i++) {
    const cx = Math.floor((a.x + dx * i / steps) / size), cy = Math.floor((a.y + dy * i / steps) / size);
    for (let row = -2; row <= 2; row++)
      for (let col = -2; col <= 2; col++) {
        const x = (cx + col) * size, y = (cy + row) * size;
        if (x < 0 || y < 0 || x + size > w || y + size > h)
          continue;
        const n = ((x * 13 + y * 29 + (x ^ y) * 7) % 113) / 113;
        if (Math.abs(col) + Math.abs(row) > 2 && n > .31)
          continue;
        const key = x + ',' + y;
        if (cells.has(key))
          continue;
        if (cells.size >= 420)
          return;
        cells.set(key, { x, y, dx: (col * .7 + dx / length * .32) * (13 + n * 17), dy: (row * .82 - .37) * (14 + n * 22), age: 0, duration: .75 + n * .55 });
      }
  }
}
export function renderFracture(c: CanvasRenderingContext2D, plate: HTMLCanvasElement, sx: number, sy: number, cells: Map<string, Cell>, dt: number, size = cellSize) {
  for (const [key, cell] of cells) {
    cell.age += dt;
    if (cell.age >= cell.duration) {
      cells.delete(key);
      continue;
    }
    const progress = Math.min(1, cell.age / .13);
    const gap = size * progress;
    c.clearRect(cell.x + (size - gap) / 2, cell.y + (size - gap) / 2, gap, gap);
  }
  for (const cell of cells.values()) {
    const p = cell.age / cell.duration;
    const rise = Math.min(1, p / .23);
    const fall = Math.max(0, (p - .23) / .77);
    const k = rise * rise * (3 - 2 * rise) * (1 - fall * fall * (3 - 2 * fall));
    const shrink = size * k * .13;
    c.drawImage(plate, cell.x * sx, cell.y * sy, size * sx, size * sy, cell.x + cell.dx * k + shrink, cell.y + cell.dy * k + shrink, size - 2 * shrink, size - 2 * shrink);
  }
}
