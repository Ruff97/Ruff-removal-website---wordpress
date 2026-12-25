// Decorative paint splatter in the truck-wrap colors (black, rust and dark
// brown on tan). Each splat is a smooth blob with spiky splash arms, a ring
// of flung droplets and a few drips, so it reads like thrown paint rather
// than flat shapes. Seeded, so server and browser draw the same picture.

const BLACK = "#141413";
const RUST = "#8c431c";
const BROWN = "#5a3a22";

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Pt = [number, number];

// Smooth closed path through points (midpoint quadratic curves: no corners).
function smooth(points: Pt[]) {
  const n = points.length;
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = mid(points[n - 1], points[0]);
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p = points[i];
    const m = mid(p, points[(i + 1) % n]);
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return `${d}Z`;
}

type Splat = { x: number; y: number; r: number; fill: string; seed: number; drips?: number };
type Shape = { kind: "path"; d: string } | { kind: "dot"; cx: number; cy: number; r: number };

function splatShapes({ x, y, r, seed, drips = 0 }: Splat): Shape[] {
  const rand = rng(seed);
  const shapes: Shape[] = [];

  // Body with splash arms: alternate short and long radii around the circle.
  const arms = 14 + Math.floor(rand() * 8);
  const pts: Pt[] = [];
  for (let i = 0; i < arms * 2; i++) {
    const a = (i / (arms * 2)) * Math.PI * 2 + rand() * 0.15;
    const spike = i % 2 === 1 && rand() > 0.35;
    const len = spike ? r * (1.15 + rand() * 0.75) : r * (0.7 + rand() * 0.25);
    pts.push([x + Math.cos(a) * len, y + Math.sin(a) * len]);
  }
  shapes.push({ kind: "path", d: smooth(pts) });

  // Flung droplets beyond the arms.
  const drops = 10 + Math.floor(rand() * 10);
  for (let i = 0; i < drops; i++) {
    const a = rand() * Math.PI * 2;
    const dist = r * (1.5 + rand() * 1.4);
    shapes.push({
      kind: "dot",
      cx: x + Math.cos(a) * dist,
      cy: y + Math.sin(a) * dist,
      r: Math.max(1.5, r * (0.03 + rand() * 0.1)),
    });
  }

  // Drips running down from the body, each ending in a round bead.
  for (let i = 0; i < drips; i++) {
    const dx = x + (rand() - 0.5) * r * 1.2;
    const w = r * (0.08 + rand() * 0.07);
    const len = r * (0.8 + rand() * 1.4);
    const top = y + r * 0.4;
    const f = (n: number) => n.toFixed(1);
    shapes.push({
      kind: "path",
      d: `M${f(dx - w)} ${f(top)} L${f(dx - w * 0.6)} ${f(top + len)} A${f(w * 0.6)} ${f(w * 0.6)} 0 0 0 ${f(dx + w * 0.6)} ${f(top + len)} L${f(dx + w)} ${f(top)}Z`,
    });
    shapes.push({ kind: "dot", cx: dx, cy: top + len + w * 0.3, r: w * 1.1 });
  }
  return shapes;
}

const CORNER: Splat[] = [
  { x: 310, y: 20, r: 85, fill: BLACK, seed: 3, drips: 2 },
  { x: 190, y: 80, r: 48, fill: RUST, seed: 11, drips: 1 },
  { x: 335, y: 175, r: 55, fill: BROWN, seed: 23, drips: 2 },
  { x: 95, y: 25, r: 26, fill: BLACK, seed: 41 },
  { x: 235, y: 205, r: 20, fill: BLACK, seed: 57, drips: 1 },
  { x: 120, y: 150, r: 14, fill: RUST, seed: 73 },
  { x: 40, y: 95, r: 9, fill: BROWN, seed: 89 },
];

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 380 300" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {CORNER.map((splat, gi) => (
        <g key={gi} fill={splat.fill}>
          {splatShapes(splat).map((s, si) =>
            s.kind === "path" ? (
              <path key={si} d={s.d} />
            ) : (
              <circle key={si} cx={s.cx.toFixed(1)} cy={s.cy.toFixed(1)} r={s.r.toFixed(1)} />
            ),
          )}
        </g>
      ))}
    </svg>
  );
}

export function CamoSplatter({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Corner className="-right-4 -top-4 w-56 sm:w-96 lg:w-[32rem]" />
      <Corner className="-bottom-6 -left-6 w-48 rotate-180 sm:w-72 lg:w-[26rem]" />
    </div>
  );
}
