"use client";

import { useEffect, useRef, useState } from "react";
import { PhoneIcon } from "@/components/Header";
import { ScriptLine } from "@/components/ScriptLine";
import { SITE } from "@/lib/site";

/** Things people ask us to haul. */
const TICKER = [
  "Couches",
  "Mattresses",
  "Fridges",
  "Hot tubs",
  "Pianos",
  "Sheds",
  "Decks",
  "Yard debris",
  "Drywall",
  "Concrete",
  "Roofing",
  "Trampolines",
  "Tires",
  "Office furniture",
  "Storage units",
  "Garages",
  "Whole estates",
];

const STATS = [
  { value: "5.0 ★", label: "193 Google reviews" },
  { value: "24/7", label: "Open day and night" },
  { value: "Free", label: "Estimates" },
];

/** The time-lapse, cut wide for computers and tall for phones. Each loops without a jump. */
const VIDEO = "/videos/construction-hero";
const WIDE = "(min-width: 48rem)";

/**
 * The top of the home page: the construction clean-up time-lapse, edge to edge,
 * with the header lying over it. A still of the first frame shows until the
 * video runs, and stays for anyone who has asked their device for less motion.
 */
/** Three trips by the truck, as [center x, center y, radius]. Each one leaves two tire tracks. */
const TRIPS = [
  [1590, -150, 610],
  [1980, -560, 1190],
  [330, 800, 900],
];

/** Faint tire tracks that curve in from the top right and fade out before the middle of the video. Small screens push them over, clear of the logo and words. */
function TireTracks() {
  return (
    <svg viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMin slice" fill="none" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full overflow-visible max-lg:translate-x-[45%] max-sm:translate-x-[90%]">
      <linearGradient id="track-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="520">
        <stop stopColor="#e3d7ad" stopOpacity="0.24" />
        <stop offset="0.5" stopColor="#e3d7ad" stopOpacity="0.15" />
        <stop offset="1" stopColor="#e3d7ad" stopOpacity="0" />
      </linearGradient>
      <g stroke="url(#track-fade)" strokeWidth="11" strokeDasharray="6 8">
        {TRIPS.flatMap(([cx, cy, r]) =>
          // Two tires, each with two rows of tread. The second row is set half a step ahead.
          [0, 118].flatMap((tire) =>
            [0, 14].map((row) => <circle key={`${cx}-${tire}-${row}`} cx={cx} cy={cy} r={r + tire + row} strokeDashoffset={row / 2} />),
          ),
        )}
      </g>
    </svg>
  );
}

export function HomeHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.src = `${VIDEO}-${window.matchMedia(WIDE).matches ? "wide" : "tall"}.mp4`;
    video.play().catch(() => {
      // Blocked, as in a phone's battery saver: the still stays up.
    });
  }, []);

  function togglePaused() {
    const video = videoRef.current;
    if (paused) video?.play().catch(() => {});
    else video?.pause();
    setPaused(!paused);
  }

  return (
    <section
      data-photo-top=""
      className="relative isolate -mt-[88px] flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-charcoal text-white lg:min-h-svh"
    >
      <picture>
        <source media={WIDE} srcSet={`${VIDEO}-wide.webp`} />
        <img src={`${VIDEO}-tall.webp`} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover md:object-[50%_22%]" />
      </picture>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 -z-20 h-full w-full object-cover md:object-[50%_22%]"
      />
      <div className="hero-tint absolute inset-0 -z-10" aria-hidden="true" />

      <p
        aria-hidden="true"
        className="absolute left-5 top-1/2 hidden -translate-y-1/2 rotate-180 text-[0.6875rem] font-semibold tracking-[0.35em] text-white/70 [writing-mode:vertical-rl] xl:block"
      >
        VETERAN OWNED · BOTHELL, WASHINGTON
      </p>

      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-4 pb-5 pt-24 sm:px-6 sm:pb-8 sm:pt-28 xl:px-24">
        <ScriptLine className="hero-rise text-3xl text-sand sm:text-4xl lg:text-5xl">We Haul the Ruff Stuff</ScriptLine>
        <h1 className="mt-3 font-display text-[clamp(2.875rem,13.2vw,4.5rem)] leading-[0.98] sm:text-7xl lg:text-8xl xl:text-[7rem]">
          <span className="-mb-[0.12em] block overflow-hidden pb-[0.22em]">
            <span className="hero-line block">Junk Removal</span>
          </span>{" "}
          <span className="block">
            <span className="inline-block overflow-hidden pb-[0.22em] align-top">
              <span className="hero-line block whitespace-pre [animation-delay:120ms]">in </span>
            </span>
            <span className="relative inline-block align-top">
              <span className="block overflow-hidden pb-[0.22em]">
                <span className="hero-line block text-sand [animation-delay:120ms]">Bothell</span>
              </span>
              <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-0 left-0 h-[0.2em] w-[94%] overflow-visible">
                <path d="M4 12C60 4 120 3 170 7s86 5 126-1" pathLength={1} className="hero-underline" fill="none" stroke="#c8642f" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>
          </span>
          {" "}
          <span className="hero-line mt-1 block text-[0.42em] leading-tight text-white/90 [animation-delay:200ms]">&amp; Snohomish County</span>
        </h1>
        <p className="hero-rise mt-3 max-w-xl text-lg leading-7 text-white/90 [animation-delay:350ms] sm:text-xl sm:leading-8">
          Veteran-owned and family-run.{" "}
          <strong className="font-bold text-white">We do the heavy lifting, you reclaim your space.</strong>
        </p>
        <div className="hero-rise mt-6 flex flex-col gap-3 [animation-delay:480ms] sm:mt-7 sm:flex-row">
          <a
            href="#estimate"
            className="btn-orange btn-shine inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-8 text-lg font-bold"
          >
            See my price
            <span aria-hidden="true">→</span>
          </a>
          {/* A phone already has "Call Now" fixed to the bottom of its screen. */}
          <a
            href={`tel:${SITE.phoneTel}`}
            className="hidden min-h-14 items-center justify-center gap-3 rounded-full border border-white/45 bg-white/10 px-8 text-lg font-bold backdrop-blur-sm transition-colors hover:bg-white/20 sm:inline-flex"
          >
            <PhoneIcon />
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[90rem] items-end justify-between gap-4 px-4 pb-5 sm:px-6 xl:px-24">
        <dl className="flex gap-5 sm:gap-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-0.5 text-xs leading-4 text-white/80 sm:text-sm">{stat.label}</dt>
              <dd className="font-display text-xl sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex shrink-0 items-center gap-3">
          <a href="#estimate" className="hidden items-center gap-3 text-xs font-bold tracking-[0.2em] md:flex">
            SCROLL TO THE TRUCK
            <span aria-hidden="true" className="hero-nudge flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-lg">
              ↓
            </span>
          </a>
          <button
            type="button"
            onClick={togglePaused}
            aria-label={paused ? "Play the background video" : "Pause the background video"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 transition-colors hover:bg-white/15 motion-reduce:hidden"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden="true" focusable="false">
              {paused ? <path d="M4 2.500v11l9-5.500z" /> : <path d="M3.500 2.500h3v11h-3zM9.500 2.500h3v11h-3z" />}
            </svg>
          </button>
        </div>
      </div>

      <div className="overflow-hidden border-t border-white/15 bg-charcoal/55 py-3">
        <p className="sr-only">We haul {TICKER.join(", ").toLowerCase()} and more.</p>
        <div aria-hidden="true" className="hero-ticker flex w-max" style={{ animationPlayState: paused ? "paused" : "running" }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0">
              {TICKER.map((item) => (
                <li key={item} className="flex items-center whitespace-nowrap text-sm font-bold sm:text-base">
                  {item}
                  <span className="mx-5 text-sand">✦</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
