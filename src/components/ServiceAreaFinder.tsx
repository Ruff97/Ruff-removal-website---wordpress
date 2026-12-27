"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EYEBROW, FIELD, LABEL, SOFT_CARD } from "@/components/pricing-module/brand";
import { CITIES, MORE_AREAS } from "@/lib/site";

type Area = { name: string; label: string; county: string; zips: readonly string[]; href: string };

const MAIN: Area[] = CITIES.map((city) => ({
  name: city.name,
  label: `${city.name} junk removal`,
  county: city.county,
  zips: city.zips,
  href: city.href,
}));

const TOWNS: Area[] = MORE_AREAS.filter((area) => area.kind !== "Neighborhood").map((area) => ({
  name: area.name,
  label: `${area.name} junk removal`,
  county: area.county,
  zips: area.zips,
  href: area.href,
}));

const NEIGHBORHOODS: Area[] = MORE_AREAS.filter((area) => area.kind === "Neighborhood").map((area) => ({
  name: area.name,
  label: area.name,
  county: area.county,
  zips: area.zips,
  href: area.href,
}));

const CITY_COUNT = MAIN.length + TOWNS.length;

// Shown before anyone searches; every other city page is still a real,
// indexable page, reached by search, the sitemap and nearby-city links.
const FEATURED = ["Bothell", "Kenmore", "Woodinville", "Mill Creek", "Lynnwood", "Kirkland", "Brier", "Maltby"];

function matches(area: Area, needle: string) {
  return (
    area.name.toLowerCase().includes(needle) ||
    area.county.toLowerCase().includes(needle) ||
    area.zips.some((zip) => zip.includes(needle))
  );
}

export function ServiceAreaFinder() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();

  const cities = useMemo(
    () =>
      needle
        ? [...MAIN, ...TOWNS].filter((area) => matches(area, needle))
        : MAIN.filter((area) => FEATURED.includes(area.name)),
    [needle],
  );
  const neighborhoods = useMemo(
    () => (needle ? NEIGHBORHOODS.filter((area) => matches(area, needle)) : []),
    [needle],
  );
  const total = cities.length + neighborhoods.length;

  return (
    <section id="service-area-finder">
      <p className={`text-balance text-center ${EYEBROW}`}>
        {CITY_COUNT} cities + {NEIGHBORHOODS.length} neighborhoods across Snohomish & King County
      </p>
      <h2 className="mt-2 text-center font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl">
        Find your <span className="slide-in text-rust">city</span>
      </h2>
      <div className={`mx-auto mt-10 max-w-5xl p-5 sm:p-8 ${SOFT_CARD}`}>
        <label className={LABEL}>
          Search by city, neighborhood or ZIP
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Bothell, Martha Lake or 98011"
            className={`${FIELD} min-h-14 font-normal`}
          />
        </label>
        <p className="mt-3 text-sm text-ink/70">
          {needle
            ? `${total} ${total === 1 ? "area" : "areas"} match.`
            : "Our home base is below. Search to find your town."}
        </p>

        {cities.length > 0 ? (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <li key={city.name}>
                <Link href={city.href} className="block h-full rounded-xl border-2 border-transparent bg-white px-4 py-3 hover:border-rust">
                  <span className="block font-bold text-charcoal">{city.label}</span>
                  <span className="mt-1 block text-sm text-ink/65">
                    {city.county} County · {city.zips.join(", ")}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        {neighborhoods.length > 0 ? (
          <>
            <p className="mt-6 text-sm font-bold text-charcoal">
              Neighborhoods we serve
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {neighborhoods.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    className="inline-block rounded-full border-2 border-transparent bg-white px-4 py-2 text-sm font-semibold text-charcoal hover:border-rust"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {total === 0 ? (
          <p className="mt-4 rounded-xl bg-white px-4 py-3 text-sm">
            We may still cover that area. Call and we will check the route.
          </p>
        ) : null}
      </div>
    </section>
  );
}
