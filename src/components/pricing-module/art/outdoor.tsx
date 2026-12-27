import type { ArtMap } from "./index";

/* Drawings for the outdoor, debris and special items. Each fills (0, 0) to (w, h) from items.ts. */

const INK = "#1b1b1b";
const WOOD = "#c08a55";
const WOOD_SHADE = "#9a6a3c";
const DARK_WOOD = "#7a4a2b";
const DARK_WOOD_SHADE = "#5c3620";
const BLUE = "#667f8a";
const BLUE_SHADE = "#4a606a";
const ENAMEL = "#f3f5f7";
const ENAMEL_SHADE = "#d5dbe2";
const STEEL = "#b8c1cc";
const STEEL_SHADE = "#8e99a6";
const CHARCOAL = "#34383d";
const CHARCOAL_LIGHT = "#596069";
const RUBBER = "#26282b";
const CREAM = "#f1e3c6";
const RUST = "#b24e26";
const LEAF_SHADE = "#3f7a3a";
const LEAF_LIGHT = "#86bd72";
const OLIVE = "#7d8a48";
const OLIVE_SHADE = "#626d36";
const CARDBOARD = "#c9a26b";
const CARDBOARD_SHADE = "#a8824e";
const CONCRETE = "#b5b2ab";
const CONCRETE_SHADE = "#8f8c85";
const CONCRETE_LIGHT = "#d3d0c9";
const GLASS = "#9fc3dc";
const RED = "#c8442f";
const RED_SHADE = "#a33524";
const RED_LIGHT = "#e3705a";
const YELLOW = "#e2b23c";
const TILE = "#c9744f";

/** The outline every main shape shares. */
const outline = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
/** Lighter lines for inner detail. */
const detailStroke = { stroke: INK, strokeOpacity: 0.5, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" } as const;
/** The same, for open lines. */
const detail = { fill: "none", ...detailStroke } as const;

/** A pipe or bar: a coloured line with the shared 3 unit outline on both sides. */
function Tube({ d, color, width = 4 }: { d: string; color: string; width?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={width + 6} strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
    </>
  );
}

/** A point on a circle, rounded so the server and the browser print the same number. */
function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = (deg * Math.PI) / 180;
  return [Math.round((cx + r * Math.cos(rad)) * 100) / 100, Math.round((cy + r * Math.sin(rad)) * 100) / 100];
}

function Grill() {
  return (
    <g>
      <Tube d="M32 66 L10 111 M72 66 L89 98" color={STEEL_SHADE} />
      <Tube d="M21 96 H80" color={STEEL_SHADE} width={3} />
      <circle cx={90} cy={103.5} r={11} fill={RUBBER} {...outline} />
      <circle cx={90} cy={103.5} r={4} fill={STEEL} />
      <rect x={43} y={70} width={18} height={11} rx={3} fill={STEEL_SHADE} {...outline} />
      <path d="M1.5 44 A50.5 30 0 0 0 102.5 44 Z" fill={RED_SHADE} {...outline} />
      <rect x={43} y={1.5} width={18} height={11} rx={4} fill={CHARCOAL} {...outline} />
      <path d="M4 42 A48 32 0 0 1 100 42 Z" fill={RED} {...outline} />
      <path d="M19 31 Q26 19 41 15" fill="none" stroke={RED_LIGHT} strokeWidth={4} strokeLinecap="round" />
      <circle cx={72} cy={24} r={4.5} fill={STEEL} {...detailStroke} />
      <rect x={1.5} y={39} width={101} height={8} rx={4} fill={STEEL} {...outline} />
    </g>
  );
}

function BikeWheel({ cx, cy }: { cx: number; cy: number }) {
  const spokes = [15, 75, 135].map((deg) => {
    const [x1, y1] = polar(cx, cy, 17, deg);
    const [x2, y2] = polar(cx, cy, 17, deg + 180);
    return `M${x1} ${y1} L${x2} ${y2}`;
  });
  return (
    <>
      <path d={spokes.join(" ")} {...detail} />
      <circle cx={cx} cy={cy} r={16.5} fill="none" stroke={STEEL} strokeWidth={2.5} />
      <circle cx={cx} cy={cy} r={20.5} fill="none" stroke={RUBBER} strokeWidth={6} />
    </>
  );
}

function Bike() {
  return (
    <g>
      <BikeWheel cx={23.5} cy={47.5} />
      <BikeWheel cx={89.5} cy={47.5} />
      <path d="M51 49 L58 58 M54 59 H63" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <path d="M44 19 L42.5 9 M78 17 L76.5 3.5 H86 Q91 3.5 91 8" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      <Tube d="M23.5 47.5 L51 49 L44 19 Z M44 19 L78 17 M51 49 L79.5 25 M78 15 L80 27 L89.5 47.5" color={RED} width={3.5} />
      <rect x={32} y={1.5} width={21} height={8} rx={4} fill={CHARCOAL} {...outline} />
      <circle cx={51} cy={49} r={5} fill={STEEL} stroke={INK} strokeWidth={2} />
      <circle cx={23.5} cy={47.5} r={3.5} fill={STEEL} stroke={INK} strokeWidth={2} />
      <circle cx={89.5} cy={47.5} r={3.5} fill={STEEL} stroke={INK} strokeWidth={2} />
    </g>
  );
}

function Trampoline() {
  return (
    <g>
      <Tube d="M13 30 V92 M5 92 H26 M298 30 V92 M306 92 H285" color={STEEL_SHADE} />
      <Tube d="M56 44 V92 H120 V46 M191 46 V92 H255 V44" color={STEEL_SHADE} />
      <path d="M1.5 22 A154 20.5 0 0 0 309.5 22 V35 A154 20.5 0 0 1 1.5 35 Z" fill={BLUE_SHADE} {...outline} />
      <path d="M40 38.5 V46 M100 44 V51.5 M155.5 45.5 V53 M211 44 V51.5 M271 38.5 V46" {...detail} />
      <ellipse cx={155.5} cy={22} rx={154} ry={20.5} fill={BLUE} {...outline} />
      <ellipse cx={155.5} cy={22} rx={127} ry={13} fill={CHARCOAL} stroke={INK} strokeWidth={2} />
      <path d="M70 19 Q110 12 160 12" fill="none" stroke={CHARCOAL_LIGHT} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function Treadmill() {
  return (
    <g>
      <Tube d="M92 21 L36 41 Q27 45 27 57" color={STEEL_SHADE} />
      <Tube d="M30 44 Q27 48 27 57" color={CHARCOAL_LIGHT} />
      <Tube d="M127 70 L113 20" color={STEEL_SHADE} width={5} />
      <path d="M94 88 Q97 64 116 64 H135 Q143.5 64 143.5 72 V88 Z" fill={STEEL} {...outline} />
      <rect x={1.5} y={84} width={142} height={25.5} rx={7} fill={CHARCOAL} {...outline} />
      <rect x={12} y={93} width={104} height={7} rx={3.5} fill={STEEL} />
      <circle cx={129} cy={97} r={5} fill={CHARCOAL_LIGHT} />
      <path d="M86 8.5 Q86 1.5 93 1.5 H127 Q134 1.5 133 8.5 L131.5 18 Q130.5 24 124 24 H92 Q86 24 86 18 Z" fill={CHARCOAL} {...outline} />
      <rect x={94} y={7} width={31} height={10} rx={2.5} fill={GLASS} />
    </g>
  );
}

function Tire() {
  const c = 36;
  const tread = Array.from({ length: 14 }, (_, i) => {
    const deg = (i * 360) / 14;
    const [x1, y1] = polar(c, c, 28.5, deg);
    const [x2, y2] = polar(c, c, 32.5, deg + 5);
    return `M${x1} ${y1} L${x2} ${y2}`;
  });
  const [ax, ay] = polar(c, c, 23.5, 205);
  const [bx, by] = polar(c, c, 23.5, 285);
  const holes = Array.from({ length: 5 }, (_, i) => polar(c, c, 10.5, i * 72 - 90));
  return (
    <g>
      <circle cx={c} cy={c} r={34.5} fill={RUBBER} {...outline} />
      <path d={tread.join(" ")} fill="none" stroke={CHARCOAL_LIGHT} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${ax} ${ay} A23.5 23.5 0 0 1 ${bx} ${by}`} fill="none" stroke={CREAM} strokeWidth={3} strokeLinecap="round" />
      <circle cx={c} cy={c} r={17.5} fill={STEEL} {...outline} />
      {holes.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={3.6} fill={CHARCOAL} />
      ))}
      <circle cx={c} cy={c} r={3.5} fill={STEEL_SHADE} />
    </g>
  );
}

function Box() {
  return (
    <g>
      <rect x={1.5} y={1.5} width={52} height={52} rx={4} fill={CARDBOARD} />
      <path d="M40 1.5 H49.5 Q53.5 1.5 53.5 5.5 V49.5 Q53.5 53.5 49.5 53.5 H40 Z" fill={CARDBOARD_SHADE} />
      <path d="M1.5 17 H53.5" {...detail} />
      <rect x={20} y={1.5} width={14} height={27} rx={1} fill={CREAM} {...detailStroke} />
      <rect x={1.5} y={1.5} width={52} height={52} rx={4} fill="none" {...outline} />
    </g>
  );
}

/** The heap on the ground and the heap in the bag are unions of circles: outlines first, then the fills on top. */
const HEAP: readonly (readonly [number, number, number])[] = [
  [78, 94, 20],
  [108, 72, 32],
  [143, 86, 28],
];
const BAG_HEAP: readonly (readonly [number, number, number])[] = [
  [14, 27, 10],
  [29, 14.5, 13],
  [44, 25, 11],
];

/** Cut branches tied in a bundle, leaning on the heap. Each runs from the ground to its sawn end. */
const LIMBS: readonly (readonly [number, number, number, number])[] = [
  [78.2, 101.5, 159.1, 17.5],
  [84, 107, 160, 28],
  [94.6, 107.5, 162.3, 37.1],
];

/** Loose leaves: x, y, angle, colour. */
const LEAVES: readonly (readonly [number, number, number, string])[] = [
  [23, 14, -40, YELLOW],
  [41, 24, 30, WOOD_SHADE],
  [11, 28, 70, LEAF_LIGHT],
  [100, 52, -25, YELLOW],
  [128, 94, 20, YELLOW],
  [152, 76, 60, WOOD_SHADE],
  [96, 86, 40, WOOD_SHADE],
  [152, 103, -10, LEAF_LIGHT],
  [114, 105, -35, LEAF_LIGHT],
  [72, 98, 15, LEAF_LIGHT],
];

/** The paper bag's zigzag top edge, left to right. */
const BAG_TEETH = Array.from({ length: 8 }, () => "l3.375 -4 l3.375 4").join(" ");

function YardWaste() {
  return (
    <g>
      {HEAP.map(([cx, cy, r]) => (
        <circle key={`o${cx}`} cx={cx} cy={cy} r={r} fill={OLIVE} {...outline} />
      ))}
      <rect x={56} y={90} width={116.5} height={24.5} rx={8} fill={OLIVE} {...outline} />
      {HEAP.map(([cx, cy, r]) => (
        <circle key={`f${cx}`} cx={cx} cy={cy} r={r - 1.5} fill={OLIVE} />
      ))}
      <rect x={57.5} y={91.5} width={113.5} height={21.5} rx={6.5} fill={OLIVE} />
      <path d="M57.5 104 Q92 96 126 103 T171 100 V106.5 Q171 113 164.5 113 H64 Q57.5 113 57.5 106.5 Z" fill={OLIVE_SHADE} />
      <circle cx={134} cy={80} r={13} fill={OLIVE_SHADE} />
      {LIMBS.map(([x1, y1, x2, y2]) => (
        <Tube key={x1} d={`M${x1} ${y1} L${x2} ${y2}`} color={WOOD} width={5} />
      ))}
      <Tube d="M105 66.4 L123.8 84.4 M129.3 41.1 L148.1 59.1" color={CREAM} width={2} />
      {LIMBS.map(([x1, , x2, y2]) => (
        <circle key={x1} cx={x2} cy={y2} r={3.5} fill={CREAM} stroke={WOOD_SHADE} strokeWidth={1.5} />
      ))}

      {BAG_HEAP.map(([cx, cy, r]) => (
        <circle key={`o${cx}`} cx={cx} cy={cy} r={r} fill={OLIVE} {...outline} />
      ))}
      {BAG_HEAP.map(([cx, cy, r]) => (
        <circle key={`f${cx}`} cx={cx} cy={cy} r={r - 1.5} fill={OLIVE} />
      ))}
      {/* closes the gap between the three lumps and the bag's top edge */}
      <path d="M12 38 V27 H21 V22 H37 V27 H46 V38 Z" fill={OLIVE} />
      <Tube d="M35 36 L48 9 M41 23 L53 17" color={WOOD} width={3} />
      {/* paper yard bag */}
      <path d={`M1.5 114.5 V36 ${BAG_TEETH} V114.5 Z`} fill={CARDBOARD} {...outline} />
      <rect x={39} y={37.5} width={15} height={75.5} fill={CARDBOARD_SHADE} />
      <path d="M39 38 V113" {...detail} />
      <path d="M9 88 Q9 68 29 66 Q29 86 9 88 Z" fill={LEAF_SHADE} />
      <path d="M6 92 L22 74" fill="none" stroke={LEAF_SHADE} strokeWidth={2.5} strokeLinecap="round" />

      {LEAVES.map(([x, y, deg, fill]) => (
        <path key={`${x}-${y}`} d="M-10 0 Q0 -8 10 0 Q0 8 -10 0 Z" transform={`translate(${x} ${y}) rotate(${deg})`} fill={fill} />
      ))}
    </g>
  );
}

function Board({ x, y, width, fill, end }: { x: number; y: number; width: number; fill: string; end: string }) {
  return (
    <>
      <rect x={x} y={y} width={width} height={19} rx={3} fill={fill} {...outline} />
      <rect x={x + width - 13} y={y + 1.5} width={11.5} height={16} rx={2} fill={end} />
      <path d={`M${x + 16} ${y + 7} H${x + 70} M${x + 96} ${y + 12} H${x + 168}`} fill="none" stroke={end} strokeWidth={2} strokeLinecap="round" />
    </>
  );
}

function Lumber() {
  return (
    <g>
      <rect x={16} y={1.5} width={228.5} height={11} rx={2} fill={ENAMEL} {...outline} />
      <rect x={1.5} y={12.5} width={226} height={11} rx={2} fill={ENAMEL_SHADE} {...outline} />
      <rect x={233} y={3} width={10} height={8} rx={1} fill={ENAMEL_SHADE} />
      <rect x={216} y={14} width={10} height={8} rx={1} fill={STEEL} />
      <Board x={22} y={23.5} width={222.5} fill={WOOD} end={WOOD_SHADE} />
      <Board x={1.5} y={42.5} width={220} fill={WOOD_SHADE} end={DARK_WOOD} />
      <Board x={1.5} y={61.5} width={243} fill={WOOD} end={WOOD_SHADE} />
    </g>
  );
}

function Concrete() {
  return (
    <g>
      <path d="M56 34 L64 7 L90 1.5 L110 12 L112 34 L84 40 Z" fill={CONCRETE} {...outline} />
      <path d="M110 12 L112 34 L84 40 L92 18 Z" fill={CONCRETE_SHADE} />
      <Tube d="M66 24 L40 8 Q34 5 30 10" color={RUST} width={3} />
      <path d="M10 58 L15 31 L40 24 L46 50 L24 62 Z" fill={TILE} {...outline} />
      <path d="M112 30 L136 14 L154 38 L130 54 Z" fill={GLASS} {...outline} />
      <path d="M124 22 L142 46 M121 42 L145 26" {...detail} />
      <path d="M22 60 L32 32 L62 24 L86 34 L86 58 L56 66 Z" fill={CONCRETE_SHADE} {...outline} />
      <path d="M80 60 L86 34 L112 26 L138 38 L138 62 L108 66 Z" fill={CONCRETE} {...outline} />
      <path d="M96 40 L104 52 L98 62" {...detail} />
      <path d="M1.5 98.5 L6 64 L30 54 L58 62 L62 98.5 Z" fill={CONCRETE} {...outline} />
      <path d="M8 66 L30 57 L52 63 L30 70 Z" fill={CONCRETE_LIGHT} />
      <path d="M60 98.5 L56 66 L84 54 L110 62 L114 98.5 Z" fill={CONCRETE_SHADE} {...outline} />
      <path d="M112 98.5 L108 64 L136 56 L156 68 L158.5 98.5 Z" fill={CONCRETE} {...outline} />
      <path d="M136 56 L156 68 L158.5 98.5 L138 98.5 L142 74 Z" fill={CONCRETE_SHADE} />
      <path d="M112 98.5 L108 64 L136 56 L156 68 L158.5 98.5 Z" fill="none" {...outline} />
      <path d="M20 78 L32 86 L28 98 M74 70 L84 82" {...detail} />
    </g>
  );
}

/** Piano keys: three octaves of 7 white keys, black keys in the usual 2 and 3 groups. */
const KEY_X = 14;
const KEY_W = 166 / 21;
const BLACK_KEYS = Array.from({ length: 21 }, (_, i) => i).filter((i) => [0, 1, 3, 4, 5].includes(i % 7));

function Piano() {
  const separators = Array.from({ length: 20 }, (_, i) => {
    const x = Math.round((KEY_X + (i + 1) * KEY_W) * 10) / 10;
    return `M${x} 85 V99`;
  });
  return (
    <g>
      <rect x={6} y={8} width={182} height={140} rx={4} fill={DARK_WOOD} {...outline} />
      <rect x={20} y={24} width={154} height={42} rx={4} fill={DARK_WOOD_SHADE} />
      <rect x={58} y={57} width={78} height={7} rx={2} fill={WOOD_SHADE} />
      <rect x={20} y={114} width={154} height={22} rx={4} fill={DARK_WOOD_SHADE} />
      <rect x={1.5} y={1.5} width={191} height={12} rx={4} fill={DARK_WOOD_SHADE} {...outline} />
      <rect x={1.5} y={106} width={14} height={47.5} rx={3} fill={DARK_WOOD_SHADE} {...outline} />
      <rect x={178.5} y={106} width={14} height={47.5} rx={3} fill={DARK_WOOD_SHADE} {...outline} />
      <rect x={12} y={142} width={170} height={11.5} rx={3} fill={DARK_WOOD_SHADE} {...outline} />
      <rect x={84} y={143} width={9} height={9} rx={2} fill={YELLOW} />
      <rect x={101} y={143} width={9} height={9} rx={2} fill={YELLOW} />
      <rect x={1.5} y={78} width={191} height={28} rx={5} fill={DARK_WOOD} {...outline} />
      <rect x={KEY_X} y={84} width={166} height={16} rx={1.5} fill={ENAMEL} stroke={INK} strokeWidth={2} />
      <path d={separators.join(" ")} {...detail} strokeWidth={1.5} />
      {BLACK_KEYS.map((i) => (
        <rect key={i} x={Math.round((KEY_X + (i + 1) * KEY_W - 2.75) * 10) / 10} y={84} width={5.5} height={9.5} fill={INK} />
      ))}
    </g>
  );
}

function HotTub() {
  const panels = [72, 112, 152, 269, 309, 349].map((x) => `M${x} 48 V166`);
  return (
    <g>
      <rect x={10} y={24} width={401} height={160} rx={8} fill={WOOD} {...outline} />
      <rect x={11.5} y={40} width={22} height={134} fill={WOOD_SHADE} />
      <rect x={387.5} y={40} width={22} height={134} fill={WOOD_SHADE} />
      <path d={panels.join(" ")} fill="none" stroke={WOOD_SHADE} strokeWidth={3} strokeLinecap="round" />
      <rect x={182} y={54} width={57} height={22} rx={6} fill={CHARCOAL} {...outline} />
      <rect x={191} y={60} width={24} height={10} rx={3} fill={GLASS} />
      <circle cx={227} cy={65} r={4} fill={RED} />
      <rect x={5} y={170} width={411} height={19.5} rx={6} fill={CHARCOAL} {...outline} />
      <rect x={1.5} y={1.5} width={418} height={40} rx={14} fill={ENAMEL} />
      <path d="M1.5 27 H419.5 Q419.5 41.5 405.5 41.5 H15.5 Q1.5 41.5 1.5 27 Z" fill={ENAMEL_SHADE} />
      <rect x={24} y={9} width={373} height={17} rx={8.5} fill={GLASS} stroke={INK} strokeWidth={2} />
      <path d="M52 18 q12 -6 24 0 t24 0 M170 18 q12 -6 24 0 t24 0 t24 0 M320 18 q12 -6 24 0 t24 0" fill="none" stroke={ENAMEL} strokeWidth={3} strokeLinecap="round" />
      <rect x={1.5} y={1.5} width={418} height={40} rx={14} fill="none" {...outline} />
    </g>
  );
}

function Paint() {
  return (
    <g>
      <rect x={2.5} y={4} width={18} height={21.5} rx={2} fill={STEEL} {...outline} />
      <path d="M4 7 H19 V11 Q19 13 17 13 Q15 13 15 11 Q15 9.5 13.5 9.5 Q12 9.5 12 11 V17.5 Q12 20 9.5 20 Q7 20 7 17.5 V10.5 Q5.5 9 4 10.5 Z" fill={RED} />
      <rect x={1.5} y={1.5} width={20} height={5.5} rx={1.5} fill={STEEL_SHADE} {...outline} />
      {/* The wire handle hangs down the front. A loop above the can made it read as a mug. */}
      <path d="M2.5 12 Q11.5 28 20.5 12" fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" />
      <circle cx={3.2} cy={11.5} r={1.6} fill={INK} />
      <circle cx={19.8} cy={11.5} r={1.6} fill={INK} />
    </g>
  );
}

/** Pieces of a torn-down shed: a wall with its window, stacked on deck boards. */
function ShedDeck() {
  return (
    <g>
      <path d="M40 108 L74 1.5 H366 L400 108 Z" fill={WOOD_SHADE} {...outline} />
      {[100, 141, 182, 223, 264, 305, 346].map((x) => (
        <path key={x} d={`M${x} 3 L${220 + (x - 220) * 1.23} 106`} fill="none" stroke={INK} strokeOpacity={0.45} strokeWidth={2} />
      ))}
      <path d="M168 78 L176 26 H264 L272 78 Z" fill={GLASS} {...outline} />
      <path d="M220 26 V78 M172 52 H268" fill="none" stroke={INK} strokeWidth={3} />
      <Board x={24} y={108} width={392} fill={WOOD} end={WOOD_SHADE} />
      <Board x={1.5} y={130} width={410} fill={WOOD_SHADE} end={DARK_WOOD} />
      <Board x={30} y={152} width={408.5} fill={WOOD} end={WOOD_SHADE} />
      <Board x={1.5} y={174} width={430} fill={WOOD_SHADE} end={DARK_WOOD} />
    </g>
  );
}

export const OUTDOOR_ART: ArtMap = {
  grill: Grill,
  bike: Bike,
  trampoline: Trampoline,
  treadmill: Treadmill,
  tire: Tire,
  box: Box,
  yardWaste: YardWaste,
  junkPile: Lumber,
  lumber: Lumber,
  concrete: Concrete,
  shedDeck: ShedDeck,
  piano: Piano,
  hotTub: HotTub,
  paint: Paint,
};
