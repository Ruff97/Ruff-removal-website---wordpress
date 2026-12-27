import type { LoadPiece } from "@/lib/pricing-module/items";
import {
  BED,
  DUMP_PIVOT,
  GROUND_Y,
  PHOTO_SRC,
  PHOTO_WHEEL_R,
  PHOTO_WHEELS,
  PIECE_SCALE,
  REAR_WHEEL,
  WHEEL_R,
} from "./geometry";
import {
  type Projection,
  ARRIVE_SPEED,
  BRAKE_MS,
  DRIVE_IN_NOSE,
  DRIVE_IN_SCALE,
  SKID_LENGTH,
  SKID_TRACKS,
  SMOKE_PUFFS,
  SMOKE_TYRES,
  contactAt,
  cssMatrix,
  faceMap,
  multiply,
  photoColumnAt,
  shiftBy,
  skidPath,
  slideAt,
  swingAt,
  swingMap,
  turnAbout,
  viewOf,
} from "./driftStop";
import { STEP_MS, TruckPhysics } from "./physics";

export type ScenePhase = "loading" | "arriving" | "zooming" | "ready" | "dumping";

/** What the React layers need to redraw: bed angle, tailgate angle, side panel opacity. */
export type TruckPose = { tilt: number; gate: number; panel: number };

type Rect = { x: number; y: number; w: number; h: number };

/** Side panel opacity once the bed is see-through: a faint trace of the sign, so the load reads clearly. */
export const PANEL_SEE_THROUGH = 0.04;

const DUMP_TILT = 48;
/** The tailgate hangs plumb from its top hinge as the bed tips. The load shoves it this many degrees further open on its way out. */
const GATE_PUSH = 45;
/** Physics steps the bed takes to tip all the way. */
const DUMP_TILT_STEPS = 64;
/** The truck starts to roll forward after this many steps. */
const DUMP_ROLL_AFTER = 20;
/** Top speed of the truck rolling forward while it dumps, in scene units per step. */
const DUMP_ROLL_SPEED = 7;
/** Stop rolling after this many steps even if something is stuck in the bed. The dump ends about a second later. */
const DUMP_MAX_STEPS = 420;
/** How much of the truck's roll the camera follows. It stays with the pile and lets the truck pull away. */
const DUMP_CAMERA_FOLLOW = 0.06;

/** How far the nose dips under braking, in degrees. */
const BRAKE_DIP = 1.2;
/** How long a puff of tyre smoke lasts, in ms. */
const SMOKE_LIFE = 780;
/** Each puff differs a little from the next: sideways drift, rise and size, in scene units. */
const SMOKE_VARIETY = [
  { drift: -8, rise: 0, size: 0 },
  { drift: 14, rise: 22, size: 16 },
  { drift: -20, rise: 8, size: -8 },
  { drift: 4, rise: 34, size: 22 },
  { drift: -12, rise: 14, size: 6 },
  { drift: 18, rise: 28, size: -4 },
  { drift: -4, rise: 6, size: 14 },
];
/** The wheels keep turning, slower and slower, for this share of the braking time. Then they lock. */
const SPIN_DOWN = 0.3;
/** How fast the rims turn at full speed, in degrees per second. */
const SPIN_RATE = (ARRIVE_SPEED / (PHOTO_WHEEL_R * DRIVE_IN_SCALE)) * (180 / Math.PI);
/** How far the rims turn between two frames at full speed. They are blurred across this much. */
const SPIN_SMEAR = SPIN_RATE / 60;

// The drawn truck takes over from the photo behind a soft edge that crosses the truck from tail to
// nose, so the two are never seen through each other. These are where that edge starts and ends,
// and how wide its soft part is, in scene units.
const SWAP_FROM = 70;
const SWAP_TO = 1700;
const SWAP_SOFT = 70;
// The drawn truck is uncovered this far ahead of the edge, under photo that is still solid, so no gap can open.
const SWAP_LEAD = 8;
// Quick, and at a steady pace: every spot changes over within a frame or two, so nothing is seen doubled.
const SWAP_MS = 330;
/** Left side of that window. It must match the rectangle in Scene.tsx. */
export const SWAP_WINDOW_LEFT = -4000;

const CAMERA_WIDE: Rect = { x: 60, y: -150, w: 1680, h: 1200 };
/** Loading view: the whole truck, tailgate to nose, on its wheels. A taller box shows more sky for pieces to fall through. */
const LOAD_VIEW_LEFT = BED.x - 65;
const LOAD_VIEW_WIDTH = 1490;
const LOAD_VIEW_BOTTOM = GROUND_Y + 40;
const LOAD_VIEW_HEIGHT = { min: 820, max: 1100 };
/** Wide enough for the whole truck (its nose is at x = 1620) with room behind it for the pile. */
const CAMERA_DUMP: Rect = { x: -300, y: -360, w: 1980, h: GROUND_Y + 480 };

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeInOutSine = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
const ramp = (t: number, from: number, to: number) => clamp01((t - from) / (to - from));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpRect = (a: Rect, b: Rect, t: number): Rect => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  w: lerp(a.w, b.w, t),
  h: lerp(a.h, b.h, t),
});

type Tween = { elapsed: number; duration: number; update: (t: number) => void; done: () => void };
type DumpRun = { steps: number; speed: number; cameraFrom: Rect; done: () => void };

export type SceneElements = {
  container: HTMLElement;
  camera: SVGGElement;
  /** Tyre smoke, on its own layer over the photo. */
  smoke: SVGGElement;
  /** The layer that holds the photo of the truck, in two pieces, and the rims that turn. */
  photo: HTMLDivElement;
  /** Tyre marks on the ground. */
  skid: SVGGElement;
  flat: SVGGElement;
  /** The parts of the truck that roll but do not tip. */
  chassis: SVGGElement;
  bedBack: SVGGElement;
  bedFront: SVGGElement;
  items: SVGGElement;
};

export type SceneCallbacks = {
  onPhase: (phase: ScenePhase) => void;
  onPose: (pose: TruckPose) => void;
  /** The load has been tipped out; the owner should now empty its list. */
  onDumped: () => void;
};

/**
 * Runs the scene: the camera, the arrival, the dump, and the physics loop.
 * It writes straight to the SVG nodes it is given. React only redraws the few
 * parts that depend on the bed's pose (the hoist, the tailgate, the side panel).
 */
export class SceneController {
  private readonly el: SceneElements;
  private readonly cb: SceneCallbacks;
  private physics: TruckPhysics | null = null;
  /** The physics library could not be fetched. The estimate still works; nothing is drawn in the bed. */
  private physicsFailed = false;
  private phase: ScenePhase = "loading";
  private pose: TruckPose = { tilt: 0, gate: 0, panel: 1 };
  private camera: Rect = CAMERA_WIDE;
  private shift = 0;
  /** How far the load is holding the tailgate open during a dump, in degrees. */
  private gatePush = 0;
  private photoDx = 0;
  private photoPitch = 0;
  private photoLift = 0;
  /** How far the truck has swung from the photo's three-quarter view (0) to square-on (1). */
  private photoTurn = 0;
  private photoOpacity = 0;
  /** How far the drawn truck has taken over from the photo: 0 not at all, 1 completely. */
  private swap = 1;
  /** How far the photo's rims are turned, and how much they are blurred, in degrees. */
  private photoSpin = 0;
  private photoSmear = 0;
  /** How far through braking the truck is (0 to 1). The tyre marks reach from where it locked up to here. */
  private skidT = 0;
  private skidOpacity = 0;
  /** Milliseconds since the brakes went on, while smoke is in the air. Below zero: no smoke. */
  private smokeClock = -1;
  private flatOpacity = 0;
  private itemsOpacity = 1;

  private pieces: readonly LoadPiece[] = [];
  private readonly nodes = new Map<string, SVGGElement>();
  private readonly wheels: SVGGElement[];
  private readonly photoWheels: SVGGElement[];
  private readonly photoWheelGroup: SVGGElement | null;
  private readonly photoBody: HTMLElement | null;
  private readonly photoFace: HTMLElement | null;
  /** The edge of the window the drawn truck shows through while it takes over from the photo. */
  private readonly swapWindow: SVGRectElement | null;
  private readonly skidMarks: SVGPathElement[];
  private readonly smokePuffs: SVGCircleElement[];
  private readonly tweens = new Set<Tween>();
  private dumpRun: DumpRun | null = null;

  private frame = 0;
  private lastTime = 0;
  private carry = 0;
  private visible = true;
  private destroyed = false;
  /** Bumped to abandon a sequence that is part-way through (skip, unmount). */
  private token = 0;
  private readonly resizeObserver: ResizeObserver;
  private readonly intersectionObserver: IntersectionObserver;
  private readonly reducedMotion: MediaQueryList;

  constructor(elements: SceneElements, callbacks: SceneCallbacks) {
    this.el = elements;
    this.cb = callbacks;
    this.wheels = [...elements.chassis.querySelectorAll<SVGGElement>("[data-pm-wheel]")];
    this.photoWheels = [...elements.photo.querySelectorAll<SVGGElement>("[data-pm-photo-wheel]")];
    this.photoWheelGroup = elements.photo.querySelector<SVGGElement>("[data-pm-photo-wheels]");
    this.photoBody = elements.photo.querySelector<HTMLElement>('[data-pm-photo-part="body"]');
    this.photoFace = elements.photo.querySelector<HTMLElement>('[data-pm-photo-part="face"]');
    this.swapWindow = elements.flat.ownerSVGElement?.querySelector<SVGRectElement>("[data-pm-swap]") ?? null;
    this.skidMarks = [...elements.skid.querySelectorAll<SVGPathElement>("[data-pm-skid]")];
    this.smokePuffs = [...elements.smoke.querySelectorAll<SVGCircleElement>("[data-pm-smoke]")];
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.resizeObserver = new ResizeObserver(() => {
      if (this.phase === "ready" && this.tweens.size === 0) this.camera = this.loadCamera();
      this.draw();
    });
    this.resizeObserver.observe(elements.container);
    this.intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      this.setVisible("onScreen", entry.isIntersecting);
    });
    this.intersectionObserver.observe(elements.container);
    document.addEventListener("visibilitychange", this.onVisibility);
    void this.start();
  }

  // --- public -------------------------------------------------------------

  /** Brings the truck bed in line with the list of pieces. */
  sync(pieces: readonly LoadPiece[]): void {
    this.pieces = pieces;
    if (!this.physics || this.phase === "loading") return;
    if (this.phase === "dumping" && pieces.length > 0) return;
    const physics = this.physics;
    const wanted = new Map(pieces.map((piece) => [piece.uid, piece]));
    for (const [uid, node] of [...this.nodes]) {
      if (!wanted.has(uid)) {
        physics.remove(uid);
        this.nodes.delete(uid);
        this.liftAway(node);
      }
    }
    let added = false;
    for (const node of this.el.items.querySelectorAll<SVGGElement>("[data-uid]")) {
      const uid = node.dataset.uid;
      const piece = uid ? wanted.get(uid) : undefined;
      if (!uid || !piece || this.nodes.get(uid) === node) continue;
      this.nodes.set(uid, node);
      if (physics.has(uid)) {
        // The same piece on a new node: a hot tub whose seat count changed.
        physics.resize(piece, PIECE_SCALE);
      } else {
        physics.add(piece, PIECE_SCALE, this.visibleWorld().y);
        added = true;
      }
    }
    if (pieces.length === 0) this.itemsOpacity = 1;
    if (this.reducedMotion.matches && (added || pieces.length > 0)) physics.settle();
    this.draw();
    this.wake();
  }

  /** A piece taken out of the bed lifts off and fades, so it is plain which one went. */
  private liftAway(node: SVGGElement): void {
    if (this.reducedMotion.matches || !this.visible || this.phase !== "ready") return;
    // React has already taken the piece's own node away. This copy sits beside the list React looks after.
    const copy = node.cloneNode(true) as SVGGElement;
    copy.removeAttribute("data-uid");
    const ghost = document.createElementNS("http://www.w3.org/2000/svg", "g");
    ghost.style.pointerEvents = "none";
    ghost.append(copy);
    this.el.items.after(ghost);
    const fade = ghost.animate(
      [
        { opacity: 1, transform: "translateY(0)" },
        { opacity: 0, transform: "translateY(-70px)" },
      ],
      { duration: 160, easing: "ease-out" },
    );
    fade.onfinish = fade.oncancel = () => ghost.remove();
  }

  skipIntro(): void {
    if (this.phase !== "arriving" && this.phase !== "zooming") return;
    this.token += 1;
    this.finishTweens();
    this.showReady();
  }

  /** Tips the load out, then leaves the truck empty and ready. */
  async dump(): Promise<void> {
    const physics = this.physics;
    if (this.phase !== "ready") return;
    if (!physics) {
      // Without physics nothing was drawn in the bed, so there is only the list to empty.
      this.cb.onDumped();
      return;
    }
    const token = this.token;
    this.setPhase("dumping");

    // Nothing to watch, or nobody watching: empty the bed at once.
    if (this.reducedMotion.matches || physics.count === 0 || !this.visible) {
      this.finishDump();
      return;
    }

    const cameraFrom = this.camera;
    physics.setOpen(true);
    await this.tween(420, (t) => {
      this.camera = lerpRect(cameraFrom, CAMERA_DUMP, easeInOutCubic(t));
    });
    if (token !== this.token) return;

    await new Promise<void>((done) => {
      this.dumpRun = { steps: 0, speed: 0, cameraFrom: CAMERA_DUMP, done };
      this.wake();
    });
    if (token !== this.token) return;

    await this.tween(150, () => undefined);
    if (token !== this.token) return;
    await this.tween(260, (t) => {
      this.itemsOpacity = 1 - t;
    });
    if (token !== this.token) return;

    physics.clear();
    this.nodes.clear();
    physics.setOpen(false);
    this.cb.onDumped();

    // The ground is plain, so sliding the truck and the camera back by the
    // same amount cannot be seen. It puts the truck back where it started.
    this.camera = { ...this.camera, x: this.camera.x - this.shift };
    this.shift = 0;
    const tiltFrom = this.pose.tilt;
    const gateFrom = this.pose.gate;
    const cameraBack = this.camera;
    const loadView = this.loadCamera();
    await this.tween(620, (t) => {
      const eased = easeInOutCubic(t);
      this.setPose({ tilt: tiltFrom * (1 - eased), gate: gateFrom * (1 - eased) });
      physics.setPose(tiltFrom * (1 - eased), 0);
      this.camera = lerpRect(cameraBack, loadView, eased);
    });
    if (token !== this.token) return;
    physics.holdPose();
    this.gatePush = 0;
    // The box may have changed shape while the bed came down.
    this.camera = this.loadCamera();
    this.setPhase("ready");
    this.sync(this.pieces);
  }

  /** Ends a dump at once, wherever it has got to: bed empty, level, and back where the truck started. */
  private finishDump(): void {
    this.token += 1;
    const run = this.dumpRun;
    this.dumpRun = null;
    run?.done();
    this.finishTweens();
    const physics = this.physics;
    if (physics) {
      physics.clear();
      physics.setOpen(false);
      physics.setPose(0, 0);
      physics.holdPose();
    }
    this.nodes.clear();
    this.shift = 0;
    this.gatePush = 0;
    this.camera = this.loadCamera();
    this.setPose({ tilt: 0, gate: 0 });
    this.cb.onDumped();
    this.setPhase("ready");
    this.draw();
  }

  destroy(): void {
    this.destroyed = true;
    this.token += 1;
    cancelAnimationFrame(this.frame);
    this.resizeObserver.disconnect();
    this.intersectionObserver.disconnect();
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.tweens.clear();
    this.dumpRun = null;
    this.physics?.destroy();
    this.physics = null;
  }

  /** The loading view, fitted to the shape of the box the scene sits in. */
  private loadCamera(): Rect {
    const width = this.el.container.clientWidth || 1;
    const height = this.el.container.clientHeight || 1;
    const h = Math.min(LOAD_VIEW_HEIGHT.max, Math.max(LOAD_VIEW_HEIGHT.min, (LOAD_VIEW_WIDTH * height) / width));
    return { x: LOAD_VIEW_LEFT, y: LOAD_VIEW_BOTTOM - h, w: LOAD_VIEW_WIDTH, h };
  }

  // --- sequences ----------------------------------------------------------

  private async start(): Promise<void> {
    const token = this.token;
    // The physics library is the heavy part, so it loads while the truck drives in.
    // If it will not load, even on a second try, the scene opens without it.
    const loadPhysics = import("matter-js")
      .catch(() => import("matter-js"))
      .then(
        (module) => {
          if (!this.destroyed) this.physics = new TruckPhysics(module.default);
        },
        () => {
          this.physicsFailed = true;
        },
      );

    if (this.reducedMotion.matches) {
      // No arrival: show the parked truck now. It opens for loading once the physics is in.
      this.showReady();
      return;
    }

    this.setPhase("arriving");
    this.el.camera.style.visibility = "visible";
    this.camera = CAMERA_WIDE;
    this.draw();
    // A short wait for the photo, so the truck is not invisible while it drives in.
    // If the photo is slow, the customer gets the parked truck straight away instead.
    const photoReady = await this.photoLoaded(1200);
    if (token !== this.token) return;
    if (!photoReady) {
      this.showReady();
      return;
    }
    this.photoOpacity = 1;
    this.swap = 0;
    const view = this.visibleWorld();
    // It starts past the left edge of the window, at least far enough away to get up to speed.
    const windowLeft = view.x - Math.max(0, this.el.container.getBoundingClientRect().left) / view.scale;
    const startDx = Math.min(windowLeft - DRIVE_IN_NOSE - 60, -SKID_LENGTH - 300);
    const brakeDx = -SKID_LENGTH;
    const brakeMs = BRAKE_MS;
    // The wheels turn this much more while they slow to a lock. Counting back from it
    // leaves the rims exactly as the photo shows them once they stop turning.
    const spinLeft = -(SPIN_RATE * (brakeMs / 1000) * SPIN_DOWN) / 2;
    this.photoDx = startDx;
    this.photoTurn = 0;
    this.photoSmear = SPIN_SMEAR;
    this.draw();

    // In fast, at a steady speed, wheels spinning.
    await this.tween(((brakeDx - startDx) / ARRIVE_SPEED) * 1000, (t) => {
      this.photoDx = lerp(startDx, brakeDx, t);
      this.photoSpin = spinLeft + (((this.photoDx - brakeDx) / PHOTO_WHEEL_R) * 180) / Math.PI;
    });
    if (token !== this.token) return;

    // Hard on the brakes: the wheels lock and the truck slides, leaving marks and smoke. As it
    // slides its back end swings round toward us, so it stops with its sign square to the camera.
    this.skidT = 0;
    this.skidOpacity = 1;
    // Smoke keeps rising for a moment after the truck has stopped, so it runs on its own clock.
    const smokeMs = brakeMs + SMOKE_LIFE;
    this.smokeClock = 0;
    void this.tween(smokeMs, (t) => {
      if (token === this.token) this.smokeClock = t < 1 ? t * smokeMs : -1;
    });
    await this.tween(brakeMs, (t) => {
      this.skidT = t;
      this.photoDx = slideAt(t);
      this.photoTurn = swingAt(t);
      const turning = 1 - clamp01(t / SPIN_DOWN);
      this.photoSpin = spinLeft * turning ** 2;
      this.photoSmear = SPIN_SMEAR * turning;
      this.photoPitch = BRAKE_DIP * easeOutCubic(ramp(t, 0, 0.3));
      // The tyres chatter as they drag.
      this.photoLift = 2.5 * Math.sin(t * 46) * (1 - t);
    });
    if (token !== this.token) return;
    this.photoLift = 0;
    // It rocks back onto its springs, and goes on rocking as the camera starts to close in.
    void this.tween(640, (t) => {
      if (token === this.token) this.photoPitch = BRAKE_DIP * Math.exp(-4.5 * t) * Math.cos(10 * t) * (1 - t);
    });
    // Square-on, the photo lies exactly over the drawn truck. The drawing takes over behind an edge
    // that sweeps from tail to nose, both rocking together. A plain fade would show one through the
    // other, and the photo's far-side wheels and underside would hang there like a ghost.
    this.flatOpacity = 1;
    await this.tween(SWAP_MS, (t) => {
      this.swap = t;
      // The last step takes the photo away itself. Left for after the wait, the photo would show whole for one frame.
      if (t >= 1) this.photoOpacity = 0;
    });
    if (token !== this.token) return;
    this.swap = 1;
    this.photoOpacity = 0;

    this.setPhase("zooming");
    const loadView = this.loadCamera();
    await this.tween(1250, (t) => {
      this.camera = lerpRect(CAMERA_WIDE, loadView, easeInOutCubic(t));
      this.skidOpacity = 1 - ramp(t, 0.1, 0.5);
    });
    if (token !== this.token) return;
    await this.tween(650, (t) => this.setPose({ panel: lerp(1, PANEL_SEE_THROUGH, easeOutCubic(t)) }));
    await loadPhysics;
    if (token !== this.token) return;
    this.showReady();
  }

  private showReady(): void {
    this.el.camera.style.visibility = "visible";
    this.camera = this.loadCamera();
    this.photoOpacity = 0;
    this.swap = 1;
    this.photoDx = 0;
    this.photoPitch = 0;
    this.photoLift = 0;
    this.photoTurn = 0;
    this.photoSpin = 0;
    this.photoSmear = 0;
    this.skidOpacity = 0;
    this.smokeClock = -1;
    this.flatOpacity = 1;
    this.shift = 0;
    this.setPose({ tilt: 0, gate: 0, panel: PANEL_SEE_THROUGH });
    if (this.physics || this.physicsFailed) {
      this.setPhase("ready");
      this.sync(this.pieces);
    } else {
      // Shown before the physics library arrived: wait for it, then open up.
      const token = this.token;
      const wait = () => {
        if (this.destroyed || token !== this.token) return;
        if (this.physics || this.physicsFailed) this.showReady();
        else window.setTimeout(wait, 60);
      };
      window.setTimeout(wait, 60);
    }
    this.draw();
  }

  /** True once the truck photo can be drawn, false if that takes longer than `limit` milliseconds. */
  private photoLoaded(limit: number): Promise<boolean> {
    const image = new Image();
    image.src = PHOTO_SRC;
    return Promise.race([
      image.decode().then(
        () => true,
        () => false,
      ),
      new Promise<boolean>((done) => window.setTimeout(() => done(false), limit)),
    ]);
  }

  // --- loop ---------------------------------------------------------------

  private readonly onVisibility = () => this.setVisible("tab", document.visibilityState === "visible");
  private onScreen = true;
  private tabVisible = true;

  private setVisible(which: "onScreen" | "tab", value: boolean): void {
    if (which === "onScreen") this.onScreen = value;
    else this.tabVisible = value;
    const visible = this.onScreen && this.tabVisible;
    if (visible === this.visible) return;
    this.visible = visible;
    if (visible) this.wake();
    else {
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      // The buttons around the scene wait for these to finish, and nothing finishes while frames are paused.
      if (this.phase === "dumping") this.finishDump();
      else this.skipIntro();
    }
  }

  private wake(): void {
    if (this.frame || this.destroyed || !this.visible) return;
    this.lastTime = 0;
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number) => {
    this.frame = 0;
    if (this.destroyed) return;
    // After a pause the first frame only sets the clock, so nothing jumps.
    const delta = this.lastTime ? Math.min(50, now - this.lastTime) : STEP_MS;
    this.lastTime = now;

    for (const tween of [...this.tweens]) {
      tween.elapsed += delta;
      const t = clamp01(tween.elapsed / tween.duration);
      tween.update(t);
      if (t >= 1) {
        this.tweens.delete(tween);
        tween.done();
      }
    }

    const physics = this.physics;
    let physicsBusy = false;
    if (physics && !this.reducedMotion.matches) {
      this.carry += delta;
      let steps = 0;
      while (this.carry >= STEP_MS && steps < 3) {
        this.carry -= STEP_MS;
        steps += 1;
        if (this.dumpRun) this.stepDump(physics, this.dumpRun);
        physics.step();
      }
      if (steps === 3) this.carry = 0;
      physicsBusy = physics.count > 0 && !physics.isResting();
    }

    this.draw();
    if (this.tweens.size > 0 || this.dumpRun || physicsBusy) this.frame = requestAnimationFrame(this.tick);
  };

  /** One step of the dump: tip the bed, roll forward until it is empty. */
  private stepDump(physics: TruckPhysics, run: DumpRun): void {
    run.steps += 1;
    const tilt = DUMP_TILT * easeInOutSine(clamp01(run.steps / DUMP_TILT_STEPS));
    const stillLoaded = physics.countInBed() > 0;
    const target = run.steps > DUMP_ROLL_AFTER && stillLoaded && run.steps < DUMP_MAX_STEPS ? DUMP_ROLL_SPEED : 0;
    // It pulls away gently and brakes harder, so it does not coast on once the bed is empty.
    run.speed += (target - run.speed) * (target ? 0.07 : 0.16);
    if (!target && run.speed < 0.5) run.speed = 0;
    this.shift += run.speed;
    physics.setPose(tilt, this.shift);
    this.gatePush += ((stillLoaded ? GATE_PUSH : 0) - this.gatePush) * 0.1;
    this.setPose({ tilt, gate: tilt + this.gatePush });
    this.camera = { ...run.cameraFrom, x: run.cameraFrom.x + this.shift * DUMP_CAMERA_FOLLOW };
    const emptied = run.steps > DUMP_TILT_STEPS && !stillLoaded && run.speed === 0;
    if (emptied || run.steps >= DUMP_MAX_STEPS + 60) {
      physics.holdPose();
      this.dumpRun = null;
      run.done();
    }
  }

  private tween(duration: number, update: (t: number) => void): Promise<void> {
    return new Promise((done) => {
      this.tweens.add({ elapsed: 0, duration, update, done });
      this.wake();
    });
  }

  private finishTweens(): void {
    for (const tween of [...this.tweens]) {
      this.tweens.delete(tween);
      tween.done();
    }
  }

  // --- drawing ------------------------------------------------------------

  private setPhase(phase: ScenePhase): void {
    if (phase === this.phase) return;
    this.phase = phase;
    this.cb.onPhase(phase);
  }

  private setPose(change: Partial<TruckPose>): void {
    const next = { ...this.pose, ...change };
    if (next.tilt === this.pose.tilt && next.gate === this.pose.gate && next.panel === this.pose.panel) return;
    this.pose = next;
    this.cb.onPose(next);
  }

  /** The part of the scene the container shows, given the camera and the box's shape. */
  private visibleWorld(): Rect & { scale: number } {
    const width = this.el.container.clientWidth || 1;
    const height = this.el.container.clientHeight || 1;
    const scale = Math.min(width / this.camera.w, height / this.camera.h);
    const w = width / scale;
    const h = height / scale;
    return {
      x: this.camera.x + this.camera.w / 2 - w / 2,
      // Any spare height goes above the scene, so the ground stays put.
      y: this.camera.y + this.camera.h - h,
      w,
      h,
      scale,
    };
  }

  /** Places the puffs of tyre smoke: each starts where its tyre was, then rises, spreads and thins out. */
  private drawSmoke(cameraTransform: string): void {
    const smoke = this.el.smoke;
    smoke.style.display = this.smokeClock < 0 ? "none" : "";
    if (this.smokeClock < 0) return;
    smoke.setAttribute("transform", cameraTransform);
    for (const node of this.smokePuffs) {
      const [source, puff] = (node.dataset.pmSmoke ?? "0 0").split(" ").map(Number);
      // Puffs leave the tyre one after another through the slide.
      const born = puff / SMOKE_PUFFS;
      const bornAt = born * BRAKE_MS;
      const age = (this.smokeClock - bornAt) / SMOKE_LIFE;
      if (age <= 0 || age >= 1) {
        node.setAttribute("r", "0");
        continue;
      }
      const from = contactAt(SMOKE_TYRES[source], born);
      const variety = SMOKE_VARIETY[(puff + source * 3) % SMOKE_VARIETY.length];
      const spread = easeOutCubic(age);
      node.setAttribute("cx", (from.x - 40 + variety.drift * spread - 30 * age).toFixed(1));
      node.setAttribute("cy", (from.y - 15 - (58 + variety.rise) * spread).toFixed(1));
      node.setAttribute("r", (30 + (88 + variety.size) * spread).toFixed(1));
      node.setAttribute("opacity", (ramp(age, 0, 0.08) * (1 - age) ** 1.2).toFixed(3));
    }
  }

  /** Turns the rims cut out of the photo. At rest they sit exactly as the photo has them, so they are hidden. */
  private drawPhotoWheels(): void {
    const turning = this.photoOpacity > 0 && (this.photoSpin !== 0 || this.photoSmear !== 0);
    if (this.photoWheelGroup) this.photoWheelGroup.style.display = turning ? "" : "none";
    if (!turning) return;
    for (const node of this.photoWheels) {
      const [index, share] = (node.dataset.pmPhotoWheel ?? "0 0").split(" ").map(Number);
      const wheel = PHOTO_WHEELS[index];
      let angle = this.photoSpin - this.photoSmear * share;
      if (wheel.repeat) {
        // Keep within half a hole-gap either side of the photo's own position.
        const half = wheel.repeat / 2;
        angle = ((((angle + half) % wheel.repeat) + wheel.repeat) % wheel.repeat) - half;
      }
      // Unsquash the rim to a circle, turn it, squash it back.
      node.setAttribute(
        "transform",
        `translate(${wheel.cx} ${wheel.cy}) scale(${wheel.squash} 1) rotate(${angle.toFixed(2)}) scale(${(1 / wheel.squash).toFixed(4)} 1) translate(${-wheel.cx} ${-wheel.cy})`,
      );
    }
  }

  private draw(): void {
    if (this.destroyed) return;
    const { camera, photo, skid, flat, chassis, bedBack, bedFront, items } = this.el;
    const view = this.visibleWorld();
    const cameraTransform = `scale(${view.scale}) translate(${-view.x} ${-view.y})`;
    camera.setAttribute("transform", cameraTransform);

    // Once the drawing has taken over completely the photo is gone, whatever its opacity says.
    const photoShown = this.photoOpacity > 0 && this.swap < 1;
    photo.style.opacity = String(this.photoOpacity);
    photo.style.display = photoShown ? "" : "none";
    if (photoShown && this.photoBody && this.photoFace) {
      // Photo pixel to page pixel: swing the truck round, dip and slide it, then look through the camera.
      const placed = multiply(
        multiply(viewOf(view.scale, view.x, view.y), shiftBy(this.photoDx, this.photoLift)),
        turnAbout(this.photoPitch, REAR_WHEEL.x, GROUND_Y),
      );
      this.photoBody.style.transform = cssMatrix(multiply(placed, swingMap(this.photoTurn)));
      this.photoFace.style.transform = cssMatrix(multiply(placed, faceMap(this.photoTurn)));
    }
    // While the drawing takes over: photo ahead of the edge, fading out across its soft part. The edge
    // is set on each piece of the photo in its own pixels, so it dips and rocks with the truck.
    const swapping = photoShown && this.swap < 1;
    const edge = lerp(SWAP_FROM, SWAP_TO + SWAP_SOFT, this.swap);
    const pieces: [HTMLElement | null, Projection][] = [
      [this.photoBody, swingMap(this.photoTurn)],
      [this.photoFace, faceMap(this.photoTurn)],
    ];
    for (const [piece, map] of pieces) {
      if (!piece) continue;
      if (swapping && this.swap > 0) {
        const from = photoColumnAt(map, edge - SWAP_SOFT).toFixed(1);
        const to = photoColumnAt(map, edge).toFixed(1);
        const mask = `linear-gradient(to right, transparent ${from}px, #000 ${to}px)`;
        piece.style.setProperty("-webkit-mask-image", mask);
        piece.style.setProperty("mask-image", mask);
      } else {
        piece.style.removeProperty("-webkit-mask-image");
        piece.style.removeProperty("mask-image");
      }
    }
    this.drawPhotoWheels();
    this.drawSmoke(cameraTransform);

    skid.style.opacity = String(this.skidOpacity);
    skid.style.display = this.skidOpacity <= 0 ? "none" : "";
    if (this.skidOpacity > 0) {
      this.skidMarks.forEach((mark, index) => mark.setAttribute("d", skidPath(SKID_TRACKS[index], this.skidT)));
    }

    // The drawn truck dips and rocks with the photo while one melts into the other.
    flat.setAttribute("transform", this.photoPitch ? `rotate(${this.photoPitch} ${REAR_WHEEL.x} ${GROUND_Y})` : "");
    flat.style.opacity = String(this.flatOpacity);
    flat.style.display = this.flatOpacity <= 0 ? "none" : "";
    // Until the edge has crossed, the drawn truck shows only behind it.
    if (swapping && this.swapWindow) {
      this.swapWindow.setAttribute("width", (edge + SWAP_LEAD - SWAP_WINDOW_LEFT).toFixed(1));
      flat.setAttribute("clip-path", "url(#pm-swap)");
    } else {
      flat.removeAttribute("clip-path");
    }
    const roll = `translate(${this.shift} 0)`;
    const tip = `${roll} rotate(${-this.pose.tilt} ${DUMP_PIVOT.x} ${DUMP_PIVOT.y})`;
    chassis.setAttribute("transform", roll);
    // Wheels turn by the distance rolled.
    const turn = ((this.shift / WHEEL_R) * 180) / Math.PI;
    for (const wheel of this.wheels) {
      wheel.setAttribute("transform", `rotate(${turn.toFixed(1)} ${wheel.dataset.pmWheel})`);
    }
    bedBack.setAttribute("transform", tip);
    bedFront.setAttribute("transform", tip);
    items.style.opacity = String(this.itemsOpacity);

    this.physics?.forEach((uid, at) => {
      const node = this.nodes.get(uid);
      if (!node) return;
      node.setAttribute("transform", `translate(${at.x.toFixed(2)} ${at.y.toFixed(2)}) rotate(${((at.angle * 180) / Math.PI).toFixed(2)})`);
    });
  }
}
