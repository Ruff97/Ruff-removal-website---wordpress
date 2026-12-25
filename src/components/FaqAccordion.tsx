"use client";

import { useState } from "react";

export function FaqAccordion({
  items,
}: {
  items: readonly { q: string; a: string; link?: { href: string; label: string } }[];
}) {
  const [open, setOpen] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q} className="border-2 border-charcoal bg-cream">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-bold text-charcoal"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? -1 : index)}
            >
              {item.q}
              <span aria-hidden="true" className="font-display text-2xl text-rust">
                {expanded ? "–" : "+"}
              </span>
            </button>
            {expanded ? (
              <p className="border-t-2 border-charcoal px-4 py-3 text-sm leading-6 text-ink/85">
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
