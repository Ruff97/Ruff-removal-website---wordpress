// Decorative paint splatter copied from the truck wrap: a rust-brown
// dry-brush mass in the corner with black strokes over it, beaded strings
// of dots flung out diagonally, and fine specks. Seeded, so server and
// browser draw the same picture.

const BLACK = "#141413";
const RUST = "#8a4022";
const ORANGE = "#c4652f";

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

// Camo patches: separate lumpy blobs in rust and brown, tucked in the corner.
function camoPatch(cx: number, cy: number, r: number, seed: number) {
  const rand = rng(seed);
  const pts: Pt[] = [];
  const n = 9;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const len = r * (0.55 + rand() * 0.6);
    // stretch along the stroke direction so patches lean like the stripes
    const sx = Math.cos(a) * len * 1.5;
    const sy = Math.sin(a) * len * 0.75;
    pts.push([cx + sx * DIR[0] - sy * DIR[1], cy + sx * DIR[1] + sy * DIR[0]]);
  }
  return smooth(pts);
}

const BROWN = "#5c2f17";
const CAMO = [
  { x: 350, y: 40, r: 38, fill: RUST, seed: 61 },
  { x: 300, y: 110, r: 30, fill: BROWN, seed: 62 },
  { x: 360, y: 150, r: 34, fill: RUST, seed: 63 },
  { x: 255, y: 50, r: 22, fill: BROWN, seed: 64 },
  { x: 320, y: 220, r: 26, fill: BROWN, seed: 65 },
  { x: 230, y: 160, r: 18, fill: RUST, seed: 66 },
];

const BLACK_BRUSH = [
  { x: 280, y: 60, len: 170, w: 12, seed: 41 },
  { x: 345, y: 250, len: 140, w: 14, seed: 43 },
  { x: 330, y: 200, len: 230, w: 26, seed: 4 },
  { x: 300, y: 110, len: 200, w: 18, seed: 8 },
  { x: 355, y: 60, len: 150, w: 14, seed: 15 },
  { x: 250, y: 230, len: 160, w: 12, seed: 19 },
];
const ORANGE_BRUSH = [
  { x: 320, y: 140, len: 180, w: 13, seed: 81 },
  { x: 260, y: 200, len: 150, w: 10, seed: 83 },
  { x: 365, y: 30, len: 120, w: 10, seed: 85 },
];
const RUST_BRUSH = [
  { x: 300, y: 180, len: 200, w: 18, seed: 45 },
  { x: 340, y: 100, len: 170, w: 14, seed: 47 },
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

// Phone-only pieces that stretch left into the empty space beside "WE HAUL".
const REACH_BRUSH = [
  { x: 70, y: 214, len: 130, w: 11, seed: 71, fill: BLACK },
  { x: 95, y: 236, len: 120, w: 9, seed: 73, fill: ORANGE },
  { x: 120, y: 205, len: 90, w: 8, seed: 75, fill: BLACK },
];
const REACH_BEADS = [{ x: 150, y: 196, len: 120, size: 7, seed: 77, fill: BLACK }];

function Corner({ className, reach = false, stretch = false }: { className: string; reach?: boolean; stretch?: boolean }) {
  const sp = rng(101);
  const specks = Array.from({ length: 110 }, () => ({
    cx: 20 + sp() * 300,
    cy: sp() * 300,
    r: 0.7 + Math.pow(sp(), 3) * 4.5,
    tone: sp(),
  }));
  return (
    <svg viewBox="0 0 380 300" preserveAspectRatio={stretch ? "none" : undefined} className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {reach && (
        <defs>
          <filter id="phone-splatter-soften" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <mask id="phone-splatter-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="300">
            <rect width="380" height="300" fill="black" />
            <g filter="url(#phone-splatter-soften)">
              <polygon
                fill="white"
                points="0,0 380,0 380,300 220.4,300 220.4,225 30.4,225 30.4,153 281.2,153 281.2,96 0,96"
              />
            </g>
          </mask>
        </defs>
      )}
      <g
        mask={reach ? "url(#phone-splatter-mask)" : undefined}
        className={reach ? "phone-splatter-mask" : undefined}
      >
      {CAMO.map((c) => (
        <path key={c.seed} d={camoPatch(c.x, c.y, c.r, c.seed)} fill={c.fill} />
      ))}
      {RUST_BRUSH.map((b) => (
        <path key={b.seed} d={brush(b.x, b.y, b.len, b.w, b.seed)} fill={RUST} />
      ))}
      {ORANGE_BRUSH.map((b) => (
        <path key={b.seed} d={brush(b.x, b.y, b.len, b.w, b.seed)} fill={ORANGE} />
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
        <circle key={i} cx={f(s.cx)} cy={f(s.cy)} r={f(s.r)} fill={s.tone > 0.85 ? ORANGE : s.tone > 0.7 ? RUST : BLACK} />
      ))}
      {reach && (
        <g className="sm:hidden">
          {REACH_BRUSH.map((b) => (
            <path key={b.seed} d={brush(b.x, b.y, b.len, b.w, b.seed)} fill={b.fill} />
          ))}
          {REACH_BEADS.map((b) => {
            const { dots, line } = beads(b.x, b.y, b.len, b.size, b.seed);
            return (
              <g key={b.seed} fill={b.fill} stroke={b.fill}>
                <path d={line} strokeWidth={1.2} fill="none" />
                {dots.map((d, i) => (
                  <circle key={i} cx={f(d.cx)} cy={f(d.cy)} r={f(d.r)} stroke="none" />
                ))}
              </g>
            );
          })}
        </g>
      )}
      </g>
    </svg>
  );
}

export function CamoSplatter({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Corner reach className="-right-16 -top-14 w-80 sm:-right-20 sm:-top-16 sm:w-80 lg:-right-20 lg:-top-20 lg:w-[28rem] xl:-right-24 xl:-top-24 xl:w-[44rem]" />
      <Corner className="-bottom-14 -left-16 w-60 rotate-180 sm:-bottom-20 sm:-left-28 sm:w-56 lg:-bottom-24 lg:-left-40 lg:w-52 xl:-bottom-16 xl:-left-20 xl:w-[30rem] xl:[clip-path:polygon(0_0,100%_0,100%_100%,69%_100%,69%_39%,0_39%)]" />
      {/* Wide screens: fill the whole left margin right up to where the text starts. */}
      <div
        className="absolute inset-y-0 left-0 hidden overflow-hidden xl:block"
        style={{
          width: "calc((100% - 72rem) / 2 + 0.5rem)",
          maskImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='M0 0H74L88 4L70 9L92 14L76 19L96 25L72 31L90 36L68 42L94 48L74 54L98 60L78 66L92 71L70 77L96 83L76 89L90 94L72 100H0Z' fill='black'/></svg>")`,
          WebkitMaskImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'><path d='M0 0H74L88 4L70 9L92 14L76 19L96 25L72 31L90 36L68 42L94 48L74 54L98 60L78 66L92 71L70 77L96 83L76 89L90 94L72 100H0Z' fill='black'/></svg>")`,
          maskSize: "100% 100%",
          WebkitMaskSize: "100% 100%",
        }}
      >
        <Corner className="-bottom-24 -left-24 w-[38rem] rotate-180" />
      </div>
    </div>
  );
}

/**
 * Splatter for the plain page sections. It only fills the empty margin beside the
 * 80rem content column, stretched long and thin, so it never sits on text or photos.
 * Narrow screens have no margin, so it is hidden there.
 */
export function PageSplatter({ side = "right" }: { side?: "left" | "right" }) {
  const edge = side === "right" ? "right-0" : "left-0";
  const fade =
    side === "right"
      ? "linear-gradient(to left, black 55%, transparent), linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)"
      : "linear-gradient(to right, black 55%, transparent), linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)";
  return (
    <div
      className={`pointer-events-none absolute inset-y-0 ${edge} -z-0 hidden overflow-hidden opacity-80 xl:block`}
      style={{
        width: "calc((100% - 80rem) / 2)",
        maskImage: fade,
        WebkitMaskImage: fade,
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
      aria-hidden="true"
    >
      <Corner stretch className={`inset-0 h-full w-full ${side === "left" ? "rotate-180" : ""}`} />
    </div>
  );
}
