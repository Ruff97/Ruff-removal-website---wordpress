"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GOOGLE_G } from "@/components/SocialLinks";
import { SOFT_CARD } from "@/components/pricing-module/brand";
import { REVIEWS } from "@/lib/site";

const ROTATE_MS = 7000;

/** How the row is laid out right now: one card's step in pixels, and how many cards fit. */
function measure(row: HTMLElement) {
  const [first, second] = row.children as unknown as HTMLElement[];
  const step = second.offsetLeft - first.offsetLeft;
  const perPage = Math.max(1, Math.floor((row.clientWidth + 1) / step));
  return { step, perPage, pages: Math.ceil(REVIEWS.length / perPage) };
}

/**
 * Google reviews in a row that swipes sideways: four across on a computer, one
 * on a phone. The row moves along by itself, waits while someone points at it
 * or tabs into it, and stops for good once they swipe or press anything.
 */
export function ReviewCarousel() {
  const rowRef = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [opened, setOpened] = useState<readonly string[]>([]);

  const sync = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    const { step, perPage, pages } = measure(row);
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2;
    setPages(pages);
    setPage(atEnd ? pages - 1 : Math.floor(Math.round(row.scrollLeft / step) / perPage));
  }, []);

  function goTo(next: number) {
    const row = rowRef.current;
    if (!row) return;
    const { step, perPage } = measure(row);
    row.scrollTo({ left: next * perPage * step });
  }

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const watcher = new ResizeObserver(sync);
    watcher.observe(row);
    return () => watcher.disconnect();
  }, [sync]);

  useEffect(() => {
    if (waiting || stopped || pages < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => goTo((page + 1) % pages), ROTATE_MS);
    return () => clearTimeout(timer);
  }, [waiting, stopped, page, pages]);

  return (
    <div
      onMouseEnter={() => setWaiting(true)}
      onMouseLeave={() => setWaiting(false)}
      onFocus={() => setWaiting(true)}
      onBlur={() => setWaiting(false)}
      onPointerDown={() => setStopped(true)}
    >
      {/* The padding leaves room for the cards' shadows, which the row would cut off. */}
      <ul
        ref={rowRef}
        onScroll={sync}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-6 pt-3 [scrollbar-width:none] motion-safe:scroll-smooth lg:gap-6"
      >
        {REVIEWS.map((review) => {
          const open = opened.includes(review.name);
          return (
            <li
              key={review.name}
              className={`${SOFT_CARD} flex w-[calc(100%-2rem)] shrink-0 snap-start flex-col p-6 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/3)] xl:w-[calc((100%-4.5rem)/4)]`}
            >
              <svg viewBox="0 0 28 22" className="h-6 w-7 text-rust/45" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 2h9v11c0 4-2.500 7-7 7v-4c2 0 3-1 3-3H2zM16 2h9v11c0 4-2.500 7-7 7v-4c2 0 3-1 3-3h-5z" />
              </svg>
              <blockquote className="mt-3 text-base leading-7 text-ink/75">
                <p className={open ? "" : "line-clamp-4"}>
                  “<HighlightedText text={review.text} highlights={review.highlights} />”
                </p>
              </blockquote>
              <button
                type="button"
                aria-expanded={open}
                aria-label={`${open ? "Show less" : "Read more"} of the review from ${review.name}`}
                onClick={() => setOpened(open ? opened.filter((name) => name !== review.name) : [...opened, review.name])}
                className="-ml-2 inline-flex min-h-11 items-center self-start rounded-lg px-2 text-sm font-bold text-rust hover:underline"
              >
                {open ? "Show less" : "Read more"}
              </button>
              <div className="mt-auto flex items-end justify-between gap-3 pt-2">
                <div>
                  <p role="img" aria-label="5 out of 5 stars" className="text-lg leading-none tracking-[0.15em] text-[#f0a90a]">
                    ★★★★★
                  </p>
                  <p className="mt-2 font-bold text-charcoal">{review.name}</p>
                  <p className="text-sm text-ink/65">{review.date}</p>
                </div>
                <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" role="img" aria-label="Google review">
                  {GOOGLE_G.map((path) => (
                    <path key={path.fill} d={path.d} fill={path.fill} />
                  ))}
                </svg>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="flex h-11 items-center justify-center">
        {Array.from({ length: pages }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              setStopped(true);
              goTo(i);
            }}
            aria-label={`Show reviews, page ${i + 1} of ${pages}`}
            aria-current={i === page}
            className="group flex h-11 w-7 items-center justify-center"
          >
            <span className={`h-3 w-3 rounded-full transition-colors ${i === page ? "bg-rust" : "bg-charcoal/20 group-hover:bg-charcoal/40"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

function HighlightedText({ text, highlights }: { text: string; highlights: readonly string[] }) {
  const parts: { value: string; strong: boolean }[] = [];
  let rest = text;
  while (rest.length > 0) {
    let best = -1;
    let match = "";
    for (const phrase of highlights) {
      const at = rest.indexOf(phrase);
      if (at !== -1 && (best === -1 || at < best)) {
        best = at;
        match = phrase;
      }
    }
    if (best === -1) {
      parts.push({ value: rest, strong: false });
      break;
    }
    if (best > 0) parts.push({ value: rest.slice(0, best), strong: false });
    parts.push({ value: match, strong: true });
    rest = rest.slice(best + match.length);
  }
  return (
    <>
      {parts.map((part, index) =>
        part.strong ? (
          <strong key={index} className="font-bold text-charcoal">
            {part.value}
          </strong>
        ) : (
          <span key={index}>{part.value}</span>
        ),
      )}
    </>
  );
}
