"use client";

import { useMemo, useState } from "react";
import { HAUL_CATEGORIES, HAUL_ITEMS, SITE } from "@/lib/site";

export function ItemChecker() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof HAUL_CATEGORIES)[number] | "All">(
    "All",
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return HAUL_ITEMS.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        !needle ||
        item.name.toLowerCase().includes(needle) ||
        item.aliases.some((alias) => alias.includes(needle) || needle.includes(alias));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section id="can-we-haul-it" className="border-2 border-charcoal bg-cream p-4 shadow-[8px_8px_0_#141413] sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-rust">
        Instant item checker
      </p>
      <h2 className="mt-1 font-display text-3xl text-charcoal sm:text-4xl">
        Can we haul it?
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-ink/80">
        Search or tap a category. If you still are not sure, call {SITE.phoneDisplay}{" "}
        and the owner will tell you straight.
      </p>

      <label className="mt-5 block text-sm font-bold uppercase tracking-wide text-charcoal">
        Search items
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Couch, fridge, hot tub, dirt..."
          className="mt-2 w-full border-2 border-charcoal bg-paper px-3 py-3 text-base font-normal normal-case tracking-normal"
        />
      </label>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["All", ...HAUL_CATEGORIES] as const).map((pill) => (
          <button
            key={pill}
            type="button"
            onClick={() => setCategory(pill)}
            aria-pressed={category === pill}
            className={`min-h-11 border-2 border-charcoal px-3 py-2 text-xs font-bold uppercase tracking-wide ${
              category === pill ? "bg-charcoal text-sand" : "bg-khaki text-charcoal"
            }`}
          >
            {pill}
          </button>
        ))}
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {results.map((item) => (
          <li
            key={item.name}
            className={`border-2 px-4 py-3 ${
              item.take ? "border-charcoal bg-paper" : "border-rust bg-sand"
            }`}
          >
            <p className="font-bold text-charcoal">
              {item.take ? "Yes, we haul it" : "We can’t take this"} · {item.name}
            </p>
            <p className="mt-1 text-sm leading-6 text-ink/75">{item.note}</p>
          </li>
        ))}
      </ul>
      {results.length === 0 ? (
        <p className="mt-5 border-2 border-charcoal bg-sand px-4 py-3 text-sm">
          No match yet. Call {SITE.phoneDisplay} and we will tell you if we can
          haul it.
        </p>
      ) : null}
    </section>
  );
}
