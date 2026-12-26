"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: readonly { q: string; a: string; link?: { href: string; label: string } }[];
}) {
  const [open, setOpen] = useState(-1);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q} className="rounded-[20px] bg-white">
            <button
              type="button"
              className="flex min-h-18 w-full items-center justify-between gap-4 rounded-[20px] px-5 py-4 text-left text-base font-bold text-charcoal sm:px-6 sm:text-lg"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              {item.q}
              <svg
                viewBox="0 0 20 20"
                className={`h-5 w-5 shrink-0 text-rust transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.200"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.500 7.500l5.500 5 5.500-5" />
              </svg>
            </button>
            {expanded ? (
              <p className="max-w-3xl px-5 pb-5 text-base leading-7 text-ink/75 sm:px-6">
                {item.a}
                {item.link ? (
                  <>
                    {" "}
                    <a href={item.link.href} className="font-bold text-rust underline">
                      {item.link.label} →
                    </a>
                  </>
                ) : null}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
