import { useLayoutEffect, useRef } from 'react';

type Point = [number, number];

const sourceWidth = 583;
const sourceHeight = 474;
const alignMs = 155;
const flightMs = 675;

// Sites lie on the painted arms of aks1-logo.png. Each shard leaves in its
// own sector so the visual weight of the triangular mark spreads all around.
const fractures = [
  { site: [285, 108], angle: -96, reach: .96, roll: -.65 },
  { site: [358, 106], angle: -44, reach: 1, roll: .88 },
  { site: [315, 163], angle: -71, reach: .52, roll: -.41 },
  { site: [245, 198], angle: -124, reach: .93, roll: .54 },
  { site: [354, 232], angle: -17, reach: .92, roll: -.72 },
  { site: [203, 267], angle: -153, reach: .65, roll: -.48 },
  { site: [382, 279], angle: 11, reach: .61, roll: .66 },
  { site: [155, 322], angle: 179, reach: .98, roll: .83 },
  { site: [322, 323], angle: 66, reach: .86, roll: .54 },
  { site: [412, 352], angle: 38, reach: .98, roll: -.62 },
  { site: [133, 378], angle: 149, reach: .89, roll: -.92 },
  { site: [226, 363], angle: 121, reach: .95, roll: .48 },
  { site: [318, 373], angle: 94, reach: .47, roll: -.85 },
] as const;

function cutFace(index: number) {
  const [ax, ay] = fractures[index].site;
  // The transparent margin of the original image needs no texture.
  let polygon: Point[] = [[86, 58], [473, 58], [473, 392], [86, 392]];
  for (const piece of fractures) {
    if (piece === fractures[index]) continue;
    const [bx, by] = piece.site;
    const distance = ([x, y]: Point) => (x - (ax + bx) / 2) * (bx - ax) + (y - (ay + by) / 2) * (by - ay);
    const clipped: Point[] = [];
    polygon.forEach((a, i) => {
      const b = polygon[(i + 1) % polygon.length];
      const da = distance(a), db = distance(b);
      if (da <= 0) clipped.push(a);
      if ((da <= 0) !== (db <= 0)) {
        const t = da / (da - db);
        clipped.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
      }
    });
    polygon = clipped;
  }
  return polygon;
}

const faces = fractures.map((_, index) => cutFace(index));

function makeShard(source: HTMLImageElement, index: number, density: number) {
  const shape = faces[index];
  const { site, angle, reach, roll } = fractures[index];
  const left = Math.floor(Math.min(...shape.map(([x]) => x)) - 1);
  const top = Math.floor(Math.min(...shape.map(([, y]) => y)) - 1);
  const width = Math.ceil(Math.max(...shape.map(([x]) => x)) - left) + 1;
  const height = Math.ceil(Math.max(...shape.map(([, y]) => y)) - top) + 1;
  const face = document.createElement('canvas');
  face.width = Math.ceil(width * density);
  face.height = Math.ceil(height * density);
  const paint = face.getContext('2d');
  if (!paint) return null;
  paint.setTransform(density, 0, 0, density, -left * density, -top * density);
  paint.beginPath();
  shape.forEach(([x, y], vertex) => vertex === 0 ? paint.moveTo(x, y) : paint.lineTo(x, y));
  paint.closePath();
  paint.clip();
  paint.drawImage(source, 0, 0, sourceWidth, sourceHeight);

  // Bake the extrusion once. Animation draws one face and one edge per shard.
  const thickness = Math.ceil((12 + index % 4 * 1.5) * density);
  const edge = document.createElement('canvas');
  edge.width = face.width + thickness;
  edge.height = face.height + thickness;
  const shade = edge.getContext('2d');
  if (!shade) return null;
  for (let step = thickness; step > 0; step -= 1) {
    shade.drawImage(face, step * .55, step);
  }
  shade.globalCompositeOperation = 'source-in';
  const tone = shade.createLinearGradient(0, edge.height, edge.width, 0);
  tone.addColorStop(0, '#96732b');
  tone.addColorStop(.37, '#2b4263');
  tone.addColorStop(.78, '#233852');
  tone.addColorStop(1, '#ad8a3b');
  shade.fillStyle = tone;
  shade.fillRect(0, 0, edge.width, edge.height);
  const direction = angle * Math.PI / 180;
  return {
    face, edge, x: site[0], y: site[1], left: left - site[0], top: top - site[1],
    cos: Math.cos(direction), sin: Math.sin(direction), reach, roll,
    edgeWidth: edge.width / density, edgeHeight: edge.height / density,
    faceWidth: face.width / density, faceHeight: face.height / density,
  };
}

export default function SealBurst({ source }: { source: HTMLImageElement | null }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const canvas = ref.current;
    const emblem = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !emblem || !ctx || !source) return;
    const start = performance.now();
    let frame = 0;
    const prepare = () => {
      const width = emblem.clientWidth, height = emblem.clientHeight;
      if (!source.naturalWidth || !width || !height) return;
      const dpr = Math.min(devicePixelRatio || 1, matchMedia('(pointer: coarse)').matches ? 1.25 : 1.5);
      const sceneWidth = canvas.clientWidth, sceneHeight = canvas.clientHeight;
      canvas.width = Math.ceil(sceneWidth * dpr);
      canvas.height = Math.ceil(sceneHeight * dpr);
      const unit = width / sourceWidth;
      const density = Math.min(1, Math.max(.42, unit * dpr * 1.3));
      const shards = fractures.map((_, i) => makeShard(source, i, density));
      const reachX = Math.min(sceneWidth * .45, window.innerWidth * .455);
      const reachY = Math.min(sceneHeight * .45, window.innerHeight * .36);
      const draw = (now: number) => {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const elapsed = now - start - alignMs;
        if (elapsed >= flightMs) return;
        if (elapsed >= 0) {
          for (const [i, shard] of shards.entries()) {
            if (!shard) continue;
            const delay = i % 4 * 12;
            const t = Math.min(1, Math.max(0, (elapsed - delay) / (flightMs - delay)));
            const travel = 1 - (1 - t) ** 2.65;
            const arc = Math.sin(t * Math.PI);
            const fromX = (shard.x - sourceWidth / 2) * unit;
            const fromY = (shard.y / sourceHeight - .5) * height;
            const bend = arc * width * .044 * Math.sign(shard.roll);
            const x = sceneWidth / 2 + fromX + (shard.cos * reachX * shard.reach - fromX) * travel - shard.sin * bend;
            const y = sceneHeight / 2 + fromY + (shard.sin * reachY * shard.reach - fromY) * travel + shard.cos * bend;
            const size = unit * dpr * (1 + (.08 + .32 * shard.reach) * arc);
            ctx.setTransform(size, 0, 0, size, x * dpr, y * dpr);
            ctx.rotate(shard.roll * travel);
            ctx.transform(1 - Math.abs(shard.roll) * .25 * travel, arc * shard.roll * .08, 0, 1, 0, 0);
            const opacity = 1 - Math.max(0, (t - .66) / .34) ** 1.4;
            ctx.globalAlpha = opacity * Math.min(1, travel * 5);
            ctx.drawImage(shard.edge, shard.left, shard.top, shard.edgeWidth, shard.edgeHeight);
            ctx.globalAlpha = opacity;
            ctx.drawImage(shard.face, shard.left, shard.top, shard.faceWidth, shard.faceHeight);
          }
        }
        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };
    // Leave the first opening frame free for the CSS alignment transition.
    const begin = () => { frame = requestAnimationFrame(prepare); };
    if (source.complete) begin();
    else source.addEventListener('load', begin, { once: true });
    return () => {
      source.removeEventListener('load', begin);
      cancelAnimationFrame(frame);
    };
  }, [source]);

  return <canvas ref={ref} className="ah-seal-burst" aria-hidden="true" />;
}
