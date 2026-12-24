// Decorative paint-splatter / camo shapes in the truck-wrap colors
// (black, rust and dark brown on tan). Purely visual.

const BLOBS: { x: number; y: number; r: number; fill: string }[] = [
  // top-right cluster
  { x: 1180, y: 40, r: 120, fill: "#141413" },
  { x: 1060, y: 110, r: 70, fill: "#8c431c" },
  { x: 1240, y: 190, r: 80, fill: "#5a3a22" },
  { x: 990, y: 30, r: 34, fill: "#141413" },
  { x: 1120, y: 230, r: 26, fill: "#141413" },
  { x: 950, y: 150, r: 14, fill: "#8c431c" },
  { x: 1010, y: 210, r: 9, fill: "#141413" },
  { x: 900, y: 80, r: 7, fill: "#141413" },
  // bottom-left cluster
  { x: 40, y: 620, r: 110, fill: "#141413" },
  { x: 170, y: 670, r: 70, fill: "#8c431c" },
  { x: 0, y: 500, r: 60, fill: "#5a3a22" },
  { x: 250, y: 600, r: 22, fill: "#141413" },
  { x: 120, y: 520, r: 14, fill: "#8c431c" },
  { x: 300, y: 660, r: 9, fill: "#141413" },
  { x: 210, y: 540, r: 6, fill: "#141413" },
];

// A lumpy "splat" outline around a centre point, so blobs don't look like plain circles.
function splat(x: number, y: number, r: number, seed: number) {
  const points = 11;
  let d = "";
  for (let i = 0; i <= points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const wobble = 0.72 + 0.28 * Math.abs(Math.sin(seed * 7.3 + i * 2.1));
    const px = x + Math.cos(angle) * r * wobble;
    const py = y + Math.sin(angle) * r * wobble;
    d += `${i === 0 ? "M" : "L"}${px.toFixed(1)} ${py.toFixed(1)} `;
  }
  return `${d}Z`;
}

export function CamoSplatter({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1280 700"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      {BLOBS.map((blob, index) => (
        <path
          key={index}
          d={splat(blob.x, blob.y, blob.r, index + 1)}
          fill={blob.fill}
          strokeLinejoin="round"
          style={{ filter: "url(#splat-soften)" }}
        />
      ))}
      <defs>
        <filter id="splat-soften">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
    </svg>
  );
}
