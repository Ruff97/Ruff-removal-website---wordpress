// Decorative camo splatter copied from the truck door: diagonal bands of
// chunky, jagged blotches in rust and black that overlap each other, with
// small irregular flecks thrown around them. Seeded, so server and browser
// draw the same picture.

const BLACK = "#141413";
const RUST = "#8a4022";
const BROWN = "#5c2f17";

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Pt = [number, number];
const f = (n: number) => n.toFixed(1);

// Bands run down-left to up-right, like the door.
const ANGLE = (-52 * Math.PI) / 180;
const DIR: Pt = [Math.cos(ANGLE), Math.sin(ANGLE)];
const NORM: Pt = [-DIR[1], DIR[0]];

// A jagged blotch: irregular outline with notches, stretched along the band.
function blotch(cx: number, cy: number, r: number, stretch: number, rand: () => number) {
  const n = 9 + Math.floor(rand() * 6);
  let d = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand() * 0.3;
    const notch = rand() > 0.7 ? 0.45 : 1;
    const len = r * (0.6 + rand() * 0.55) * notch;
    const along = Math.cos(a) * len * stretch;
    const across = Math.sin(a) * len;
    const x = cx + along * DIR[0] + across * NORM[0];
    const y = cy + along * DIR[1] + across * NORM[1];
    d += `${i === 0 ? "M" : "L"}${f(x)} ${f(y)} `;
  }
  return `${d}Z`;
}

type Shape = { d: string; fill: string };

// Keep the lower-left of each corner clear: that is where the headline and
// badges sit on small screens. Pieces that would reach in there are dropped.
function clearOfText(cx: number, cy: number) {
  if (cx < 150) return false;
  if (cx < 235 && cy > 120) return false;
  if (cx < 290 && cy > 215) return false;
  return true;
}

// One camo band: a run of overlapping blotches along a diagonal line.
function band(x: number, y: number, length: number, width: number, seed: number): Shape[] {
  const rand = rng(seed);
  const shapes: Shape[] = [];
  const count = Math.round(length / (width * 0.55));
  for (let i = 0; i < count; i++) {
    const t = i / count - 0.5;
    const off = (rand() - 0.5) * width * 0.9;
    const cx = x + DIR[0] * t * length + NORM[0] * off;
    const cy = y + DIR[1] * t * length + NORM[1] * off;
    const pick = rand();
    const fill = pick < 0.5 ? RUST : pick < 0.82 ? BLACK : BROWN;
    if (!clearOfText(cx, cy)) continue;
    shapes.push({ d: blotch(cx, cy, width};
s{  return Array.from({ length: count }, () => {
    const cx = 60 + rand() * 320;
    const cy = rand() * 300;
    return }{  return Array.from({ length: count }, () => {
    const cx = 60 + rand() * 320;
    const cy = rand() * 300;
    if (!clearOfText(cx, cy)) return null;
    return };
s{fill: rand() > 0.3 ? BLACK : RUST };
  });}{fill: rand() > 0.3 ? BLACK : RUST };
  }).filter((s): s is Shape => s !== null); * (0.35 + rand() * 0.3), 1.6 + rand(), rand), fill });
  }
  return shapes;
}

// Small irregular flecks thrown around the bands.
function flecks(count: number, seed: number): Shape[] {
  const rand = rng(seed);
  return Array.from({ length: count }, () => {
    const cx = 60 + rand() * 320;
    const cy = rand() * 300;
    return { d: blotch(cx, cy, 1.5 + Math.pow(rand(), 2) * 7, 1 + rand() * 0.8, rand), fill: rand() > 0.3 ? BLACK : RUST };
  });
}

const BANDS = [
  { x: 330, y: 115, len: 330, w: 62, seed: 7 },
  { x: 270, y: 80, len: 240, w: 42, seed: 19 },
  { x: 365, y: 205, len: 220, w: 46, seed: 31 },
  { x: 230, y: 40, len: 150, w: 28, seed: 43 },
];

function Corner({ className }: { className: string }) {
  const shapes = [...BANDS.flatMap((b) => band(b.x, b.y, b.len, b.w, b.seed)), ...flecks(70, 77)];
  return (
    <svg viewBox="0 0 380 300" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {shapes.map((s, i) => (
        <path key={i} d={s.d} fill={s.fill} />
      ))}
    </svg>
  );
}

export function CamoSplatter({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Corner className="-right-16 -top-14 w-72 sm:-right-20 sm:-top-20 sm:w-[30rem] lg:-right-24 lg:-top-24 lg:w-[40rem]" />
      <Corner className="-bottom-14 -left-16 w-60 rotate-180 sm:-bottom-16 sm:-left-20 sm:w-96 lg:w-[30rem]" />
    </div>
  );
}
