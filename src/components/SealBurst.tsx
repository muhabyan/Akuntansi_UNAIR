import { useLayoutEffect, useRef } from 'react';

type Point = [number, number];

// The anchor points follow the painted arms of the seal. The cells join edge to edge,
// and clipping the source alpha preserves the holes in the mark.
const anchors: Point[] = [
  [.46, .13], [.59, .15], [.69, .13], [.76, .15],
  [.40, .31], [.53, .34], [.63, .36], [.70, .34],
  [.31, .49], [.43, .52], [.55, .51], [.71, .51],
  [.24, .69], [.36, .70], [.54, .72], [.79, .69],
  [.17, .88], [.32, .89], [.48, .88], [.66, .87], [.85, .88], [.94, .91],
];

const alignMs = 155;
function cellAt(anchor: Point, width: number, height: number) {
  let cell: Point[] = [[0, 0], [width, 0], [width, height], [0, height]];
  const [ax, ay] = [anchor[0] * width, anchor[1] * height];
  for (const other of anchors) {
    if (anchor === other) continue;
    const [bx, by] = [other[0] * width, other[1] * height];
    const distance = ([x, y]: Point) =>
      (x - (ax + bx) / 2) * (bx - ax) + (y - (ay + by) / 2) * (by - ay);
    const clipped: Point[] = [];
    cell.forEach((start, i) => {
      const end = cell[(i + 1) % cell.length];
      const a = distance(start), b = distance(end);
      if (a <= 0) clipped.push(start);
      if ((a <= 0) !== (b <= 0)) {
        const t = a / (a - b);
        clipped.push([start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t]);
      }
    });
    cell = clipped;
  }
  return cell;
}

function makePieces(source: HTMLImageElement, width: number, height: number) {
  return anchors.flatMap((point, index) => {
    const cell = cellAt(point, width, height);
    const left = Math.floor(Math.min(...cell.map(p => p[0])));
    const top = Math.floor(Math.min(...cell.map(p => p[1])));
    const tile = document.createElement('canvas');
    tile.width = Math.ceil(Math.max(...cell.map(p => p[0]))) - left;
    tile.height = Math.ceil(Math.max(...cell.map(p => p[1]))) - top;
    const paint = tile.getContext('2d', { willReadFrequently: true });
    if (!paint) return [];
    paint.beginPath();
    cell.forEach(([x, y], i) => {
      if (i === 0) paint.moveTo(x - left, y - top);
      else paint.lineTo(x - left, y - top);
    });
    paint.closePath();
    paint.clip();
    paint.drawImage(source, -left, -top, width, height);
    const pixels = paint.getImageData(0, 0, tile.width, tile.height).data;
    let area = 0;
    for (let i = 3; i < pixels.length; i += 4) area += pixels[i] > 120 ? 1 : 0;
    if (area < width * height * .0012) return [];

    const edge = document.createElement('canvas');
    edge.width = tile.width;
    edge.height = tile.height;
    const shade = edge.getContext('2d');
    if (!shade) return [];
    shade.drawImage(tile, 0, 0);
    shade.globalCompositeOperation = 'source-in';
    shade.fillStyle = index % 3 === 0 ? '#76612e' : '#233a58';
    shade.fillRect(0, 0, edge.width, edge.height);

    const seed = Math.sin(index * 17 + 3);
    const angle = Math.atan2((point[1] - .55) * 1.18, point[0] - .52) + seed * .23;
    const reach = .48 + .23 * (1 + seed);
    return {
      tile, edge, x: left + tile.width / 2 - width / 2, y: top + tile.height / 2 - height / 2,
      dx: Math.cos(angle) * reach * width, dy: Math.sin(angle) * reach * width,
      turn: seed * 1.25, depth: (4 + Math.abs(seed) * 7) * width / 220,
      wait: index % 4 * 13,
    };
  });
}

export default function SealBurst({ source }: { source: HTMLImageElement | null }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current;
    const emblem = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !emblem || !ctx || !source?.complete || !source.naturalWidth) return;
    const width = emblem.clientWidth, height = emblem.clientHeight;
    if (!width || !height) return;
    const pieces = makePieces(source, width, height);
    const dpr = Math.min(window.devicePixelRatio || 1, matchMedia('(pointer: fine)').matches ? 1.5 : 1);
    canvas.width = Math.ceil(canvas.clientWidth * dpr);
    canvas.height = Math.ceil(canvas.clientHeight * dpr);
    const centerX = canvas.width / 2, centerY = canvas.height / 2;
    let frame = 0;
    const start = performance.now();

    function draw(now: number) {
      if (!ctx || !canvas) return;
      const elapsed = now - start - alignMs;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (elapsed >= 0) {
        for (const piece of pieces) {
          const t = Math.min(1, Math.max(0, (elapsed - piece.wait) / 600));
          const flight = 1 - (1 - t) ** 2.45;
          const scale = 1 + Math.sin(t * Math.PI) * .16 - t * .12;
          const yaw = 1 - Math.abs(piece.turn) * .39 * flight;
          const x = centerX + (piece.x + piece.dx * flight) * dpr;
          const y = centerY + (piece.y + piece.dy * flight + 20 * t * t) * dpr;
          ctx.setTransform(dpr, 0, 0, dpr, x, y);
          ctx.rotate(piece.turn * flight);
          ctx.scale(scale * yaw, scale);
          ctx.globalAlpha = 1 - Math.max(0, (t - .62) / .38) ** 1.3;
          const left = -piece.tile.width / 2, top = -piece.tile.height / 2;
          const depth = piece.depth * flight;
          ctx.drawImage(piece.edge, left + depth * .6, top + depth);
          ctx.drawImage(piece.edge, left + depth * .3, top + depth * .5);
          ctx.drawImage(piece.tile, left, top);
        }
      }
      if (elapsed < 640) frame = requestAnimationFrame(draw);
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [source]);

  return <canvas ref={ref} className="ah-seal-burst" aria-hidden="true" />;
}
