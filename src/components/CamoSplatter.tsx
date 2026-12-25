// Decorative paint splatter copied from the truck wrap: diagonal brush
// streaks in rust and dark brown, with trails of black spatter dots running
// along the same angle. Seeded, so server and browser draw the same picture.

const BLACK = "#141413";
const RUST = "#9a4a1f";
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

function smooth(points: Pt[]) {
  const n = points.length;
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(points[n - 1], points[0]);
  let d = `M${f(start[0])} ${f(start[1])}`;
  for (let i = 0; i < n; i++) {
    const m = mid(points[i], points[(i + 1) % n]);
    d += ` Q${f(points[i][0])} ${f(points[i][1])} ${f(m[0])} ${f(m[1])}`;
  }
  return `${d}Z`;
}

// Direction of every stroke: down-left to up-right, like the wrap.
const ANGLE = (-58 * Math.PI) / 180;
const DIR: Pt = [Math.cos(ANGLE), Math.sin(ANGLE)];
const NORM: Pt = [-DIR[1], DIR[0]];

// A dry-brush streak: long, tapered at both ends, ragged along its edges.
function streak(cx: number, cy: number, length: number, width: number, seed: number) {
  const rand = rng(seed);
  const steps = 18;
  const top: Pt[] = [];
  const bottom: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps - 0.5;
    const taper = Math.pow(Math.sin(Math.PI * (t + 0.5)), 0.6);
    const along: Pt = [cx + DIR[0] * t * length, cy + DIR[1] * t * length];
    const w1 = (width / 2) * taper * (0.6 + rand() * 0.6);
    const w2 = (width / 2) * taper * (0.6 + rand() * 0.6);
    top.push([along[0] + NORM[0] * w1, along[1] + NORM[1] * w1]);
    bottom.unshift([along[0] - NORM[0] * w2, along[1] - NORM[1] * w2]);
  }
  return smooth([...top, ...bottom]);
}

type Dot = { cx: number; cy: number; r: number };

// A trail of black dots along the stroke angle, big at one end, fading to specks.
function dotTrail(cx: number, cy: number, length: number, size: number, seed: number): Dot[] {
  const rand = rng(seed);
  const dots: Dot[] = [];
  const count = 9 + Math.floor(rand() * 7);
  for (let i = 0; i < count; i++) {
    const t = i / count - 0.5;
    const off = (rand() - 0.5) * size * 3;
    const r = Math.max(1.2, size * (1 - (i / count) * 0.8) * (0.5 + rand() * 0.7));
    dots.push({
      cx: cx + DIR[0] * t * length + NORM[0] * off,
      cy: cy + DIR[1] * t * length + NORM[1] * off,
      r,
    });
  }
  return dots;
}

const STREAKS = [
  { x: 300, y: 120, len: 330, w: 46, fill: RUST, seed: 5 },
  { x: 345, y: 170, len: 260, w: 34, fill: BROWN, seed: 9 },
  { x: 250, y: 95, len: 210, w: 22, fill: BROWN, seed: 14 },
  { x: 215, y: 190, len: 150, w: 16, fill: RUST, seed: 21 },
  { x: 365, y: 60, len: 160, w: 20, fill: RUST, seed: 30 },
];

const TRAILS = [
  { x: 270, y: 110, len: 300, size: 9, seed: 2 },
  { x: 320, y: 150, len: 260, size: 7, seed: 7 },
  { x: 215, y: 125, len: 220, size: 6, seed: 12 },
  { x: 355, y: 95, len: 200, size: 8, seed: 18 },
  { x: 180, y: 200, len: 150, size: 4, seed: 25 },
];

function Corner({ className }: { className: string }) {
  const specks = rng(99);
  return (
    <svg viewBox="0 0 380 300" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {STREAKS.map((s) => (
        <path key={s.seed} d={streak(s.x, s.y, s.len, s.w, s.seed)} fill={s.fill} />
      ))}
      <g fill={BLACK}>
        {TRAILS.flatMap((t) => dotTrail(t.x, t.y, t.len, t.size, t.seed)).map((d, i) => (
          <circle key={i} cx={f(d.cx)} cy={f(d.cy)} r={f(d.r)} />
        ))}
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={`s${i}`} cx={f(150 + specks() * 230)} cy={f(specks() * 300)} r={f(0.8 + specks() * 1.8)} />
        ))}
      </g>
    </svg>
  );
}

export function CamoSplatter({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Corner className="-right-6 -top-6 w-60 sm:w-[26rem] lg:w-[34rem]" />
      <Corner className="-bottom-8 -left-8 w-52 rotate-180 sm:w-80 lg:w-[28rem]" />
    </div>
  );
}
