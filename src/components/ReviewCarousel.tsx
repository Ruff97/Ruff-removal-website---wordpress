"use client";

import { useEffect, useState } from "react";
import { REVIEWS } from "@/lib/site";

const ROTATE_MS = 6000;

// One review at a time, cycling automatically. Pauses while hovered or focused
// so people can finish reading; dots let them jump to any review.
export function ReviewCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), ROTATE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  const review = REVIEWS[index];

  return (
    <div
      className="mt-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative mx-auto max-w-3xl">
        <blockquote
          key={review.name}
          className="animate-[review-in_500ms_ease-out] rounded-3xl border-2 border-charcoal bg-cream p-6 shadow-[6px_6px_0_#141413] sm:p-8"
          aria-live="polite"
        >
          <p className="text-lg text-rust" aria-label="5 stars">★★★★★</p>
          <p className="mt-3 text-base leading-7 text-ink/85 sm:text-lg sm:leading-8">
            “<HighlightedText text={review.text} highlights={review.highlights} />”
          </p>
          <footer className="mt-5 text-sm font-bold text-charcoal">
            {review.name}
            <span className="font-normal text-ink/60"> · Google review · {review.date}</span>
          </footer>
        </blockquote>
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setIndex((index - 1 + REVIEWS.length) % REVIEWS.length)}
          className="h-9 w-9 rounded-full border-2 border-charcoal bg-cream font-bold"
          aria-label="Previous review"
        >
          ‹
        </button>
        {REVIEWS.map((r, i) => (
          <button
            key={r.name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show review from ${r.name}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-rust" : "w-2.5 bg-charcoal/30"}`}
          />
        ))}
        <button
          type="button"
          onClick={() => setIndex((index + 1) % REVIEWS.length)}
          className="h-9 w-9 rounded-full border-2 border-charcoal bg-cream font-bold"
          aria-label="Next review"
        >
          ›
        </button>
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
          <strong
            key={index}
            className="rounded-sm bg-sand px-0.5 font-bold text-charcoal [box-decoration-break:clone]"
          >
            {part.value}
          </strong>
        ) : (
          <span key={index}>{part.value}</span>
        ),
      )}
    </>
  );
}
