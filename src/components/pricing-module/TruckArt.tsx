import {
  BED,
  BED_FLOOR_Y,
  BED_FRONT_X,
  CAB,
  DUMP_PIVOT,
  FRONT_WHEEL,
  GROUND_Y,
  REAR_WHEEL,
  TAILGATE_HINGE,
  TRUCK_COLORS as C,
  WHEEL_R,
  WRAP_SRC,
} from "./geometry";
import { CabLayer } from "./CabArt";

/**
 * The flat side view of the truck, in scene units. The cab is on the right.
 * Every export returns a <g> so the scene can stack and move the layers.
 * Flat fills only. Ids used in <defs> all start with "pm-truck-".
 */

/* Colours that TRUCK_COLORS does not carry. */
const INK = "#1b1b1b";
const FRAME_LIGHT = "#3b3f44";
const FRAME_MID = "#2c2f33";
const SILVER = "#cdd3da";
const SILVER_LIGHT = "#f0f2f5";
const SILVER_SHADE = "#8c95a0";
/* The ground: a darker tan than the sky's sand, so the horizon shows. */
const GROUND = "#bfab72";
const GROUND_EDGE = "#a08c57";
/* Inside of the bed: a warm grey, so coloured pieces stand out on it. Only seen once the sign turns see-through. */
const WALL = "#d3cec4";
const WALL_LIGHT = "#fffaf0";
const WALL_SHADE = "#b8b2a6";
const WALL_DARK = "#6f695e";

const r2 = (n: number) => Math.round(n * 100) / 100;

/* The chassis frame sits right under the bed. */
const FRAME_TOP = DUMP_PIVOT.y;
const FRAME_BOTTOM = FRAME_TOP + 53;
const FRAME_REAR = BED.x + 6;
const FRAME_FRONT = CAB.x + CAB.w - 70;

/* Near-side frame of the bed. */
const RAIL = 12;
const SILL = 16;
const POST = 12;
const REAR_POST = 9;
// Set from the photo, so the post, the tarp roll and the arm do not jump when the drawing takes over.
const TOWER_TOP = BED.y - 100;

/* The hoist: one end on the chassis, the other under the bed. */
const HOIST_BASE = { x: DUMP_PIVOT.x + 372, y: DUMP_PIVOT.y + 38 };
const HOIST_TOP = { x: DUMP_PIVOT.x + 532, y: DUMP_PIVOT.y + 5 };
const HOIST_BARREL = 146;

/* Cab outline. */

export function GroundLayer() {
  return (
    <g>
      <rect x={-4000} y={GROUND_Y} width={10000} height={700} fill={GROUND} />
      <rect x={-4000} y={GROUND_Y} width={10000} height={3} fill={GROUND_EDGE} />
    </g>
  );
}

export function TruckShadow() {
  const cx = (BED.x + CAB.x + CAB.w) / 2;
  const half = (CAB.x + CAB.w - BED.x) / 2;
  return (
    <g>
      <ellipse cx={cx} cy={GROUND_Y + 18} rx={half + 60} ry={18} fill={INK} opacity={0.07} />
      <ellipse cx={cx} cy={GROUND_Y + 15} rx={half + 10} ry={14} fill={INK} opacity={0.09} />
      <ellipse cx={cx} cy={GROUND_Y + 11} rx={half - 60} ry={9} fill={INK} opacity={0.1} />
      <ellipse cx={REAR_WHEEL.x} cy={GROUND_Y + 7} rx={WHEEL_R + 26} ry={7} fill={INK} opacity={0.16} />
      <ellipse cx={FRONT_WHEEL.x} cy={GROUND_Y + 7} rx={WHEEL_R + 26} ry={7} fill={INK} opacity={0.16} />
    </g>
  );
}

const SPOKES = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
  const a = (i * Math.PI) / 4 + Math.PI / 8;
  return { cos: Math.cos(a), sin: Math.sin(a), deg: r2((a * 180) / Math.PI) };
});

function Wheel({ cx, cy, rear = false }: { cx: number; cy: number; rear?: boolean }) {
  const R = WHEEL_R;
  // The scene turns this group about the hub while the truck rolls.
  return (
    <g data-pm-wheel={`${cx} ${cy}`}>
      <circle cx={cx} cy={cy} r={R} fill={C.black} />
      <circle cx={cx} cy={cy} r={R - 7} fill="none" stroke={FRAME_MID} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={R * 0.74} fill="none" stroke={FRAME_MID} strokeWidth={2.5} />
      <circle cx={cx} cy={cy} r={R * 0.61} fill={SILVER} stroke={INK} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={R * 0.52} fill={SILVER_LIGHT} />
      <circle cx={cx} cy={cy} r={R * 0.52} fill="none" stroke={SILVER_SHADE} strokeWidth={2} />
      {SPOKES.map((s) => (
        <ellipse
          key={s.deg}
          cx={r2(cx + s.cos * R * 0.385)}
          cy={r2(cy + s.sin * R * 0.385)}
          rx={R * 0.055}
          ry={R * 0.085}
          transform={`rotate(${r2(s.deg + 90)} ${r2(cx + s.cos * R * 0.385)} ${r2(cy + s.sin * R * 0.385)})`}
          fill={rear ? FRAME_LIGHT : SILVER_SHADE}
        />
      ))}
      <circle
        cx={cx}
        cy={cy}
        r={R * 0.25}
        fill={rear ? FRAME_LIGHT : SILVER}
        stroke={rear ? INK : SILVER_SHADE}
        strokeWidth={2.5}
      />
      {SPOKES.map((s) => (
        <circle
          key={s.deg}
          cx={r2(cx + s.cos * R * 0.17)}
          cy={r2(cy + s.sin * R * 0.17)}
          r={R * 0.03}
          fill={rear ? SILVER : SILVER_SHADE}
        />
      ))}
      <circle cx={cx} cy={cy} r={R * 0.085} fill={rear ? C.black : SILVER_LIGHT} stroke={rear ? "none" : SILVER_SHADE} strokeWidth={2} />
    </g>
  );
}

export function ChassisLayer() {
  const wellR = WHEEL_R + 24;
  const wellY = FRAME_BOTTOM + 1;
  const wellDx = r2(Math.sqrt(wellR ** 2 - (FRONT_WHEEL.y - wellY) ** 2));
  const tankX = REAR_WHEEL.x + WHEEL_R + 44;
  const boxX = tankX + 214;
  // Starts where the bed's front wall ends, so no sky shows between them.
  const cabX0 = BED_FRONT_X + 18;
  const cabX1 = CAB.x - 19;
  const cabY0 = BED.y + 100;
  const cabY1 = FRAME_TOP + 22;
  const cabH = cabY1 - cabY0;
  const hoseX = CAB.x - 8;
  const flapX = REAR_WHEEL.x - WHEEL_R - 28;
  return (
    <g>
      {/* rear underride guard and tail light */}
      <path
        d={`M${FRAME_REAR + 4} ${FRAME_BOTTOM - 2} L${FRAME_REAR + 40} ${FRAME_BOTTOM - 2} L${FRAME_REAR + 30} ${FRAME_BOTTOM + 44} L${FRAME_REAR + 8} ${FRAME_BOTTOM + 44} Z`}
        fill={C.frame}
      />
      <rect x={FRAME_REAR - 8} y={FRAME_BOTTOM + 36} width={50} height={18} rx={4} fill={C.black} />

      {/* frame rail */}
      <rect x={FRAME_REAR} y={FRAME_TOP} width={FRAME_FRONT - FRAME_REAR} height={FRAME_BOTTOM - FRAME_TOP} fill={C.frame} />
      <rect x={FRAME_REAR} y={FRAME_TOP} width={FRAME_FRONT - FRAME_REAR} height={6} fill={FRAME_LIGHT} />
      <rect x={FRAME_REAR} y={FRAME_BOTTOM - 6} width={FRAME_FRONT - FRAME_REAR} height={6} fill={C.black} />
      {[0.2, 0.42, 0.56, 0.7].map((t) => (
        <rect
          key={t}
          x={r2(FRAME_REAR + (BED_FRONT_X - FRAME_REAR) * t)}
          y={FRAME_TOP + 6}
          width={5}
          height={FRAME_BOTTOM - FRAME_TOP - 12}
          fill={FRAME_MID}
        />
      ))}
      <rect x={FRAME_REAR} y={FRAME_TOP + 14} width={9} height={26} rx={2} fill={C.rust} />
      {/* the bed's pivot bracket */}
      <path
        d={`M${DUMP_PIVOT.x - 26} ${FRAME_TOP + 30} L${DUMP_PIVOT.x - 16} ${FRAME_TOP - 2} L${DUMP_PIVOT.x + 16} ${FRAME_TOP - 2} L${DUMP_PIVOT.x + 26} ${FRAME_TOP + 30} Z`}
        fill={FRAME_LIGHT}
      />
      {/* hoist cradle */}
      <path
        d={`M${HOIST_BASE.x - 30} ${FRAME_BOTTOM} L${HOIST_BASE.x - 18} ${HOIST_BASE.y - 16} L${HOIST_BASE.x + 18} ${HOIST_BASE.y - 16} L${HOIST_BASE.x + 30} ${FRAME_BOTTOM} Z`}
        fill={FRAME_LIGHT}
      />

      {/* dark space behind the front wheel, seen through the wheel arch */}
      <path
        d={`M${FRONT_WHEEL.x - wellDx} ${wellY} A${wellR} ${wellR} 0 0 1 ${FRONT_WHEEL.x + wellDx} ${wellY} Z`}
        fill={C.black}
      />

      {/* rear mudflap */}
      <rect x={flapX - 6} y={FRAME_BOTTOM - 8} width={26} height={10} rx={2} fill={C.frame} />
      <rect x={flapX} y={FRAME_BOTTOM - 2} width={12} height={GROUND_Y - 50 - FRAME_BOTTOM} rx={2} fill={C.black} />
      <rect x={flapX + 2} y={GROUND_Y - 76} width={8} height={5} fill={FRAME_LIGHT} />

      {/* fuel tank */}
      <rect x={tankX + 22} y={FRAME_BOTTOM - 2} width={10} height={14} fill={C.black} />
      <rect x={tankX + 136} y={FRAME_BOTTOM - 2} width={10} height={14} fill={C.black} />
      <rect x={tankX} y={FRAME_BOTTOM + 8} width={168} height={62} rx={16} fill={FRAME_MID} stroke={C.black} strokeWidth={3} />
      <rect x={tankX + 20} y={FRAME_BOTTOM + 8} width={12} height={62} fill={C.black} />
      <rect x={tankX + 136} y={FRAME_BOTTOM + 8} width={12} height={62} fill={C.black} />
      <rect x={tankX + 52} y={FRAME_BOTTOM + 22} width={64} height={5} rx={2.5} fill={FRAME_LIGHT} />
      <circle cx={tankX + 84} cy={FRAME_BOTTOM + 46} r={9} fill={C.black} stroke={FRAME_LIGHT} strokeWidth={2.5} />

      {/* battery box and step */}
      <rect x={boxX} y={FRAME_BOTTOM} width={118} height={56} rx={5} fill={C.black} />
      <rect x={boxX + 8} y={FRAME_BOTTOM + 8} width={102} height={40} rx={3} fill="none" stroke={FRAME_LIGHT} strokeWidth={2.5} />
      <rect x={boxX + 50} y={FRAME_BOTTOM + 24} width={18} height={8} rx={2} fill={SILVER_SHADE} />
      <rect x={boxX - 6} y={FRAME_BOTTOM + 56} width={130} height={8} rx={3} fill={FRAME_LIGHT} />

      {/* headache rack and tool cabinet behind the cab */}
      <path
        d={`M${cabX0 + 5} ${cabY0 + 4} V${BED.y + 22} H${cabX1 - 5} V${cabY0 + 4} M${cabX0 + 5} ${BED.y + 60} H${cabX1 - 5}`}
        fill="none"
        stroke={C.black}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <rect x={cabX0} y={cabY0} width={cabX1 - cabX0} height={cabH} rx={4} fill={C.black} />
      <rect
        x={cabX0 + 7}
        y={cabY0 + 8}
        width={cabX1 - cabX0 - 14}
        height={cabH - 44}
        rx={2}
        fill={C.frame}
        stroke={FRAME_LIGHT}
        strokeWidth={2.5}
      />
      {[0.16, 0.7].map((t) => (
        <g key={t}>
          <rect x={cabX0 + 13} y={r2(cabY0 + cabH * t)} width={15} height={22} rx={3} fill={SILVER} stroke={INK} strokeWidth={2} />
          <rect x={cabX0 + 18} y={r2(cabY0 + cabH * t + 7)} width={5} height={8} rx={1.5} fill={SILVER_SHADE} />
        </g>
      ))}

      {/* intake hose between cabinet and cab */}
      <line x1={hoseX} y1={BED.y + 118} x2={hoseX} y2={FRAME_BOTTOM} stroke={C.black} strokeWidth={12} strokeLinecap="round" />
      <line
        x1={hoseX}
        y1={BED.y + 124}
        x2={hoseX}
        y2={FRAME_BOTTOM - 6}
        stroke={FRAME_LIGHT}
        strokeWidth={12}
        strokeDasharray="2.5 6"
      />

      <Wheel cx={REAR_WHEEL.x} cy={REAR_WHEEL.y} rear />
      <Wheel cx={FRONT_WHEEL.x} cy={FRONT_WHEEL.y} />
    </g>
  );
}


// The cab is drawn in CabArt.tsx, traced from the photo so the two coincide when one melts into the other.
export { CabLayer };

/** Where the bed end of the hoist is when the bed is tipped by `tilt` degrees. */
function hoistTop(tilt: number) {
  const a = (tilt * Math.PI) / 180;
  const dx = HOIST_TOP.x - DUMP_PIVOT.x;
  const dy = HOIST_TOP.y - DUMP_PIVOT.y;
  return {
    x: DUMP_PIVOT.x + dx * Math.cos(a) + dy * Math.sin(a),
    y: DUMP_PIVOT.y - dx * Math.sin(a) + dy * Math.cos(a),
  };
}

const HOIST_CLOSED = Math.hypot(HOIST_TOP.x - HOIST_BASE.x, HOIST_TOP.y - HOIST_BASE.y);

export function HoistLayer({ tilt }: { tilt: number }) {
  const top = hoistTop(tilt);
  const len = Math.max(1, Math.hypot(top.x - HOIST_BASE.x, top.y - HOIST_BASE.y));
  const ux = (top.x - HOIST_BASE.x) / len;
  const uy = (top.y - HOIST_BASE.y) / len;
  const at = (d: number) => ({ x: r2(HOIST_BASE.x + ux * d), y: r2(HOIST_BASE.y + uy * d) });
  const barrel = at(Math.min(HOIST_BARREL, len - 10));
  const sleeve = at(Math.min(len - 10, HOIST_BARREL + Math.max(0, len - HOIST_CLOSED) * 0.65));
  const end = at(len);
  const R = WHEEL_R;
  return (
    <g>
      <defs>
        {/* keeps the hoist behind the rear wheel whatever the layer order */}
        <clipPath id="pm-truck-hoist-clip">
          <path
            clipRule="evenodd"
            d={`M-4000 -4000 H6000 V4000 H-4000 Z M${REAR_WHEEL.x - R} ${REAR_WHEEL.y} a${R} ${R} 0 1 0 ${R * 2} 0 a${R} ${R} 0 1 0 ${-R * 2} 0 Z`}
          />
        </clipPath>
      </defs>
      <g clipPath="url(#pm-truck-hoist-clip)" strokeLinecap="butt">
        <line x1={HOIST_BASE.x} y1={HOIST_BASE.y} x2={end.x} y2={end.y} stroke={INK} strokeWidth={21} />
        <line x1={HOIST_BASE.x} y1={HOIST_BASE.y} x2={end.x} y2={end.y} stroke={SILVER} strokeWidth={16} />
        <line x1={HOIST_BASE.x} y1={HOIST_BASE.y} x2={sleeve.x} y2={sleeve.y} stroke={INK} strokeWidth={29} />
        <line x1={HOIST_BASE.x} y1={HOIST_BASE.y} x2={sleeve.x} y2={sleeve.y} stroke={SILVER_SHADE} strokeWidth={24} />
        <line x1={HOIST_BASE.x} y1={HOIST_BASE.y} x2={barrel.x} y2={barrel.y} stroke={C.black} strokeWidth={36} />
        <line x1={HOIST_BASE.x} y1={HOIST_BASE.y} x2={barrel.x} y2={barrel.y} stroke={FRAME_MID} strokeWidth={30} />
        <circle cx={HOIST_BASE.x} cy={HOIST_BASE.y} r={15} fill={C.black} />
        <circle cx={HOIST_BASE.x} cy={HOIST_BASE.y} r={6} fill={SILVER_SHADE} />
        <circle cx={end.x} cy={end.y} r={11} fill={C.black} />
        <circle cx={end.x} cy={end.y} r={4.5} fill={SILVER_SHADE} />
      </g>
    </g>
  );
}

/* Level marks. `y` is the dashed line; the Full line sits just under the top rail. */
const LEVELS = [
  { part: 0.25, label: "1/4" },
  { part: 0.5, label: "1/2" },
  { part: 0.75, label: "3/4" },
  { part: 1, label: "Full" },
].map((level) => ({ ...level, y: BED_FLOOR_Y - BED.h * level.part + (level.part === 1 ? 8 : 0) }));

const RIBS = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => BED.x + (BED.w * i) / 10);

export function BedBackLayer() {
  return (
    <g>
      {/* far wall */}
      <rect x={BED.x} y={BED.y} width={BED.w} height={BED.h} fill={WALL} />
      <rect x={BED.x} y={BED_FLOOR_Y - 78} width={BED.w} height={78} fill={WALL_SHADE} opacity={0.55} />
      <rect x={BED.x} y={BED_FLOOR_Y - 26} width={BED.w} height={26} fill={WALL_SHADE} />
      {RIBS.map((x) => (
        <g key={x}>
          <rect x={x - 4} y={BED.y} width={8} height={BED.h} fill={WALL_SHADE} />
          <rect x={x + 4} y={BED.y} width={2.5} height={BED.h} fill={WALL_LIGHT} opacity={0.35} />
        </g>
      ))}
      <rect x={BED.x} y={BED.y} width={20} height={BED.h} fill={WALL_SHADE} />
      <rect x={BED_FRONT_X - 26} y={BED.y} width={26} height={BED.h} fill={WALL_SHADE} />
      <rect x={BED.x} y={BED.y - 8} width={BED.w} height={10} fill={WALL_DARK} />

      {/* level marks are hidden; the wrap panel shows instead */}
      {LEVELS.slice(0, 0).map(({ label, y }) => (
        <line
          key={label}
          x1={BED.x + 26}
          y1={y}
          x2={BED_FRONT_X - 104}
          y2={y}
          stroke={WALL_DARK}
          strokeWidth={2.5}
          strokeDasharray="14 10"
          opacity={0.75}
        />
      ))}

      {/* front wall */}
      <rect x={BED_FRONT_X} y={BED.y - 16} width={18} height={DUMP_PIVOT.y - BED.y + 16} fill={C.frame} />
      <rect x={BED_FRONT_X} y={BED.y - 10} width={4} height={BED.h + 10} fill={FRAME_LIGHT} />

      {/* floor */}
      <rect x={BED.x - 4} y={BED_FLOOR_Y} width={BED.w + 22} height={DUMP_PIVOT.y - BED_FLOOR_Y} fill={C.frame} />
      <rect x={BED.x} y={BED_FLOOR_Y} width={BED.w} height={5} fill={FRAME_LIGHT} />
      {/* hoist lug under the floor */}
      <path
        d={`M${HOIST_TOP.x - 26} ${DUMP_PIVOT.y - 2} H${HOIST_TOP.x + 26} L${HOIST_TOP.x + 14} ${HOIST_TOP.y + 12} H${HOIST_TOP.x - 14} Z`}
        fill={C.black}
      />
      <circle cx={HOIST_TOP.x} cy={HOIST_TOP.y} r={4.5} fill={SILVER_SHADE} />
    </g>
  );
}

const HINGE_BLOCKS = [0.1, 0.36, 0.62, 0.88].map((t) => BED.y + BED.h * t - 19);

export function BedFrontLayer({ panelOpacity }: { panelOpacity: number }) {
  const top = BED.y - RAIL;
  const rollX = BED_FRONT_X - 8;
  const rollY = TOWER_TOP + 34;
  const armFoot = { x: BED.x + BED.w * 0.36, y: BED.y - 2 };
  const armHead = { x: rollX + 6, y: rollY - 34 };
  const armLen = Math.hypot(armHead.x - armFoot.x, armHead.y - armFoot.y);
  const armDeg = r2((Math.atan2(armHead.y - armFoot.y, armHead.x - armFoot.x) * 180) / Math.PI);
  const tarpRear = BED.x + 6;
  const tarpMid = BED.x + BED.w * 0.58;
  return (
    <g>
      <image
        href={WRAP_SRC}
        x={BED.x}
        y={BED.y}
        width={BED.w}
        height={BED.h}
        preserveAspectRatio="none"
        opacity={panelOpacity}
      />

      {/* tarp lying along the top, rising to the roll on the front post */}
      <path
        d={[
          `M${tarpRear} ${top + 2}`,
          `V${top - 16}`,
          `Q${tarpRear} ${top - 26} ${tarpRear + 14} ${top - 27}`,
          `Q${BED.x + BED.w * 0.3} ${top - 33} ${tarpMid} ${top - 30}`,
          `C${tarpMid + 150} ${top - 28} ${rollX - 110} ${rollY + 14} ${rollX - 16} ${rollY - 22}`,
          `L${rollX + 8} ${rollY}`,
          `V${top + 2}`,
          "Z",
        ].join(" ")}
        fill={C.black}
      />
      <path
        d={`M${tarpRear + 16} ${top - 17} Q${BED.x + BED.w * 0.3} ${top - 23} ${tarpMid} ${top - 20} C${tarpMid + 150} ${top - 18} ${rollX - 120} ${rollY + 26} ${rollX - 44} ${rollY + 4}`}
        fill="none"
        stroke={FRAME_LIGHT}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {/* rails, sill and corner posts */}
      <rect x={BED.x - 2} y={top} width={BED.w + 10} height={RAIL} fill={C.black} />
      <rect x={BED.x - 2} y={BED_FLOOR_Y} width={BED.w + 10} height={SILL} fill={C.black} />
      <rect x={BED.x} y={top} width={REAR_POST} height={BED_FLOOR_Y + SILL - top} fill={C.black} />
      <rect x={BED_FRONT_X - POST + 8} y={TOWER_TOP} width={POST} height={BED_FLOOR_Y + SILL - TOWER_TOP} fill={C.black} />
      <path
        d={`M${BED_FRONT_X + 2} ${top - 70} H${BED_FRONT_X + 8} L${BED_FRONT_X + 20} ${top} H${BED_FRONT_X + 2} Z`}
        fill={C.black}
      />

      {/* hinge blocks on the rear post */}
      {HINGE_BLOCKS.map((y) => (
        <g key={y}>
          <rect x={BED.x - 7} y={y} width={19} height={38} rx={3} fill={FRAME_LIGHT} stroke={C.black} strokeWidth={2.5} />
          <circle cx={BED.x + 5} cy={y + 19} r={3.5} fill={C.black} />
        </g>
      ))}

      {/* tarp roll at the top of the front post */}
      <circle cx={rollX} cy={rollY} r={27} fill={C.black} />
      <circle cx={rollX} cy={rollY} r={18} fill="none" stroke={FRAME_LIGHT} strokeWidth={2.5} />
      <circle cx={rollX} cy={rollY} r={9} fill={SILVER} stroke={INK} strokeWidth={2.5} />

      {/* tarp arm */}
      <g transform={`translate(${armFoot.x} ${armFoot.y}) rotate(${armDeg})`}>
        <rect x={-34} y={-17} width={84} height={34} rx={8} fill={SILVER} stroke={INK} strokeWidth={3} />
        <rect x={40} y={-9} width={r2(armLen - 40)} height={18} rx={4} fill={SILVER} stroke={INK} strokeWidth={3} />
        <rect x={46} y={-5.5} width={r2(armLen - 60)} height={4} rx={2} fill={SILVER_LIGHT} />
        <rect x={r2(armLen - 44)} y={-13} width={62} height={26} rx={10} fill={SILVER} stroke={INK} strokeWidth={3} />
        <rect x={r2(armLen - 34)} y={-8} width={40} height={4} rx={2} fill={SILVER_LIGHT} />
        <circle cx={0} cy={0} r={10} fill={SILVER_LIGHT} stroke={INK} strokeWidth={3} />
        <circle cx={0} cy={0} r={3} fill={INK} />
        <circle cx={-22} cy={0} r={3} fill={SILVER_SHADE} />
        <circle cx={32} cy={0} r={3} fill={SILVER_SHADE} />
      </g>

      {/* pivot lug */}
      <path
        d={`M${DUMP_PIVOT.x - 22} ${BED_FLOOR_Y + SILL - 2} H${DUMP_PIVOT.x + 22} L${DUMP_PIVOT.x + 13} ${DUMP_PIVOT.y + 13} H${DUMP_PIVOT.x - 13} Z`}
        fill={C.black}
      />
      <circle cx={DUMP_PIVOT.x} cy={DUMP_PIVOT.y} r={6} fill={SILVER} stroke={INK} strokeWidth={2.5} />

      {/* keeps the panel edge visible when the panel is see-through */}
      <rect x={BED.x} y={BED.y} width={BED.w} height={BED.h} fill="none" stroke={C.black} strokeWidth={3} opacity={0.35} />

      {/* Level labels sit on the near panel so the load cannot hide them. They show as the panel turns see-through. */}
      <g opacity={0} aria-hidden="true">
        {LEVELS.map(({ part, label, y }) => (
          <text
            key={label}
            x={BED_FRONT_X - 16}
            y={y + (part === 1 ? 26 : 12)}
            textAnchor="end"
            fontFamily="inherit"
            fontWeight={700}
            fontSize={34}
            fill={C.frame}
            stroke={WALL}
            strokeWidth={6}
            strokeLinejoin="round"
            paintOrder="stroke"
          >
            {label}
          </text>
        ))}
      </g>
    </g>
  );
}

export function TailgateLayer({ gate }: { gate: number }) {
  const w = 18;
  const x = BED.x - w;
  const h = BED_FLOOR_Y + 30 - BED.y;
  return (
    <g transform={`rotate(${r2(gate)} ${TAILGATE_HINGE.x} ${TAILGATE_HINGE.y})`}>
      <rect x={x} y={BED.y} width={w} height={h} rx={3} fill={C.black} />
      <rect x={x + 4} y={BED.y + 14} width={3} height={h - 28} rx={1.5} fill={FRAME_LIGHT} />
      {[0.47, 0.9].map((t) => (
        <g key={t}>
          <rect x={x - 3} y={r2(BED.y + h * t)} width={16} height={30} rx={3} fill={SILVER} stroke={INK} strokeWidth={2.5} />
          <rect x={x + 2} y={r2(BED.y + h * t + 11)} width={6} height={8} rx={2} fill={SILVER_SHADE} />
        </g>
      ))}
      <rect x={x - 2} y={TAILGATE_HINGE.y - 14} width={w + 12} height={22} rx={5} fill={C.black} />
      <circle cx={TAILGATE_HINGE.x} cy={TAILGATE_HINGE.y - 3} r={5} fill={SILVER} stroke={INK} strokeWidth={2} />
    </g>
  );
}
