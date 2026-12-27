"use client";

import { memo, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { preload } from "react-dom";
import { ITEM_BY_ID, pieceSize, type LoadPiece } from "@/lib/pricing-module/items";
import { ItemGlyph } from "./art";
import { FOCUS_RING } from "./brand";
import { FACE_FROM, SKID_TRACKS, SMOKE_PUFFS, SMOKE_TYRES, contactAt } from "./driftStop";
import { PHOTO, PHOTO_SRC, PHOTO_WHEELS, PIECE_SCALE, WRAP_SRC } from "./geometry";
import { SWAP_WINDOW_LEFT, SceneController, type ScenePhase, type TruckPose } from "./sceneController";
import {
  BedBackLayer,
  BedFrontLayer,
  CabLayer,
  ChassisLayer,
  HoistLayer,
  TailgateLayer,
  TruckShadow,
} from "./TruckArt";

export type SceneHandle = { dump: () => void; skipIntro: () => void };

export type SceneProps = {
  pieces: readonly LoadPiece[];
  onPhase: (phase: ScenePhase) => void;
  /** The load has been tipped out: empty the list. */
  onDumped: () => void;
  /** A piece in the bed was tapped. Leave out where the load should not change from here. */
  onRemovePiece?: (uid: string) => void;
  /** The arrival was skipped from the keyboard, so the button that had focus is gone. */
  onSkipFocus?: () => void;
  /** Shows "Start over" on the scene. Leave out where the load should not be emptied from here. */
  onStartOver?: () => void;
  /** The scene is on screen as the page opens, so its photo is fetched first. */
  inFirstView?: boolean;
  ref?: Ref<SceneHandle>;
  className?: string;
};

/** Share of the scene that must be on screen before the truck drives in. */
const START_SHARE = 0.6;

const START_POSE: TruckPose = { tilt: 0, gate: 0, panel: 1 };

// These never change, so they sit out the redraws a moving bed causes.
const Shadow = memo(TruckShadow);
const Chassis = memo(ChassisLayer);
const Cab = memo(CabLayer);
const BedBack = memo(BedBackLayer);

/** Each spinning rim is drawn this many times, a little apart, which blurs it the way a camera would. */
const SPIN_COPIES = [0, 1, 2];

const ovalPath = (o: { cx: number; cy: number; rx: number; ry: number }) =>
  `M${o.cx - o.rx} ${o.cy}a${o.rx} ${o.ry} 0 1 0 ${2 * o.rx} 0a${o.rx} ${o.ry} 0 1 0 ${-2 * o.rx} 0Z`;

function PhotoImage() {
  return <image href={PHOTO_SRC} x={PHOTO.x} y={PHOTO.y} width={PHOTO.w} height={PHOTO.h} />;
}

const PHOTO_VIEW = `${PHOTO.x} ${PHOTO.y} ${PHOTO.w} ${PHOTO.h}`;
/** The photo is shown in two pieces that meet at the corner of the cab. They overlap by a pixel so no gap shows. */
const PHOTO_BODY_BOX = { width: PHOTO.w, height: PHOTO.h, clipPath: `inset(0 ${PHOTO.w - FACE_FROM}px 0 0)` } as const;
const PHOTO_FACE_BOX = { width: PHOTO.w, height: PHOTO.h, clipPath: `inset(0 0 0 ${FACE_FROM - 1}px)` } as const;

/** The photo of the truck, with its two rims cut out again on top so the controller can turn them. */
const PhotoTruck = memo(function PhotoTruck() {
  return (
    <>
      <PhotoImage />
      <g data-pm-photo-wheels="" style={{ display: "none" }}>
        <defs>
          {PHOTO_WHEELS.map((wheel) => (
            <clipPath key={wheel.key} id={`pm-photo-wheel-${wheel.key}`}>
              <path clipRule="evenodd" d={ovalPath(wheel.outer) + (wheel.inner ? ovalPath(wheel.inner) : "")} />
            </clipPath>
          ))}
          {PHOTO_WHEELS.map((wheel) =>
            wheel.within ? (
              <clipPath key={wheel.key} id={`pm-photo-wheel-${wheel.key}-within`}>
                <path d={ovalPath(wheel.within)} />
              </clipPath>
            ) : null,
          )}
        </defs>
        {PHOTO_WHEELS.map((wheel, index) => (
          <g key={wheel.key} clipPath={wheel.within ? `url(#pm-photo-wheel-${wheel.key}-within)` : undefined}>
            <g clipPath={`url(#pm-photo-wheel-${wheel.key})`}>
              {SPIN_COPIES.map((copy) => (
                // Opacity 1, 1/2, 1/3 stacks into an even mix of the copies.
                <g key={copy} data-pm-photo-wheel={`${index} ${copy / SPIN_COPIES.length}`} opacity={1 / (copy + 1)}>
                  <PhotoImage />
                </g>
              ))}
            </g>
          </g>
        ))}
      </g>
    </>
  );
});

/** Soft puffs of tyre smoke. The controller places, grows and fades each one. */
const TyreSmoke = memo(function TyreSmoke() {
  return (
    <>
      <defs>
        <radialGradient id="pm-smoke">
          <stop offset="0" stopColor="#a8a39a" stopOpacity="0.8" />
          <stop offset="0.45" stopColor="#b9b4ab" stopOpacity="0.5" />
          <stop offset="1" stopColor="#c9c5bd" stopOpacity="0" />
        </radialGradient>
      </defs>
      {SMOKE_TYRES.flatMap((_, source) =>
        Array.from({ length: SMOKE_PUFFS }, (_, puff) => (
          <circle key={`${source}-${puff}`} data-pm-smoke={`${source} ${puff}`} r={0} fill="url(#pm-smoke)" />
        )),
      )}
    </>
  );
});

/** Tyre marks left on the ground when the truck brakes. The controller sets where each starts and ends. */
const SkidMarks = memo(function SkidMarks() {
  return (
    <>
      <defs>
        {/* Each mark starts faint where the tyre first locked. */}
        {SMOKE_TYRES.map((tyre) => {
          const from = contactAt(tyre, 0).x;
          return (
            <linearGradient key={tyre} id={`pm-skid-${tyre}`} gradientUnits="userSpaceOnUse" x1={from} x2={from + 180}>
              <stop offset="0" stopColor="#1b1b1b" stopOpacity="0" />
              <stop offset="1" stopColor="#1b1b1b" stopOpacity="0.85" />
            </linearGradient>
          );
        })}
      </defs>
      {SKID_TRACKS.map((track, index) => (
        <path
          key={track.key}
          data-pm-skid={index}
          fill="none"
          stroke={`url(#pm-skid-${track.tyre})`}
          strokeWidth={track.width}
          strokeLinecap="round"
        />
      ))}
    </>
  );
});

/** The pieces in the bed. The controller moves each outer group every frame. */
const ItemsLayer = memo(function ItemsLayer({
  pieces,
  onRemovePiece,
}: {
  pieces: readonly LoadPiece[];
  onRemovePiece?: (uid: string) => void;
}) {
  return (
    <>
      {pieces.map((piece) => {
        const item = ITEM_BY_ID[piece.itemId];
        const scale = (pieceSize(piece.itemId, piece.units).w / item.w) * PIECE_SCALE;
        return (
          <g
            key={`${piece.uid}:${piece.units}`}
            data-uid={piece.uid}
            transform="translate(-99999 0)"
            className={`pm-piece [--cut:var(--cream)] ${onRemovePiece ? "cursor-pointer" : ""}`}
            onClick={onRemovePiece ? () => onRemovePiece(piece.uid) : undefined}
          >
            <g transform={`scale(${scale}) translate(${-item.w / 2} ${-item.h / 2})`}>
              <ItemGlyph id={piece.itemId} />
            </g>
          </g>
        );
      })}
    </>
  );
});

export function Scene({ pieces, onPhase, onDumped, onRemovePiece, onSkipFocus, onStartOver, inFirstView = false, ref, className }: SceneProps) {
  // The arrival opens on the photo, so it is fetched ahead of the page's other images.
  if (inFirstView) {
    preload(PHOTO_SRC, { as: "image", fetchPriority: "high" });
    preload(WRAP_SRC, { as: "image" });
  }

  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<SVGGElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const skidRef = useRef<SVGGElement>(null);
  const smokeRef = useRef<SVGGElement>(null);
  const flatRef = useRef<SVGGElement>(null);
  const chassisRef = useRef<SVGGElement>(null);
  const bedBackRef = useRef<SVGGElement>(null);
  const bedFrontRef = useRef<SVGGElement>(null);
  const itemsRef = useRef<SVGGElement>(null);
  const controllerRef = useRef<SceneController | null>(null);
  const beginRef = useRef<(() => void) | null>(null);
  const callbacksRef = useRef({ onPhase, onDumped });
  const [pose, setPose] = useState<TruckPose>(START_POSE);
  const [phase, setPhase] = useState<ScenePhase>("loading");

  useEffect(() => {
    callbacksRef.current = { onPhase, onDumped };
  });

  useEffect(() => {
    const container = containerRef.current;
    const camera = cameraRef.current;
    const photo = photoRef.current;
    const skid = skidRef.current;
    const smoke = smokeRef.current;
    const flat = flatRef.current;
    const chassis = chassisRef.current;
    const bedBack = bedBackRef.current;
    const bedFront = bedFrontRef.current;
    const items = itemsRef.current;
    if (!container || !camera || !photo || !skid || !smoke || !flat || !chassis || !bedBack || !bedFront || !items) return;
    // The truck waits to drive in until most of the scene is on screen, so further
    // down a page the arrival is not over before anyone has scrolled to it.
    const begin = () => {
      if (controllerRef.current) return;
      watcher.disconnect();
      controllerRef.current = new SceneController(
        { container, camera, photo, skid, smoke, flat, chassis, bedBack, bedFront, items },
        {
          onPhase: (next) => {
            setPhase(next);
            callbacksRef.current.onPhase(next);
          },
          onPose: setPose,
          onDumped: () => callbacksRef.current.onDumped(),
        },
      );
    };
    const watcher = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (entry.intersectionRatio >= START_SHARE || entry.boundingClientRect.top < 0) begin();
      },
      { threshold: [0, START_SHARE] },
    );
    watcher.observe(container);
    beginRef.current = begin;
    return () => {
      watcher.disconnect();
      controllerRef.current?.destroy();
      controllerRef.current = null;
      beginRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.sync(pieces);
  }, [pieces, phase]);

  useImperativeHandle(
    ref,
    () => ({
      dump: () => void controllerRef.current?.dump(),
      skipIntro: () => {
        beginRef.current?.();
        controllerRef.current?.skipIntro();
      },
    }),
    [],
  );

  const arriving = phase === "arriving" || phase === "zooming";
  const empty = pieces.length === 0;
  const resetOff = empty || phase !== "ready";

  return (
    <div
      ref={containerRef}
      // Nothing frames the truck. It is only cut off above and below, so it can drive in from the edge of the window.
      className={`relative [clip-path:inset(0_-100vw)] ${className ?? ""}`}
    >
      <svg
        className="absolute inset-0 h-full w-full select-none overflow-visible"
        role="img"
        aria-label="A Ruff Removal Co. truck. Its bed shows the items you have picked."
      >
        <defs>
          {/* The window the drawn truck shows through while it takes over from the photo. The controller sets its width. */}
          <clipPath id="pm-swap">
            <rect data-pm-swap x={SWAP_WINDOW_LEFT} y={-4000} width={0} height={8000} />
          </clipPath>
        </defs>
        <g ref={cameraRef} style={{ visibility: "hidden" }}>
          <g ref={skidRef} style={{ display: "none" }}>
            <SkidMarks />
          </g>
          <g ref={flatRef} style={{ display: "none" }}>
            <g ref={chassisRef}>
              <Shadow />
              <Chassis />
              <Cab />
              <HoistLayer tilt={pose.tilt} />
            </g>
            <g ref={bedBackRef}>
              <BedBack />
              {/* While it dumps, the open tailgate hangs behind the load, not across it. */}
              {phase === "dumping" ? <TailgateLayer gate={pose.gate} /> : null}
            </g>
            <g ref={itemsRef}>
              <ItemsLayer pieces={pieces} onRemovePiece={onRemovePiece} />
            </g>
            <g ref={bedFrontRef} style={{ pointerEvents: "none" }}>
              <BedFrontLayer panelOpacity={pose.panel} />
              {phase === "dumping" ? null : <TailgateLayer gate={pose.gate} />}
            </g>
          </g>
        </g>
      </svg>
      {/*
        The photo of the truck, on its own layer so the controller can turn it: as the truck
        brakes it swings from the three-quarter view it was shot in to square-on (driftStop.ts).
        Its front face is a separate piece, squeezed away as the truck comes round.
      */}
      <div ref={photoRef} aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ display: "none" }}>
        <div data-pm-photo-part="face" className="absolute left-0 top-0 origin-top-left" style={PHOTO_FACE_BOX}>
          <svg className="block" width={PHOTO.w} height={PHOTO.h} viewBox={PHOTO_VIEW}>
            <PhotoImage />
          </svg>
        </div>
        <div data-pm-photo-part="body" className="absolute left-0 top-0 origin-top-left" style={PHOTO_BODY_BOX}>
          <svg className="block" width={PHOTO.w} height={PHOTO.h} viewBox={PHOTO_VIEW}>
            <PhotoTruck />
          </svg>
        </div>
      </div>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <g ref={smokeRef} style={{ display: "none" }}>
          <TyreSmoke />
        </g>
      </svg>
      {arriving ? (
        <button
          type="button"
          aria-label="Skip the truck arriving"
          onClick={(event) => {
            controllerRef.current?.skipIntro();
            // A click with no pointer behind it came from the keyboard or a screen reader.
            if (event.detail === 0) onSkipFocus?.();
          }}
          className={`absolute right-4 top-2 lg:right-0 inline-flex min-h-11 items-center rounded-full border border-charcoal/25 bg-white px-4 py-2 text-sm font-bold text-charcoal hover:border-charcoal ${FOCUS_RING}`}
        >
          Skip
        </button>
      ) : null}
      {/* Stays in place while the truck is empty or dumping, so keyboard focus is not lost: hidden then unless focused. */}
      {onStartOver && (phase === "ready" || phase === "dumping") ? (
        <button
          type="button"
          aria-disabled={resetOff || undefined}
          onClick={() => {
            if (!resetOff) onStartOver();
          }}
          className={`absolute left-4 top-2 lg:left-0 inline-flex h-9 items-center gap-1.5 rounded-full border border-charcoal/25 bg-white px-3 text-xs font-bold text-charcoal transition-opacity before:absolute before:-inset-1.5 before:content-[''] motion-reduce:transition-none sm:h-10 sm:px-3.5 sm:text-[0.8125rem] ${FOCUS_RING} ${
            empty
              ? "pointer-events-none opacity-0 focus-visible:opacity-60"
              : resetOff
                ? "cursor-not-allowed opacity-60"
                : "hover:border-charcoal active:bg-cream"
          }`}
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" focusable="false">
            <path
              d="M3 8a5 5 0 1 0 1.6-3.7M3 2.5v3h3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Start over
        </button>
      ) : null}
    </div>
  );
}
