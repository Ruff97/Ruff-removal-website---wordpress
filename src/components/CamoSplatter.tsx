// Decorative paint-splatter / camo shapes in the truck-wrap colors
// (black, rust and dark brown on tan), pinned to the top-right and
// bottom-left corners so they show at any screen size. Purely visual.

type Blob = { x: number; y: number; r: number; fill: string };

const CORNER: Blob[] = [
  { x: 300, y: 0, r: 120, fill: "#141413" },
  { x: 180, y: 70, r: 70, fill: "#8c431c" },
  { x: 330, y: 160, r: 80, fill: "#5a3a22" },
  { x: 110, y: 10, r: 34, fill: "#141413" },
  { x: 230, y: 190, r: 26, fill: "#141413" },
  { x: 80, y: 110, r: 14, fill: "#8c431c" },
  { x: 140, y: 170, r: 9, fill: "#141413" },
  { x: 40, y: 50, r: 7, fill: "#141413" },
  { x: 260, y: 250, r: 8, fill: "#8c431c" },
];

// A lumpy "splat" outline, so blobs don't look like plain circles.
function splat({ x, y, r }: Blob, seed: number) {
  const points = 11;
  let d = "";
  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const wobble = 0.72 + 0.28 * Math.abs(Math.sin(seed * 7.3 + i * 2.1));
    d += `${i === 0 ? "M" : "L"}${(x + Math.cos(angle) * r * wobble).toFixed(1)} ${(y + Math.sin(angle) * r * wobble).toFixed(1)} `;
  }
  return `${d}Z`;
}

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 360 280" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      {CORNER.map((blob, index) => (
        <path key={index} d={splat(blob, index + 1)} fill={blob.fill} />
      ))}
    </svg>
  );
}

export function CamoSplatter({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <Corner className="right-0 top-0 w-48 sm:w-80 lg:w-[28rem]" />
      <Corner className="bottom-0 left-0 w-40 rotate-180 sm:w-64 lg:w-96" />
    </div>
  );
}
