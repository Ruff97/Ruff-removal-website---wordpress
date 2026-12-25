/**
 * The drift stop that ends the truck's arrival.
 *
 * The photo of the truck is a three-quarter view; the truck the customer loads
 * is drawn square from the side. So the truck comes in fast, brakes, and its
 * back end swings round toward the camera until the sign faces us flat. At
 * that point the photo lies exactly over the drawn truck, tyre on tyre, and
 * one can melt into the other without anything jumping.
 *
 * A photo cannot be turned for real. But the side of the truck is flat, and a
 * flat thing seen from two angles differs only by a projection, which a CSS
 * matrix3d() can apply to the whole picture at once. Blending from "as shot"
 * to "square-on" a little more each frame reads as the truck swinging round.
 *
 * Points on the photo are in its own pixels. Everything else is in scene units.
 */
import { PHOTO } from "./geometry";

/**
 * A projection from one flat picture to another, row by row:
 * x' = (m0·x + m1·y + m2) / w and y' = (m3·x + m4·y + m5) / w, with w = m6·x + m7·y + m8.
 */
export type Projection = readonly number[];
type Point = { x: number; y: number };

/** How fast the truck comes in, in scene units per second. */
export const ARRIVE_SPEED = 2300;
/** How far it slides with its wheels locked before it stops. */
export const SKID_LENGTH = 760;
/** Braking at a steady rate from full speed to a stop takes this long, in ms. */
export const BRAKE_MS = ((2 * SKID_LENGTH) / ARRIVE_SPEED) * 1000;

/** How far short of its parking spot the truck is, `t` of the way through braking (0 to 1). */
export function slideAt(t: number): number {
  return -SKID_LENGTH * (1 - t) ** 2;
}

/** How far round the back end has swung by then: 0 is the photo as shot, 1 is square-on. */
export function swingAt(t: number): number {
  const s = Math.min(1, Math.max(0, (t - 0.06) / 0.94));
  return s * s * (3 - 2 * s);
}

/**
 * Photo pixel to scene unit for the truck seen square from the side. Found by
 * matching the flat sign (truck-wrap.webp, laid over the bed) against the photo.
 */
const SIDE: Projection = [1.578763, 0, 153.6243, 0.175633, 1.10312, -164.8687, 2.832802e-4, 0, 1];

/** Where the near tyres touch the ground in the photo. */
const CONTACT = { front: { x: 1010.7, y: 992.6 }, rear: { x: 320.9, y: 956 } } as const;
export type Tyre = keyof typeof CONTACT;

function project(m: Projection, p: Point): Point {
  const w = m[6] * p.x + m[7] * p.y + m[8];
  return { x: (m[0] * p.x + m[1] * p.y + m[2]) / w, y: (m[3] * p.x + m[4] * p.y + m[5]) / w };
}

/** `a` after `b`. */
export function multiply(a: Projection, b: Projection): Projection {
  const out: number[] = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      out.push(a[row * 3] * b[col] + a[row * 3 + 1] * b[col + 3] + a[row * 3 + 2] * b[col + 6]);
    }
  }
  return out;
}

export function shiftBy(dx: number, dy: number): Projection {
  return [1, 0, dx, 0, 1, dy, 0, 0, 1];
}

/** Turns by `degrees` about one point, the way SVG's rotate() does. */
export function turnAbout(degrees: number, cx: number, cy: number): Projection {
  const cos = Math.cos((degrees * Math.PI) / 180);
  const sin = Math.sin((degrees * Math.PI) / 180);
  return [cos, -sin, cx - cos * cx + sin * cy, sin, cos, cy - sin * cx - cos * cy, 0, 0, 1];
}

/** Scene units to pixels on the page, for a view whose top left corner is (x, y). */
export function viewOf(scale: number, x: number, y: number): Projection {
  return [scale, 0, -x * scale, 0, scale, -y * scale, 0, 0, 1];
}

/** A projection as a CSS transform, for an element whose own top left corner is the origin. */
export function cssMatrix(m: Projection): string {
  const n = (value: number) => +value.toPrecision(9);
  return `matrix3d(${n(m[0])},${n(m[3])},0,${n(m[6])},${n(m[1])},${n(m[4])},0,${n(m[7])},0,0,1,0,${n(m[2])},${n(m[5])},0,${n(m[8])})`;
}

/**
 * The photo as it drives in: as shot, only resized. The front tyre is the same
 * height on screen before and after the swing, so the tail is what grows as it
 * comes round. The rear tyre stays on the ground line, and the front tyre ends
 * up where the drawn truck has it.
 */
export const DRIVE_IN_SCALE = SIDE[4] / (SIDE[6] * CONTACT.front.x + SIDE[8]);
const DRIVE_IN: Projection = [
  DRIVE_IN_SCALE,
  0,
  project(SIDE, CONTACT.front).x - DRIVE_IN_SCALE * CONTACT.front.x,
  0,
  DRIVE_IN_SCALE,
  project(SIDE, CONTACT.rear).y - DRIVE_IN_SCALE * CONTACT.rear.y,
  0,
  0,
  1,
];

/** The right-hand edge of the photo as it drives in. */
export const DRIVE_IN_NOSE = DRIVE_IN_SCALE * PHOTO.w + DRIVE_IN[2];

/** Photo pixel to scene unit when the truck has swung `turn` of the way round. */
export function swingMap(turn: number): Projection {
  return DRIVE_IN.map((from, index) => from + (SIDE[index] - from) * turn);
}

/**
 * A truck seen from the side shows nothing of its front. The cab's front face
 * starts at this x in the photo, and is squeezed toward that line as the truck
 * comes round, as it would be if it were really turning away. FACE_SQUEEZE is
 * the width it keeps, which puts the nose where the drawn truck's nose is.
 */
export const FACE_FROM = 1213;
const FACE_SQUEEZE = 0.5;

/** The same as swingMap, for the part of the photo to the right of FACE_FROM. */
export function faceMap(turn: number): Projection {
  const swing = swingMap(turn);
  const edge = project(swing, { x: FACE_FROM, y: 0 }).x;
  const keep = 1 + (FACE_SQUEEZE - 1) * turn;
  return multiply([keep, 0, edge * (1 - keep), 0, 1, 0, 0, 0, 1], swing);
}

/**
 * The photo column that lands on scene x under `map`. Exact only for a map that keeps the
 * photo's columns upright, which swingMap and faceMap both do once the truck is square-on.
 */
export function photoColumnAt(map: Projection, sceneX: number): number {
  return (sceneX * map[8] - map[2]) / (map[0] - sceneX * map[6]);
}

/** Where a tyre touches the ground `t` of the way through braking. */
export function contactAt(tyre: Tyre, t: number): Point {
  const at = project(swingMap(swingAt(t)), CONTACT[tyre]);
  return { x: at.x + slideAt(t), y: at.y };
}

/**
 * The marks the locked tyres leave. The rear axle has twin tyres, so it leaves
 * twin marks. `dy` is how far below the tyre's contact point the mark is drawn.
 */
export const SKID_TRACKS: readonly { key: string; tyre: Tyre; dy: number; width: number }[] = [
  { key: "front", tyre: "front", dy: 3, width: 15 },
  { key: "rear-outer", tyre: "rear", dy: 5, width: 8 },
  { key: "rear-inner", tyre: "rear", dy: -4, width: 8 },
];

/** One mark, as an SVG path, from where the tyre locked to where it is `upTo` of the way through braking. */
export function skidPath(track: { tyre: Tyre; dy: number }, upTo: number): string {
  const steps = 30;
  let d = "";
  for (let i = 0; i <= steps; i += 1) {
    const at = contactAt(track.tyre, (upTo * i) / steps);
    d += `${i ? "L" : "M"}${at.x.toFixed(1)} ${(at.y + track.dy).toFixed(1)}`;
  }
  return d;
}

/** Tyre smoke rises from just behind these tyres while the truck slides. */
export const SMOKE_TYRES: readonly Tyre[] = ["front", "rear"];
/** Puffs of smoke per tyre. */
export const SMOKE_PUFFS = 9;

