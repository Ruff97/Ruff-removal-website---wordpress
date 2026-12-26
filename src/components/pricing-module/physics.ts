import type MatterNS from "matter-js";
import { ITEM_BY_ID, pieceSize, type ItemId, type LoadPiece } from "@/lib/pricing-module/items";
import { BED, BED_FLOOR_Y, BED_FRONT_X, BED_REAR_X, DUMP_PIVOT, GROUND_Y } from "./geometry";

type MatterLib = typeof MatterNS;

/** One fixed physics step, in milliseconds. */
export const STEP_MS = 1000 / 60;

/** Pieces start falling from about this height when the caller does not say what is in view. */
const DROP_Y = -120;
const WALL = 80;
/** How far above the bed the unseen side walls reach, so nothing falls outside. */
const GUARD_TOP = -4000;
const DUMP_FRICTION = 0.25;

/**
 * Items whose drawing leaves much of its box empty collide as these boxes
 * instead of one full rectangle, so nothing comes to rest on thin air. Each is
 * [x, y, w, h] in the drawing's own units.
 */
const BODY_PARTS: Partial<Record<ItemId, readonly (readonly [number, number, number, number])[]>> = {
  // The deck, and the console with its motor cover at one end.
  treadmill: [
    [0, 84, 145, 27],
    [86, 0, 59, 84],
  ],
};

/** `dx` and `dy` run from the body's centre of mass to the middle of its drawing, with the body upright. */
type Entry = { uid: string; body: MatterNS.Body; w: number; h: number; dx: number; dy: number };
type BedPart = { body: MatterNS.Body; dx: number; dy: number };

export type PieceTransform = { x: number; y: number; angle: number };

/**
 * The truck bed as a small physics world. It knows nothing about React or the
 * screen: pieces go in, positions come out. Everything is in scene units.
 */
export class TruckPhysics {
  private readonly M: MatterLib;
  private readonly engine: MatterNS.Engine;
  private readonly entries = new Map<string, Entry>();
  private readonly bedParts: BedPart[] = [];
  /** Removed while the bed dumps: the tailgate and the unseen walls above the bed. */
  private readonly dumpOpenings: MatterNS.Body[] = [];
  private tilt = 0;
  private shift = 0;
  private open = false;
  private readonly random: () => number;

  constructor(Matter: MatterLib, random: () => number = Math.random) {
    this.M = Matter;
    this.random = random;
    this.engine = Matter.Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
    this.engine.gravity.y = 1.4;

    const { Bodies, Composite } = Matter;
    const fixed = { isStatic: true, friction: 0.5, frictionStatic: 0.6, restitution: 0 };
    const floorTop = BED_FLOOR_Y;
    const wallBottom = floorTop + WALL;

    const floor = Bodies.rectangle(BED.x + BED.w / 2, floorTop + WALL / 2, BED.w + WALL * 2, WALL, fixed);
    const frontWall = Bodies.rectangle(BED_FRONT_X + WALL / 2, (BED.y + wallBottom) / 2, WALL, wallBottom - BED.y, fixed);
    const tailgate = Bodies.rectangle(BED_REAR_X - WALL / 2, (BED.y + wallBottom) / 2, WALL, wallBottom - BED.y, fixed);
    const frontGuard = Bodies.rectangle(BED_FRONT_X + WALL / 2, (GUARD_TOP + BED.y) / 2, WALL, BED.y - GUARD_TOP, fixed);
    const rearGuard = Bodies.rectangle(BED_REAR_X - WALL / 2, (GUARD_TOP + BED.y) / 2, WALL, BED.y - GUARD_TOP, fixed);
    const ground = Bodies.rectangle(0, GROUND_Y + 200, 20000, 400, { ...fixed, friction: 0.9, frictionStatic: 1 });

    for (const body of [floor, frontWall, tailgate]) {
      this.bedParts.push({ body, dx: body.position.x - DUMP_PIVOT.x, dy: body.position.y - DUMP_PIVOT.y });
    }
    this.dumpOpenings.push(tailgate, frontGuard, rearGuard);
    Composite.add(this.engine.world, [floor, frontWall, tailgate, frontGuard, rearGuard, ground]);
  }

  get count(): number {
    return this.entries.size;
  }

  has(uid: string): boolean {
    return this.entries.has(uid);
  }

  /** Drops a piece into the bed from just above `viewTop`, the top edge of what the customer can see. */
  add(piece: LoadPiece, bodyScale = 1, viewTop = DROP_Y): void {
    if (this.entries.has(piece.uid)) return;
    const { Bodies, Body, Composite } = this.M;
    const item = ITEM_BY_ID[piece.itemId];
    const size = pieceSize(piece.itemId, piece.units);
    const w = size.w * bodyScale;
    const h = size.h * bodyScale;
    const options = { friction: 0.55, frictionStatic: 0.9, frictionAir: 0.012, restitution: 0.06, density: 0.0012, sleepThreshold: 45 };
    const x = this.pickDropX(w);
    // Clear of a heap that already reaches out of view, so the piece never starts inside it.
    const y = Math.min(viewTop - 12, this.topY() - 40) - h / 2 - this.random() * 20;
    const box = (cx: number, cy: number, bw: number, bh: number) =>
      Bodies.rectangle(cx, cy, bw, bh, { ...options, chamfer: { radius: Math.min(bw, bh) * 0.1 } });
    const parts = BODY_PARTS[piece.itemId];
    const k = w / item.w;
    const body =
      item.shape === "circle"
        ? Bodies.circle(x, y, w / 2, options)
        : parts
          ? Body.create({
              ...options,
              parts: parts.map(([px, py, pw, ph]) => box(x - w / 2 + (px + pw / 2) * k, y - h / 2 + (py + ph / 2) * k, pw * k, ph * k)),
            })
          : box(x, y, w, h);
    const dx = x - body.position.x;
    const dy = y - body.position.y;
    Body.setAngle(body, (this.random() - 0.5) * 0.5);
    Body.setAngularVelocity(body, (this.random() - 0.5) * 0.04);
    Body.setVelocity(body, { x: (this.random() - 0.5) * 1.5, y: 6 });
    Composite.add(this.engine.world, body);
    this.entries.set(piece.uid, { uid: piece.uid, body, w, h, dx, dy });
  }

  /** Changes the size of a piece where it sits (a hot tub gaining or losing seats). Its lowest point stays put. */
  resize(piece: LoadPiece, bodyScale = 1): void {
    const entry = this.entries.get(piece.uid);
    if (!entry) return;
    const size = pieceSize(piece.itemId, piece.units);
    const w = size.w * bodyScale;
    const h = size.h * bodyScale;
    if (w === entry.w && h === entry.h) return;
    const { Body } = this.M;
    const { body } = entry;
    const angle = body.angle;
    const bottom = body.bounds.max.y;
    // Scaling works along the screen's axes, so the piece is stood upright for it.
    Body.setAngle(body, 0);
    Body.scale(body, w / entry.w, h / entry.h);
    Body.setAngle(body, angle);
    // A bigger piece must not start out inside an end wall.
    const { min, max } = body.bounds;
    const nudge = this.open ? 0 : Math.max(0, BED_REAR_X - min.x) - Math.max(0, max.x - BED_FRONT_X);
    Body.setPosition(body, { x: body.position.x + nudge, y: body.position.y + bottom - max.y });
    entry.w = w;
    entry.h = h;
    this.wakeAll();
  }

  remove(uid: string): void {
    const entry = this.entries.get(uid);
    if (!entry) return;
    this.M.Composite.remove(this.engine.world, entry.body);
    this.entries.delete(uid);
    this.wakeAll();
  }

  clear(): void {
    for (const entry of this.entries.values()) this.M.Composite.remove(this.engine.world, entry.body);
    this.entries.clear();
  }

  /** Opens or closes the back of the bed. Open also removes the unseen side walls. */
  setOpen(open: boolean): void {
    if (open === this.open) return;
    this.open = open;
    const { Composite } = this.M;
    if (open) for (const body of this.dumpOpenings) Composite.remove(this.engine.world, body);
    else Composite.add(this.engine.world, this.dumpOpenings);
    // Sleeping pieces would hang in the air when the bed moves under them.
    this.engine.enableSleeping = !open;
    // A slicker floor while dumping, so the load slides out cleanly.
    for (const part of this.bedParts) part.body.friction = open ? DUMP_FRICTION : 0.5;
    this.wakeAll();
  }

  /**
   * Moves the bed. `tilt` tips it (0 is flat; a positive angle lifts the cab
   * end). `shift` is how far the truck has rolled forward, in scene units.
   */
  setPose(tilt: number, shift = 0): void {
    const { Body } = this.M;
    // matter-js 0.20 takes a third argument here; its published types do not list it yet.
    const setPosition = Body.setPosition as (body: MatterNS.Body, position: MatterNS.Vector, updateVelocity: boolean) => void;
    const setAngle = Body.setAngle as (body: MatterNS.Body, angle: number, updateVelocity: boolean) => void;
    const moving = tilt !== this.tilt || shift !== this.shift;
    this.tilt = tilt;
    this.shift = shift;
    const angle = (-tilt * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    for (const part of this.bedParts) {
      const x = DUMP_PIVOT.x + shift + part.dx * cos - part.dy * sin;
      const y = DUMP_PIVOT.y + part.dx * sin + part.dy * cos;
      // Passing true carries the wall's speed into what it touches, so the load is pushed, not teleported through.
      setPosition(part.body, { x, y }, moving);
      setAngle(part.body, angle, moving);
      if (!moving) {
        Body.setVelocity(part.body, { x: 0, y: 0 });
        Body.setAngularVelocity(part.body, 0);
      }
    }
    if (moving) this.wakeAll();
  }

  /** Call once the bed stops moving, so the walls stop pushing. */
  holdPose(): void {
    this.setPose(this.tilt, this.shift);
  }

  step(): void {
    this.M.Engine.update(this.engine, STEP_MS);
  }

  /** Runs the world forward with nothing shown, until everything rests. */
  settle(maxSteps = 900): number {
    let steps = 0;
    while (steps < maxSteps) {
      this.step();
      steps += 1;
      if (steps > 20 && this.isResting()) break;
    }
    return steps;
  }

  isResting(): boolean {
    for (const entry of this.entries.values()) if (!entry.body.isSleeping) return false;
    return true;
  }

  /** Where the middle of each piece's drawing is, and how far it is turned. */
  forEach(callback: (uid: string, at: PieceTransform) => void): void {
    for (const entry of this.entries.values()) {
      const { position, angle } = entry.body;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      callback(entry.uid, {
        x: position.x + entry.dx * cos - entry.dy * sin,
        y: position.y + entry.dx * sin + entry.dy * cos,
        angle,
      });
    }
  }

  /** How many pieces are still inside or on the bed. */
  countInBed(): number {
    let inside = 0;
    for (const entry of this.entries.values()) if (this.isInBed(entry.body)) inside += 1;
    return inside;
  }

  /** Whether a piece is ahead of the tailgate line and above the floor, measured along the tipped bed. */
  private isInBed(body: MatterNS.Body): boolean {
    const angle = (this.tilt * Math.PI) / 180;
    const dx = body.position.x - (DUMP_PIVOT.x + this.shift);
    const dy = body.position.y - DUMP_PIVOT.y;
    const alongBed = dx * Math.cos(angle) - dy * Math.sin(angle);
    const belowFloor = dx * Math.sin(angle) + dy * Math.cos(angle);
    return alongBed > BED_REAR_X - DUMP_PIVOT.x - 10 && belowFloor < BED_FLOOR_Y - DUMP_PIVOT.y + 10;
  }

  /** The highest point of the load, as a y value (smaller is higher). */
  topY(): number {
    let top = BED_FLOOR_Y;
    for (const entry of this.entries.values()) top = Math.min(top, entry.body.bounds.min.y);
    return top;
  }

  destroy(): void {
    this.M.Engine.clear(this.engine);
    this.entries.clear();
  }

  private wakeAll(): void {
    for (const entry of this.entries.values()) this.M.Sleeping.set(entry.body, false);
  }

  /** Prefers the lowest part of the pile, so the bed fills evenly. */
  private pickDropX(w: number): number {
    const margin = w / 2 + 14;
    const min = BED_REAR_X + margin;
    const max = BED_FRONT_X - margin;
    if (max <= min) return (BED_REAR_X + BED_FRONT_X) / 2;
    let best = min + this.random() * (max - min);
    let bestTop = -Infinity;
    for (let i = 0; i < 6; i += 1) {
      const x = min + this.random() * (max - min);
      let top = BED_FLOOR_Y;
      for (const entry of this.entries.values()) {
        const { bounds } = entry.body;
        if (bounds.max.x > x - w / 2 && bounds.min.x < x + w / 2) top = Math.min(top, bounds.min.y);
      }
      // A little noise keeps the pile from looking machine-packed.
      const score = top + this.random() * 30;
      if (score > bestTop) {
        bestTop = score;
        best = x;
      }
    }
    return best;
  }
}
