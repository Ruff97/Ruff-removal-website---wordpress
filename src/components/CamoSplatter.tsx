// Decorative paint splatter copied from the truck wrap: a rust-brown
// dry-brush mass in the corner with black strokes over it, beaded strings
// of dots flung out diagonally, and fine specks. Seeded, so server and
// browser draw the same picture.

const BLACK = "#141413";
const RUST = "#8a4022";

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

// Stroke direction: down-left to up-right, like the wrap.
const ANGLE = (-35 * Math.PI) / 180;
const DIR: Pt = [Math.cos(ANGLE), Math.sin(ANGLE)];
const NORM: Pt = [-DIR[1], DIR[0]];

// Dry-brush stroke: long, tapered, ragged edges with flicked "hairs".
function brush(cx: number, cy: number, length: number, width: number, seed: number) {
  const rand = rng(seed);
  const steps = 26;
  const top: Pt[] = [];
  const bottom: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps - 0.5;
    const taper = Math.pow(Math.sin(Math.PI * (t + 0.5)), 0.45);
    const a: Pt = [cx + DIR[0] * t * length, cy + DIR[1] * t * length];
    const hair = rand() > 0.8 ? 1.6 : 1;
    const w1 = (width / 2) * taper * (0.45 + rand() * 0.75) * hair;
    const w2 = (width / 2) * taper * (0.45 + rand() * 0.75);
    top.push([a[0] + NORM[0] * w1, a[1] + NORM[1] * w1]);
    bottom.unshift([a[0] - NORM[0] * w2, a[1] - NORM[1] * w2]);
  }
  return smooth([...top, ...bottom]);
}

type Dot = { cx: number; cy: number; r: number };

// Beads on a string: dots joined by a thin line, big near the mass, small far out.
function beads(x: number, y: number, length: number, size: number, seed: number) {
  const rand = rng(seed);
  const count = 4 + Math.floor(rand() * 4);
  const dots: Dot[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    dots.push({
      cx: x - DIR[0] * t * length + (rand() - 0.5) * 4,
      cy: y - DIR[1] * t * length + (rand() - 0.5) * 4,
      r: Math.max(1.2, size * (1 - t * 0.75) * (0.55 + rand() * 0.6)),
    });
  }
  const line = `M${f(dots[0].cx)} ${f(dots[0].cy)} L${f(dots[count - 1].cx)} ${f(dots[count - 1].cy)}`;
  return { dots, line };
}

// Rust corner mass with a ragged diagonal edge (lives in the top-right corner).
function mass(seed: number) {
  const rand = rng(seed);
  const pts: Pt[] = [[380, 0], [380, 300], [330, 300]];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const x = 330 - t * 190 + (rand() - 0.5) * 30;
    const y = 300 - t * 300 + (rand() - 0.5) * 18;
    pts.push([x, y]);
    if (rand() > 0.6) pts.push([x - 25 - rand() * 35, y - 4 + rand() * 8]);
  }
  pts.push([150, 0]);
  return smooth(pts);
}

const BLACK_BRUSH = [
  { x: 330, y: 200, len: 230, w: 26, seed: 4 },
  { x: 300, y: 110, len: 200, w: 18, seed: 8 },
  { x: 355, y: 60, len: 150, w: 14, seed: 15 },
  { x: 250, y: 230, len: 160, w: 12, seed: 19 },
];
const RUST_BRUSH = [
  { x: 200, y: 160, len: 170, w: 16, seed: 27 },
  { x: 175, y: 70, len: 120, w: 10, seed: 33 },
];
const BEADS = [
  { x: 210, y: 150, len: 150, size: 11, seed: 2, fill: BLACK },
  { x: 190, y: 95, len: 130, size: 9, seed: 6, fill: BLACK },
  { x: 225, y: 215, len: 170, size: 10, seed: 10, fill: BLACK },
  { x: 175, y: 45, len: 110, size: 8, seed: 13, fill: RUST },
  { x: 200, y: 265, len: 150, size: 8, seed: 17, fill: BLACK },
  { x: 160, y: 125, len: 120, size: 7, seed: 22, fill: RUST },
  { x: 245, y: 30, len: 90, size: 7, seed: 29, fill: BLACK },
];

function Corner({ className }: { className: string }) {
  const sp = rng(101);
  const specks = Array.from({ length: 110 }, () => ({
    cx: 20 + sp() * 300,
    cy: sp() * 300,
    r: 0.7 + Math.pow(sp(), 3) * 4.5,
    rust: sp() > 0.75,
  }));
  return (
    <svg viewBox="0 0 380 300" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <path d={mass(55)} fill={RUST} />
      {RUST_BRUSH.map((b) => (
        <path key={b.seed} d={brush(b.x, b.y, b.len, b.w, b.seed)} fill={RUST} />
      ))}
      {BLACK_BRUSH.map((b) => (
        <path key={b.seed} d={brush(b.x, b.y, b.len, b.w, b.seed)} fill={BLACK} />
      ))}
      {BEADS.map((b) => {
        const { dots, line } = beads(b.x, b.y, b.len, b.size, b.seed);
        return (
          <g key={b.seed} fill={b.fill} stroke={b.fill}>
            <path d={line} strokeWidth={1.4} fill="none" />
            {dots.map((d, i) => (
              <circle key={i} cx={f(d.cx)} cy={f(d.cy)} r={f(d.r)} stroke="none" />
            ))}
          </g>
        );
      })}
      {specks.map((s, i) => (
        <circle key={i} cx={f(s.cx)} cy={f(s.cy)} r={f(s.r)} fill={s.rust ? RUST : BLACK} />
      ))}
    </svg>
  );
}

export function CamoSplatter({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Corner className="right-0 top-0 w-64 sm:w-[28rem] lg:w-[36rem]" />
      <Corner className="bottom-0 left-0 w-52 rotate-180 sm:w-80 lg:w-[28rem]" />
    </div>
  );
}
