/**
 * The scene's fixed measurements, in scene units. The truck faces right:
 * the tailgate is on the left, the cab on the right. y grows downward.
 */

/** Inside of the bed. The floor is at y + h. */
export const BED = { x: 240, y: 230, w: 860, h: 390 } as const;
export const BED_FLOOR_Y = BED.y + BED.h; // 620
export const BED_REAR_X = BED.x; // tailgate
export const BED_FRONT_X = BED.x + BED.w; // 1100, wall behind the cab

export const GROUND_Y = 860;

/** The bed tips up around this point when it dumps. */
export const DUMP_PIVOT = { x: 268, y: 652 } as const;
/** The tailgate hangs from this point and swings out to the left. */
export const TAILGATE_HINGE = { x: 240, y: 226 } as const;

export const WHEEL_R = 100;
/** The wheels sit where the photo of the truck has them once it is turned square-on (see driftStop.ts). */
export const REAR_WHEEL = { x: 606, y: GROUND_Y - WHEEL_R } as const;
export const FRONT_WHEEL = { x: 1359, y: GROUND_Y - WHEEL_R } as const;

/** Space the cab may fill. The truck's nose (bumper) ends at x = 1620. */
export const CAB = { x: 1215, y: 300, w: 405, h: 470 } as const;

/**
 * Where the photo of the truck (public/images/pricing/truck.webp, 1419x1109)
 * sits so that its side panel lines up with the bed.
 */
export const PHOTO = { x: 183, y: -92, w: 1419, h: 1109 } as const;

type Oval = { cx: number; cy: number; rx: number; ry: number };

/**
 * The two rims that show in the photo, in scene units. Each is a circle seen
 * at an angle, so it is `squash` times as wide as it is tall. The part between
 * `inner` and `outer` (and inside `within`) is redrawn turned while the truck
 * drives in.
 *
 * The rear rim is half hidden by its own lip and its hub sticks out toward the
 * camera, so only the ring of holes turns, and only by up to half the gap
 * between two holes (`repeat` degrees) before it starts again. The eye reads
 * that as a full turn because the holes are evenly spaced.
 */
export const PHOTO_WHEELS: readonly {
  key: string;
  cx: number;
  cy: number;
  squash: number;
  outer: Oval;
  inner?: Oval;
  within?: Oval;
  repeat?: number;
}[] = [
  {
    key: "front",
    cx: PHOTO.x + 1010.5,
    cy: PHOTO.y + 871.3,
    squash: 0.865,
    outer: { cx: PHOTO.x + 1010.5, cy: PHOTO.y + 871.3, rx: 62.5, ry: 72 },
  },
  {
    key: "rear",
    cx: PHOTO.x + 321,
    cy: PHOTO.y + 852,
    squash: 0.74,
    outer: { cx: PHOTO.x + 321, cy: PHOTO.y + 852, rx: 40.7, ry: 55 },
    inner: { cx: PHOTO.x + 321, cy: PHOTO.y + 852, rx: 26.6, ry: 36 },
    within: { cx: PHOTO.x + 292.5, cy: PHOTO.y + 854.7, rx: 43.5, ry: 60 },
    repeat: 45,
  },
];
/** Tyre radius in the photo, used to turn the wheels by the distance driven. */
export const PHOTO_WHEEL_R = 110;

/** The flattened side panel (public/images/pricing/truck-wrap.webp, 1720x780). */
export const WRAP_SRC = "/images/pricing/truck-wrap.webp";
export const PHOTO_SRC = "/images/pricing/truck.webp";

/**
 * Pieces are drawn and collide this much larger than their size in items.ts.
 * Tuned so a 100% load heaps a little above the rim and a 50% load sits near
 * the half mark.
 */
export const PIECE_SCALE = 1.08;

/** Colours sampled from the truck. Use these for the truck, not for the interface. */
export const TRUCK_COLORS = {
  cream: "#f1e3c6",
  creamShade: "#dccba8",
  rust: "#b24e26",
  rustDark: "#8a3a1c",
  black: "#17181a",
  frame: "#232526",
  steel: "#c5ccd6",
  steelShade: "#aab3bf",
  steelDark: "#7d8794",
  glass: "#2e3a46",
} as const;
