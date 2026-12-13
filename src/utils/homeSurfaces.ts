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
  wash.addColorStop(0, dark ? '#11192e' : '#1b2b54');
  wash.addColorStop(.58, dark ? '#17284c' : '#263f75');
  wash.addColorStop(1, dark ? '#242146' : '#252957');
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
  // Two engraved bands around the wordmark. The wipe uses the original
  // pointer field, so the cover and the lettering break up together.
  c.fillStyle = dark ? '#111a30' : '#f7f5ee';
  c.fillRect(0,0,w,h);
  const mobile = w < 720;
  const strips = mobile ? 46 : 70;
  for (const bottom of [false,true]) {
    const phase = t*.31 + (bottom ? 0 : 2.3);
    const gradient = c.createLinearGradient(0,0,w,0);
    const colors = bottom
      ? (dark ? ['#a69eff','#659bff','#69ddc6'] : ['#7356bd','#285dcc','#07867f'])
      : (dark ? ['#82d7cf','#a6a3ff','#ff9d77'] : ['#187c83','#715fc4','#dc521f']);
    colors.forEach((color,i)=>gradient.addColorStop(i/2,color));
    c.save();
    if (bottom) { c.translate(0,h); c.scale(1,-1); }
    // Reserve the centre for actions even on a short screen or in landscape.
    const band = clamp((h - (mobile ? 245 : Math.max(245, w*.1 + 145))) / (h * .7), .38, 1);
    c.scale(1, band);
    const offset = (bottom ? -.045 : .045) + mouse.x*.028;
    const crest = .055 * Math.sin(phase) + offset;
    const span = mobile ? .32 : .29;
    c.strokeStyle=gradient;
    for (let i=0;i<=strips;i++) {
      const d=i/strips;
      const swing=Math.sin(d*3.75 + phase*.7)*.04;
      c.beginPath();
      const x1=bottom ? .31:.17;
      const x2=bottom ? .72:.62;
      const m=mouse.y*.018;
      const y1=bottom?span-.34*d:span*.96-.19*d;
      const y2=bottom?span*.96-.18*d:span-.33*d;
      c.moveTo(-1,h*(y1+swing+m));
      c.bezierCurveTo(w*(x1+crest+d*.13),h*((bottom ? .38:.03)-d*.26+swing),
        w*(x2+crest-d*.1),h*((bottom?-.18:.49)+d*(bottom ? .26:-.58)+m),
        w+1,h*(y2-swing));
      c.globalAlpha=.64+.26*Math.cos(d*6.28);
      c.lineWidth=(mobile?1.1:1.35)*(.65+Math.sin(d*Math.PI)*.8);
      c.stroke();
    }
    c.restore();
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
