"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Panel = { title: string; line: string; href: string; image: string; focus?: string; video?: string };

const PANELS: readonly Panel[] = [
  {
    title: "Property cleanouts",
    line: "One room or the whole house, emptied and swept.",
    href: "/property-cleanouts/",
    image: "/images/gallery/property-before.webp",
  },
  {
    title: "Sheds and decks",
    line: "We take it down, load it up and haul it off.",
    href: "/shed-and-deck-removal/",
    image: "/images/gallery/shed.webp",
  },
  {
    title: "Yard debris",
    line: "Branches, brush and the pile behind the fence.",
    href: "/outdoor-yard-cleanup/",
    image: "/images/gallery/yard.webp",
  },
  {
    title: "Construction debris",
    line: "Lumber, drywall and flooring, off your job site.",
    href: "/construction-debris-removal/",
    image: "/images/gallery/construction-job.jpg",
    focus: "object-[50%_62%]",
    video: "/videos/construction-hero-tall.mp4",
  },
  {
    title: "Light demolition",
    line: "Small tear-outs, with the mess gone the same trip.",
    href: "/demolition-hauling/",
    image: "/images/gallery/demo.webp",
    video: "/videos/demolition-timelapse.mp4",
  },
  {
    title: "Estates and storage",
    line: "Storage units and estates, cleared with care.",
    href: "/estate-cleanouts/",
    image: "/images/gallery/storage-before.webp",
  },
];

/**
 * Six job photos side by side. The one you point at, tab to or tap slides open;
 * press the open one to go to its page. They stack on a phone.
 */
export function ServicePanels() {
  const [active, setActive] = useState(0);
  // Whether the panel under this press was already open when the press began.
  const wasOpen = useRef(false);

  return (
    <ul className="flex h-[600px] flex-col gap-2 md:h-[520px] md:flex-row md:gap-3">
      {PANELS.map((panel, index) => {
        const open = index === active;
        return (
          <li
            key={panel.href}
            className={`min-h-0 min-w-0 basis-0 transition-[flex-grow] duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none ${
              open ? "grow-[4]" : "grow-[0.6] md:grow-[0.8]"
            }`}
          >
            <Link
              href={panel.href}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onPointerDown={() => {
                wasOpen.current = open;
              }}
              onFocus={() => setActive(index)}
              onClick={(event) => {
                // A click with no pointer behind it came from the keyboard or a screen reader: go.
                if (event.detail === 0 || wasOpen.current) return;
                event.preventDefault();
                setActive(index);
              }}
              className="group relative block h-full overflow-hidden rounded-xl bg-charcoal text-white shadow-[0_10px_30px_-10px_rgba(20,20,19,0.45)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-rust md:rounded-[20px]"
            >
              <Image
                src={panel.image}
                alt=""
                fill
                sizes="(min-width: 80rem) 640px, (min-width: 48rem) 55vw, 100vw"
                className={`object-cover transition-transform duration-700 motion-reduce:transition-none ${panel.focus ?? ""} ${open ? "group-hover:scale-110 motion-reduce:group-hover:scale-100" : ""}`}
              />
              {panel.video && open ? <PanelVideo src={panel.video} /> : null}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"
              />
              {/* A closed panel is darker, so its name reads over any photo. */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 bg-charcoal/50 transition-opacity duration-500 motion-reduce:transition-none ${open ? "opacity-0" : "opacity-100"}`}
              />
              <span
                aria-hidden="true"
                className={`absolute inset-0 flex items-center justify-center transition-opacity motion-reduce:transition-none ${open ? "opacity-0 duration-150" : "opacity-100 delay-200 duration-300"}`}
              >
                <span className="whitespace-nowrap text-sm font-bold tracking-wide md:rotate-180 md:text-lg md:[writing-mode:vertical-rl]">
                  {panel.title}
                </span>
              </span>
              <span
                className={`absolute bottom-0 left-0 block w-max max-w-[min(26rem,calc(100vw-2rem))] p-5 transition-opacity motion-reduce:transition-none md:p-7 ${
                  open ? "opacity-100 delay-200 duration-300" : "opacity-0 duration-150"
                }`}
              >
                <span className="block font-display text-2xl md:text-4xl">{panel.title}</span>
                <span className="sr-only">: </span>
                <span className="mt-1.5 block text-base leading-6 text-white/90 md:text-lg md:leading-7">{panel.line}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-sand">
                  See how it works <span aria-hidden="true">→</span>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** The job's time-lapse over its photo. Only fetched once its panel is open and on screen. */
function PanelVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    watcher.observe(video);
    return () => watcher.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      className={`absolute inset-0 h-full w-full object-cover object-[50%_62%] transition-opacity duration-500 ${playing ? "opacity-100" : "opacity-0"}`}
    />
  );
}
