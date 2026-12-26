"use client";

import { useMemo, useState } from "react";
import { EYEBROW, FIELD, LABEL, SOFT_CARD } from "@/components/pricing-module/brand";
import { HAUL_CATEGORIES, HAUL_ITEMS, SITE } from "@/lib/site";

export function ItemChecker() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof HAUL_CATEGORIES)[number] | null>(null);
  const searching = query.trim().length > 0 || category !== null;

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    // Nothing is listed until someone searches or taps a category.
    if (!needle && !category) return [];
    return HAUL_ITEMS.filter((item) => {
      const matchesCategory = needle ? true : item.category === category;
      const matchesQuery =
        !needle ||
        item.name.toLowerCase().includes(needle) ||
        item.aliases.some((alias) => alias.includes(needle) || needle.includes(alias));
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <section id="can-we-haul-it">
      <p className={`text-center ${EYEBROW}`}>
        Instant item checker
      </p>
      <h2 className="mt-2 text-center font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl">
        Can we <span className="slide-in text-rust">haul it?</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-base leading-7 text-ink/70 sm:text-lg">
        Search or tap a category. If you still are not sure, call {SITE.phoneDisplay}{" "}
        and the owner will tell you straight.
      </p>

      <div className={`mx-auto mt-10 max-w-4xl p-5 sm:p-8 ${SOFT_CARD}`}>
        <label className={LABEL}>
          Search items
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setCategory(null);
            }}
            placeholder="Couch, fridge, hot tub, dirt..."
            className={`${FIELD} min-h-14 font-normal`}
          />
        </label>

        <div className="mt-4 flex flex-wrap gap-2">
          {HAUL_CATEGORIES.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => {
                setQuery("");
                setCategory(category === pill ? null : pill);
              }}
              aria-pressed={category === pill}
              className={`min-h-11 rounded-full border-2 px-4 py-2 text-sm font-bold ${
                category === pill ? "border-charcoal bg-charcoal text-white" : "border-charcoal/15 bg-white text-charcoal hover:border-charcoal"
              }`}
            >
              {pill}
            </button>
          ))}
        </div>

        <ul className="mt-5 grid gap-3 empty:hidden sm:grid-cols-2">
          {results.map((item) => (
            <li
              key={item.name}
              className={`rounded-xl border-2 bg-white px-4 py-3 ${
                item.take ? "border-transparent" : "border-rust"
              }`}
            >
              <p className="font-bold text-charcoal">
                {item.take ? "Yes, we haul it" : "We can’t take this"} · {item.name}
              </p>
              <p className="mt-1 text-sm leading-6 text-ink/75">{item.note}</p>
            </li>
          ))}
        </ul>
        {searching && results.length === 0 ? (
          <p className="mt-5 rounded-xl bg-white px-4 py-3 text-sm">
            No match yet. Call {SITE.phoneDisplay} and we will tell you if we can
            haul it.
          </p>
        ) : null}
      </div>
    </section>
  );
}
