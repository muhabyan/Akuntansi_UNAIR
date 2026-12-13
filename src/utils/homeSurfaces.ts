export interface SceneOffset {
  x: number;
  y: number;
}
export type Surface = 'entrance' | 'hero' | 'footer';
export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

function paintEntrance(c: CanvasRenderingContext2D, w: number, h: number, t: number, dark: boolean, mouse: SceneOffset) {
  const light = c.createLinearGradient(0, 0, w, h);
  light.addColorStop(0, dark ? '#263f33' : '#e5ede1');
  light.addColorStop(.5, dark ? '#1b2b23' : '#faf8ef');
  light.addColorStop(1, dark ? '#17261f' : '#ece9d9');
  c.fillStyle = light;
  c.fillRect(0, 0, w, h);

  const compact = w < 640;
  const count = compact ? 23 : 43;
  for (const lower of [false, true]) {
    const phase = t * .47 + (lower ? 2.25 : 0);
    const swell = Math.sin(phase) * .017;
    const turn = Math.cos(phase * .72) * .021;
    const ink = lower ? (dark ? '#9ac2aa' : '#4a806a') : (dark ? '#a5b7a0' : '#668a75');
    const origin = lower ? .018 : -.025;
    const y = (value: number) => (lower ? 1 - value - origin : value + origin) * h + mouse.y * (compact ? 4 : 10);
    const x = (value: number) => (value + mouse.x * (lower ? .012 : -.012)) * w;
    function trace(depth: number) {
      const opening = depth * (compact ? .14 : .13);
      c.beginPath();
      c.moveTo(x(-.055), y(.11 + .5 * opening - swell));
      c.bezierCurveTo(x(.133), y(.20 + opening + turn), x(.226), y(.12 + .9 * opening + swell), x(.366), y(.067 + .65 * opening));
      c.bezierCurveTo(x(.549), y(.002 + .25 * opening - turn), x(.738), y(-.018 + 1.45 * opening + swell), x(.878), y(.058 + 1.08 * opening - swell));
      c.bezierCurveTo(x(.928), y(.085 + opening), x(.99), y(.11 + .65 * opening + turn), x(1.055), y(.142 + .45 * opening));
    }

    trace(1);
    c.lineTo(w * 1.08, lower ? h : 0);
    c.lineTo(-w * .08, lower ? h : 0);
    c.closePath();
    c.fillStyle = ink;
    c.globalAlpha = dark ? .085 : .105;
    c.fill();
    c.strokeStyle = ink;
    for (let i = 0; i < count; i++) {
      const depth = i / (count - 1);
      trace(depth);
      c.globalAlpha = (lower ? .33 : .25) * (.57 + depth * .43);
      c.lineWidth = i === count - 1 || i % 11 === 0 ? 1.25 : .73;
      c.stroke();
    }
    c.globalAlpha = 1;
  }
}

/** Two banks of engraved lines bend and open like a ribbon of guilloché. */
function paintFooter(c: CanvasRenderingContext2D, w: number, h: number, dark: boolean) {
  const wash = c.createLinearGradient(0, h * .80, w, h * .15);
  wash.addColorStop(0, dark ? '#11251d' : '#1a382d');
  wash.addColorStop(.58, dark ? '#1a372a' : '#214637');
  wash.addColorStop(1, dark ? '#153025' : '#1c3d30');
  c.fillStyle = wash;
  c.fillRect(0, 0, w, h);

  const ink = c.createLinearGradient(0, h, w, 0);
  ink.addColorStop(0, '#9ec4a430');
  ink.addColorStop(.47, '#b0c9ac17');
  ink.addColorStop(1, '#a6c9ad48');
  const lines = w < 560 ? 18 : 32;
  c.strokeStyle = ink;
  for (let i = 0; i < lines; i++) {
    const depth = i / (lines - 1);
    c.beginPath();
    c.moveTo(-w * .07, h * (.92 + depth * .29));
    c.bezierCurveTo(w * .28, h * (.78 + depth * .31), w * .50, h * (.56 + depth * .40), w * .64, h * (.28 + depth * .32));
    c.bezierCurveTo(w * .81, h * (-.19 + depth * .32), w * .94, h * (-.11 + depth * .28), w * 1.06, h * (-.05 + depth * .36));
    c.lineWidth = i % 8 === 0 ? 1.25 : .76;
    c.stroke();
  }
}

export function paintSurface(c: CanvasRenderingContext2D, w: number, h: number, t: number, kind: Surface, dark: boolean, mouse: SceneOffset) {
  if (kind === 'entrance') {
    paintEntrance(c, w, h, t, dark, mouse);
    return;
  }
  if (kind === 'footer') {
    paintFooter(c, w, h, dark);
    return;
  }
  const wash = c.createLinearGradient(0, 0, w, h);
  wash.addColorStop(0, dark ? '#1b3028' : '#e4ede0');
  wash.addColorStop(.47, dark ? '#21392f' : '#faf9ef');
  wash.addColorStop(1, dark ? '#172820' : '#ebe7d4');
  c.fillStyle = wash;
  c.fillRect(0, 0, w, h);
  const lines = w < 720 ? 19 : 34;
  for (let bank = 0; bank < 2; bank++) {
    const bottom = bank === 1;
    function trace(depth: number) {
      const phase = .18 * t + bank * 2.7;
      const breeze = Math.sin(phase) * .13;
      const drift = mouse.y * (3 + depth * 6);
      c.beginPath();
      for (let i = 0; i <= 56; i++) {
        const x = i / 56;
        const u = x + mouse.x * .011 * (depth + .2);
        const swell = Math.sin(u * 5.05 + bank * 1.85 + breeze) * (.049 + depth * .018);
        const fold = Math.sin(u * 8.4 - depth * 1.6 + phase * .35) * .016;
        const span = .073 + .095 * (.5 + .5 * Math.cos(u * 5.6 + bank + phase * .45));
        const coast = .09 + swell + fold + depth * span;
        const y = (bottom ? 1.04 - coast : coast - .085) * h + drift;
        if (i === 0)
          c.moveTo(0, y);
        else
          c.lineTo(x * w, y);
      }
    }
    const ink = dark ? '#9ab49c' : bottom ? '#316d5c' : '#648774';
    trace(1);
    c.lineTo(w, bottom ? h : 0);
    c.lineTo(0, bottom ? h : 0);
    c.closePath();
    c.fillStyle = ink;
    c.globalAlpha = bottom ? .10 : .06;
    c.fill();
    for (let k = 0; k < lines; k++) {
      trace(k / (lines - 1));
      c.strokeStyle = ink;
      c.globalAlpha = (bottom ? .36 : .28) * (.48 + .52 * Math.sin(Math.PI * (k + 1) / (lines + 1)));
      c.lineWidth = k === lines - 1 ? 1.25 : .8;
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
