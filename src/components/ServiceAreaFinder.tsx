"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CITIES } from "@/lib/site";

export function ServiceAreaFinder() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return CITIES;
    return CITIES.filter((city) => {
      return (
        city.name.toLowerCase().includes(needle) ||
        city.county.toLowerCase().includes(needle) ||
        city.zips.some((zip) => zip.includes(needle))
      );
    });
  }, [query]);

  return (
    <section id="service-area-finder" className="border-2 border-charcoal bg-khaki p-4 shadow-[8px_8px_0_#141413] sm:p-6">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-rust">
        26 cities across Snohomish & King County
      </p>
      <h2 className="mt-1 font-display text-3xl text-charcoal sm:text-4xl">
        Find your city
      </h2>
      <label className="mt-5 block text-sm font-bold uppercase tracking-wide text-charcoal">
        Search by city or ZIP
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Bothell or 98011"
          className="mt-2 w-full border-2 border-charcoal bg-cream px-3 py-3 text-base font-normal normal-case tracking-normal"
        />
      </label>
      <p className="mt-3 text-sm text-ink/70">
        {results.length} {results.length === 1 ? "city" : "cities"} match.
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((city) => (
          <li key={city.href}>
            <Link
              href={city.href}
              className="block border-2 border-charcoal bg-cream px-4 py-3 hover:bg-sand"
            >
              <span className="block font-bold text-charcoal">{city.name} junk removal</span>
              <span className="mt-1 block text-xs uppercase tracking-wide text-ink/65">
                {city.county} County · {city.zips.join(", ")}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {results.length === 0 ? (
        <p className="mt-4 border-2 border-charcoal bg-cream px-4 py-3 text-sm">
          We may still cover that area. Call and we will check the route.
        </p>
      ) : null}
    </section>
  );
}
