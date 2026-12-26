import type { ArtMap } from "./index";

/**
 * Furniture and appliances. Each drawing fills its item's box from (0, 0) to
 * (w, h) in items.ts, front on, with a flat base. Flat fills only, no ids.
 */

const INK = "#1b1b1b";

const WOOD = "#c08a55";
const WOOD_SHADE = "#9a6a3c";
const DARK_WOOD = "#7a4a2b";
const DARK_WOOD_SHADE = "#5c3620";
/* The truck wrap's rust, for the couch. */
const RUST = "#a34f24";
const RUST_SHADE = "#7a3917";
const BLUE = "#667f8a";
const BLUE_SHADE = "#4a606a";
const GREEN = "#6f9c6a";
const GREEN_SHADE = "#4f7d4d";
const WARM = "#c9744f";
const WARM_SHADE = "#a65a39";
const YELLOW = "#e2b23c";
const YELLOW_SHADE = "#bf8f26";
const WHITE = "#f3f5f7";
const WHITE_SHADE = "#d5dbe2";
const STEEL = "#b8c1cc";
const STEEL_SHADE = "#8e99a6";
const CHARCOAL = "#34383d";
const CHARCOAL_LIGHT = "#6b727b";
const CREAM = "#f1e3c6";
const CREAM_SHADE = "#dccba8";
const GLASS = "#9fc3dc";
const GLASS_SHADE = "#78a5c4";
const GLASS_LIGHT = "#d3e6f2";
const RED = "#c8442f";
const LEAF = "#5a9a4f";
const CARDBOARD = "#c9a26b";

/** Main silhouette line. */
const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
/** Inner detail line. */
const detail = {
  stroke: INK,
  strokeOpacity: 0.5,
  strokeWidth: 2,
  strokeLinejoin: "round",
  strokeLinecap: "round",
} as const;
/** Inner detail line with no fill. */
const seam = { ...detail, fill: "none" } as const;

/** A rectangle with only its top corners rounded. */
function topRound(x: number, y: number, w: number, h: number, r: number) {
  return `M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h}Z`;
}

/** A rectangle with only its bottom corners rounded. */
function bottomRound(x: number, y: number, w: number, h: number, r: number) {
  return `M${x} ${y}H${x + w}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x + r}a${r} ${r} 0 0 1 ${-r} ${-r}Z`;
}

/** A rectangle with only its right corners rounded. */
function rightRound(x: number, y: number, w: number, h: number, r: number) {
  return `M${x} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x}Z`;
}

/** Evenly spaced divider positions between a and b, for n parts. */
function splits(a: number, b: number, n: number) {
  return Array.from({ length: n - 1 }, (_, i) => a + ((b - a) * (i + 1)) / n);
}

function couch() {
  return (
    <g>
      <rect x={14} y={112} width={16} height={17.5} rx={2} fill={DARK_WOOD} {...line} />
      <rect x={246} y={112} width={16} height={17.5} rx={2} fill={DARK_WOOD} {...line} />
      <rect x={24} y={1.5} width={228} height={84} rx={12} fill={RUST_SHADE} {...line} />
      {splits(24, 252, 3).map((x) => (
        <path key={x} d={`M${x} 6V62`} {...seam} />
      ))}
      <rect x={30} y={88} width={216} height={30} rx={4} fill={RUST_SHADE} {...line} />
      <rect x={36} y={62} width={204} height={32} rx={8} fill={RUST} {...line} />
      {splits(36, 240, 3).map((x) => (
        <path key={x} d={`M${x} 65V91`} {...seam} />
      ))}
      <rect x={1.5} y={40} width={40} height={78} rx={12} fill={RUST} {...line} />
      <rect x={234.5} y={40} width={40} height={78} rx={12} fill={RUST} {...line} />
    </g>
  );
}

function sectional() {
  return (
    <g>
      <rect x={14} y={112} width={16} height={17.5} rx={2} fill={DARK_WOOD} {...line} />
      <rect x={350} y={112} width={16} height={17.5} rx={2} fill={DARK_WOOD} {...line} />
      <rect x={24} y={1.5} width={332} height={84} rx={12} fill={RUST_SHADE} {...line} />
      {splits(24, 356, 4).map((x) => (
        <path key={x} d={`M${x} 6V62`} {...seam} />
      ))}
      <rect x={30} y={88} width={220} height={30} rx={4} fill={RUST_SHADE} {...line} />
      <rect x={36} y={62} width={214} height={32} rx={8} fill={RUST} {...line} />
      {splits(36, 250, 3).map((x) => (
        <path key={x} d={`M${x} 65V91`} {...seam} />
      ))}
      <rect x={1.5} y={40} width={40} height={78} rx={12} fill={RUST} {...line} />
      {/* The long seat on the end comes toward the viewer. */}
      <rect x={250} y={70} width={128.5} height={48} rx={8} fill={RUST_SHADE} {...line} />
      <rect x={246} y={56} width={132.5} height={32} rx={10} fill={RUST} {...line} />
    </g>
  );
}

function loveseat() {
  return (
    <g>
      <path d="M12 108h16l-3 13.5h-10z" fill={DARK_WOOD} {...line} />
      <path d="M169 108h16l-3 13.5h-10z" fill={DARK_WOOD} {...line} />
      <path
        d="M22 84V30C22 12 36 1.5 56 1.5h85c20 0 34 10.5 34 28.5v54z"
        fill={GREEN_SHADE}
        {...line}
      />
      <path d="M98.5 5V58" {...seam} />
      <rect x={26} y={84} width={145} height={28} rx={4} fill={GREEN_SHADE} {...line} />
      <rect x={34} y={58} width={129} height={32} rx={8} fill={GREEN} {...line} />
      <path d="M98.5 61V87" {...seam} />
      <rect x={1.5} y={36} width={38} height={76} rx={17} fill={GREEN} {...line} />
      <rect x={157.5} y={36} width={38} height={76} rx={17} fill={GREEN} {...line} />
      <circle cx={20.5} cy={55} r={9} {...seam} />
      <circle cx={176.5} cy={55} r={9} {...seam} />
    </g>
  );
}

function armchair() {
  return (
    <g>
      <rect x={14} y={114} width={15} height={19.5} rx={2} fill={DARK_WOOD} {...line} />
      <rect x={106} y={114} width={15} height={19.5} rx={2} fill={DARK_WOOD} {...line} />
      <path d="M20 96V34C20 14 36 1.5 67.5 1.5S115 14 115 34v62z" fill={WARM_SHADE} {...line} />
      <circle cx={67.5} cy={40} r={4.5} fill={WARM} />
      <rect x={24} y={94} width={87} height={26} rx={4} fill={WARM_SHADE} {...line} />
      <rect x={30} y={70} width={75} height={30} rx={8} fill={WARM} {...line} />
      <rect x={1.5} y={46} width={34} height={74} rx={13} fill={WARM} {...line} />
      <rect x={99.5} y={46} width={34} height={74} rx={13} fill={WARM} {...line} />
    </g>
  );
}

function dresser() {
  return (
    <g>
      <rect x={10} y={106} width={13} height={16.5} rx={2} fill={DARK_WOOD} {...line} />
      <rect x={139} y={106} width={13} height={16.5} rx={2} fill={DARK_WOOD} {...line} />
      <rect x={5} y={10} width={152} height={102} rx={5} fill={WOOD_SHADE} {...line} />
      <rect x={1.5} y={1.5} width={159} height={13} rx={4} fill={WOOD} {...line} />
      <rect x={13} y={22} width={65} height={24} rx={3} fill={WOOD} {...detail} />
      <rect x={84} y={22} width={65} height={24} rx={3} fill={WOOD} {...detail} />
      <rect x={13} y={52} width={136} height={24} rx={3} fill={WOOD} {...detail} />
      <rect x={13} y={82} width={136} height={24} rx={3} fill={WOOD} {...detail} />
      {[
        [45.5, 34],
        [116.5, 34],
        [50, 64],
        [112, 64],
        [50, 94],
        [112, 94],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={4.5} fill={DARK_WOOD_SHADE} />
      ))}
    </g>
  );
}

function bookcase() {
  const book = (x: number, floor: number, w: number, h: number, fill: string) => (
    <rect key={`${x}-${floor}`} x={x} y={floor - h} width={w} height={h} rx={1} fill={fill} />
  );
  return (
    <g>
      <rect x={1.5} y={1.5} width={87} height={176} rx={5} fill={DARK_WOOD} {...line} />
      {[10, 52, 94, 136].map((y) => (
        <rect key={y} x={10} y={y} width={70} height={34} rx={2} fill={DARK_WOOD_SHADE} {...detail} />
      ))}
      {book(13, 43, 9, 27, RED)}
      {book(22, 43, 8, 23, YELLOW)}
      {book(30, 43, 10, 29, BLUE)}
      {book(40, 43, 8, 25, CREAM)}
      {book(58, 43, 10, 21, GREEN)}
      {book(68, 43, 9, 26, WARM)}
      {book(14, 85, 32, 8, BLUE)}
      {book(17, 77, 27, 8, CREAM)}
      {book(52, 85, 9, 27, GREEN)}
      {book(61, 85, 8, 22, RED)}
      {book(69, 85, 8, 29, YELLOW)}
      {book(13, 127, 10, 29, YELLOW)}
      {book(23, 127, 8, 24, BLUE)}
      {book(31, 127, 9, 27, CREAM)}
      {book(40, 127, 9, 21, RED)}
      {book(60, 127, 17, 17, STEEL)}
      {book(14, 169, 34, 22, CARDBOARD)}
      {book(54, 169, 9, 27, BLUE)}
      {book(63, 169, 9, 23, WARM)}
    </g>
  );
}

function diningChair(cx: number) {
  return (
    <g key={cx}>
      <rect x={cx - 27} y={8} width={10} height={113.5} rx={3} fill={DARK_WOOD} {...line} />
      <rect x={cx + 17} y={8} width={10} height={113.5} rx={3} fill={DARK_WOOD} {...line} />
      <rect x={cx - 8} y={12} width={16} height={50} fill={DARK_WOOD} {...line} />
      <rect x={cx - 27} y={1.5} width={54} height={15} rx={5} fill={DARK_WOOD} {...line} />
      <rect x={cx - 17} y={94} width={34} height={7} fill={DARK_WOOD_SHADE} {...detail} />
      <rect x={cx - 29} y={60} width={58} height={14} rx={5} fill={CREAM} {...line} />
    </g>
  );
}

function diningSet() {
  return (
    <g>
      <rect x={9} y={40} width={13} height={81.5} rx={3} fill={WOOD_SHADE} {...line} />
      <rect x={175} y={40} width={13} height={81.5} rx={3} fill={WOOD_SHADE} {...line} />
      <rect x={7} y={36} width={183} height={16} rx={3} fill={WOOD_SHADE} {...line} />
      <rect x={1.5} y={26} width={194} height={13} rx={4} fill={WOOD} {...line} />
      {[62, 135].map(diningChair)}
    </g>
  );
}

function desk() {
  return (
    <g>
      <rect x={20} y={14} width={78} height={34} fill={WOOD_SHADE} {...line} />
      <rect x={8} y={14} width={13} height={84.5} rx={3} fill={WOOD_SHADE} {...line} />
      <rect x={96} y={14} width={56} height={84.5} rx={4} fill={WOOD_SHADE} {...line} />
      <rect x={1.5} y={1.5} width={157} height={14} rx={4} fill={WOOD} {...line} />
      {[22, 47, 72].map((y) => (
        <g key={y}>
          <rect x={102} y={y} width={44} height={y === 72 ? 21 : 20} rx={3} fill={WOOD} {...detail} />
          <circle cx={124} cy={y + 10} r={4.5} fill={DARK_WOOD_SHADE} />
        </g>
      ))}
    </g>
  );
}

/** Where the mattress is buttoned down. The padding bulges between these. */
const TUFTS = [43, 76, 109, 142, 175, 208, 241];

/** The mattress outline: eight soft bulges along the top and along the bottom. */
const MATTRESS_EDGE = [
  "M1.5 14Q1.5 5.5 10 5.5",
  ...[10, ...TUFTS].map((x) => `Q${x + 16.5} -2.5 ${x + 33} 5.5`),
  "Q282.5 5.5 282.5 14V43Q282.5 51.5 274 51.5",
  ...[10, ...TUFTS].reverse().map((x) => `Q${x + 16.5} 59.5 ${x} 51.5`),
  "Q1.5 51.5 1.5 43Z",
].join("");

function mattress() {
  return (
    <g>
      <path d={MATTRESS_EDGE} fill={WHITE} />
      <rect x={1.5} y={14} width={281} height={29} fill={WHITE_SHADE} />
      <path d="M2 14H282M2 43H282" {...seam} />
      {TUFTS.map((x) => (
        <g key={x}>
          <path d={`M${x - 9} 28.5H${x + 9}`} {...seam} />
          <circle cx={x} cy={28.5} r={3.5} fill={BLUE_SHADE} />
        </g>
      ))}
      <rect x={257} y={22.5} width={16} height={12} rx={2} fill={BLUE} />
      <path d={MATTRESS_EDGE} fill="none" {...line} />
    </g>
  );
}

function boxSpring() {
  return (
    <g>
      <rect x={1.5} y={1.5} width={281} height={44} rx={5} fill={CREAM} />
      {Array.from({ length: 9 }, (_, i) => 20 + i * 30).map((x) => (
        <rect key={x} x={x} y={3} width={9} height={37} fill={CREAM_SHADE} />
      ))}
      <rect x={1.5} y={1.5} width={281} height={44} rx={5} fill="none" {...line} />
      <path d="M5 10H279" {...seam} />
      <rect x={1.5} y={39} width={281} height={16.5} rx={3} fill={WOOD} {...line} />
      {splits(1.5, 282.5, 5).map((x) => (
        <path key={x} d={`M${x} 42V53`} {...seam} />
      ))}
    </g>
  );
}

function futon() {
  return (
    <g>
      <rect x={13} y={1.5} width={174} height={60} rx={11} fill={YELLOW_SHADE} {...line} />
      {[45, 82, 118, 155].map((x) => (
        <circle key={x} cx={x} cy={27} r={3.5} fill={YELLOW} />
      ))}
      <rect x={16} y={74} width={168} height={13} fill={DARK_WOOD_SHADE} {...line} />
      <rect x={13} y={50} width={174} height={28} rx={11} fill={YELLOW} {...line} />
      {[45, 82, 118, 155].map((x) => (
        <circle key={x} cx={x} cy={64} r={3.5} fill={YELLOW_SHADE} />
      ))}
      <rect x={1.5} y={34} width={15} height={64.5} rx={3} fill={DARK_WOOD} {...line} />
      <rect x={183.5} y={34} width={15} height={64.5} rx={3} fill={DARK_WOOD} {...line} />
      <rect x={1.5} y={24} width={27} height={12} rx={4} fill={DARK_WOOD} {...line} />
      <rect x={171.5} y={24} width={27} height={12} rx={4} fill={DARK_WOOD} {...line} />
    </g>
  );
}

function fridge() {
  return (
    <g>
      <rect x={9} y={204} width={92} height={14.5} rx={2} fill={CHARCOAL} {...line} />
      <path d="M30 213.5H42M49 213.5H61M68 213.5H80" fill="none" stroke={CHARCOAL_LIGHT} strokeWidth={2} strokeLinecap="round" />
      {/* Darker than the bed wall, so it still shows when it lands on its side. */}
      <rect x={1.5} y={1.5} width={107} height={207} rx={7} fill={STEEL_SHADE} />
      <path d={rightRound(90, 1.5, 18.5, 207, 7)} fill={CHARCOAL_LIGHT} />
      <rect x={1.5} y={1.5} width={107} height={207} rx={7} fill="none" {...line} />
      <path d="M1.5 70H108.5" fill="none" {...line} />
      <rect x={12} y={22} width={10} height={40} rx={5} fill={WHITE_SHADE} stroke={INK} strokeWidth={2} />
      <rect x={12} y={80} width={10} height={70} rx={5} fill={WHITE_SHADE} stroke={INK} strokeWidth={2} />
      <rect x={44} y={88} width={38} height={46} rx={4} fill={CHARCOAL} />
      <rect x={50} y={94} width={26} height={22} rx={2} fill={GLASS} />
    </g>
  );
}

function freezer() {
  return (
    <g>
      <rect x={10} y={110} width={170} height={15.5} rx={2} fill={CHARCOAL} {...line} />
      <rect x={5} y={18} width={180} height={97} rx={6} fill={WHITE} />
      <path d={bottomRound(5, 94, 180, 21, 6)} fill={WHITE_SHADE} />
      <rect x={5} y={18} width={180} height={97} rx={6} fill="none" {...line} />
      <path d="M136 98H172M136 106H172" {...seam} />
      <rect x={16} y={34} width={24} height={11} rx={2} fill={GLASS} {...detail} />
      <circle cx={26} cy={78} r={6} fill={STEEL} {...detail} />
      <rect x={1.5} y={1.5} width={187} height={22} rx={6} fill={WHITE} {...line} />
      <rect x={78} y={17} width={34} height={11} rx={4} fill={STEEL} {...line} />
    </g>
  );
}

function applianceFeet(w: number, h: number) {
  return (
    <>
      <rect x={9} y={h - 10} width={16} height={8.5} rx={2} fill={CHARCOAL} {...line} />
      <rect x={w - 25} y={h - 10} width={16} height={8.5} rx={2} fill={CHARCOAL} {...line} />
    </>
  );
}

function washer() {
  return (
    <g>
      {applianceFeet(106, 133)}
      <rect x={1.5} y={1.5} width={103} height={124} rx={6} fill={WHITE} />
      <path d={topRound(1.5, 1.5, 103, 25, 6)} fill={WHITE_SHADE} />
      <rect x={1.5} y={1.5} width={103} height={124} rx={6} fill="none" {...line} />
      <path d="M1.5 26.5H104.5" {...seam} />
      <rect x={10} y={8} width={32} height={12} rx={2} fill={WHITE} {...detail} />
      <circle cx={82} cy={14} r={7} fill={STEEL_SHADE} {...detail} />
      <circle cx={53} cy={76} r={37} fill={STEEL} {...line} />
      <circle cx={53} cy={76} r={25} fill={GLASS} stroke={INK} strokeWidth={2} />
      <path d="M29.3 84A25 25 0 0 0 76.7 84Z" fill={GLASS_SHADE} />
      <path d="M38 68A17 17 0 0 1 50 59" fill="none" stroke={GLASS_LIGHT} strokeWidth={4} strokeLinecap="round" />
      <circle cx={53} cy={76} r={25} fill="none" stroke={INK} strokeWidth={2} />
    </g>
  );
}

function dryer() {
  return (
    <g>
      {applianceFeet(109, 129)}
      <rect x={1.5} y={1.5} width={106} height={120} rx={6} fill={WHITE} />
      <path d={topRound(1.5, 1.5, 106, 27, 6)} fill={WHITE_SHADE} />
      <rect x={1.5} y={1.5} width={106} height={120} rx={6} fill="none" {...line} />
      <path d="M1.5 28.5H107.5" {...seam} />
      <circle cx={84} cy={15} r={8.5} fill={CHARCOAL} />
      <rect x={12} y={10} width={13} height={10} rx={2} fill={STEEL_SHADE} />
      <rect x={31} y={10} width={13} height={10} rx={2} fill={STEEL_SHADE} />
      <circle cx={54.5} cy={74} r={34} fill={WHITE_SHADE} {...line} />
      <circle cx={54.5} cy={74} r={23} fill={CHARCOAL} stroke={INK} strokeWidth={2} />
      <path d="M41 70A15 15 0 0 1 51 60" fill="none" stroke={CHARCOAL_LIGHT} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

function stove() {
  return (
    <g>
      {applianceFeet(106, 133)}
      <rect x={1.5} y={1.5} width={103} height={124} rx={6} fill={WHITE} />
      <path d={topRound(1.5, 1.5, 103, 21, 6)} fill={CHARCOAL} />
      <rect x={1.5} y={22.5} width={103} height={9} fill={STEEL_SHADE} />
      <rect x={1.5} y={1.5} width={103} height={124} rx={6} fill="none" {...line} />
      <path d="M1.5 31.5H104.5" {...seam} />
      {[15, 33, 73, 91].map((x) => (
        <circle key={x} cx={x} cy={12} r={5} fill={WHITE_SHADE} />
      ))}
      <rect x={45} y={7} width={16} height={10} rx={2} fill={GLASS} />
      <rect x={9} y={38} width={88} height={60} rx={5} fill={WHITE} {...detail} />
      <rect x={15} y={43} width={76} height={8} rx={4} fill={STEEL} stroke={INK} strokeWidth={2} />
      <rect x={19} y={57} width={68} height={34} rx={5} fill={CHARCOAL} stroke={INK} strokeWidth={2} />
      <path d="M28 76L40 65" fill="none" stroke={CHARCOAL_LIGHT} strokeWidth={4} strokeLinecap="round" />
      <rect x={9} y={103} width={88} height={17} rx={3} fill={WHITE_SHADE} {...detail} />
    </g>
  );
}

function dishwasher() {
  return (
    <g>
      <rect x={1.5} y={1.5} width={84} height={113} rx={6} fill={STEEL} />
      <path d={rightRound(71, 1.5, 14.5, 113, 6)} fill={STEEL_SHADE} />
      <path d={topRound(1.5, 1.5, 84, 20, 6)} fill={CHARCOAL} />
      <path d={bottomRound(1.5, 99, 84, 15.5, 6)} fill={CHARCOAL} />
      <rect x={1.5} y={1.5} width={84} height={113} rx={6} fill="none" {...line} />
      <rect x={10} y={7.5} width={9} height={8} rx={1.5} fill={WHITE_SHADE} />
      <rect x={23} y={7.5} width={9} height={8} rx={1.5} fill={WHITE_SHADE} />
      <rect x={36} y={7.5} width={9} height={8} rx={1.5} fill={WHITE_SHADE} />
      <circle cx={72} cy={11.5} r={4} fill={LEAF} />
      <rect x={11} y={28} width={65} height={9} rx={4.5} fill={WHITE} stroke={INK} strokeWidth={2} />
      <rect x={12} y={46} width={58} height={46} rx={4} fill={GLASS_LIGHT} stroke={INK} strokeWidth={2} />
      {[23, 35, 47, 59].map((x) => (
        <ellipse key={x} cx={x} cy={69} rx={5} ry={15} fill={WHITE} {...detail} />
      ))}
      <path d="M15 87H67" {...seam} />
    </g>
  );
}

function acUnit() {
  return (
    <g>
      <rect x={1.5} y={1.5} width={72} height={51} rx={5} fill={WHITE} {...line} />
      <rect x={7} y={8} width={41} height={38} rx={3} fill={STEEL} {...detail} />
      <path d="M12 17.5H43M12 27H43M12 36.5H43" fill="none" stroke={CHARCOAL} strokeWidth={3} strokeLinecap="round" />
      <rect x={52.5} y={8} width={15.5} height={38} rx={3} fill={WHITE_SHADE} {...detail} />
      <circle cx={60.2} cy={18.5} r={4.5} fill={CHARCOAL} />
      <circle cx={60.2} cy={35.5} r={4.5} fill={BLUE} />
    </g>
  );
}

function tv() {
  return (
    <g>
      <rect x={34} y={34} width={12} height={10} fill={CHARCOAL} {...line} />
      <rect x={19} y={42} width={42} height={6.5} rx={2} fill={CHARCOAL} {...line} />
      <rect x={1.5} y={1.5} width={77} height={36} rx={4} fill={CHARCOAL} {...line} />
      <rect x={7} y={7} width={66} height={25} rx={2} fill={GLASS} />
      <path d="M14 32L32 7H46L28 32Z" fill={GLASS_LIGHT} />
    </g>
  );
}

export const HOUSEHOLD_ART: ArtMap = {
  couch,
  sectional,
  loveseat,
  armchair,
  dresser,
  bookcase,
  diningSet,
  desk,
  mattress,
  boxSpring,
  futon,
  fridge,
  freezer,
  washer,
  dryer,
  stove,
  dishwasher,
  acUnit,
  tv,
};
