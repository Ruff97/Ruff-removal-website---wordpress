import Link from "next/link";
import { BUTTON_PILL, SOFT_CARD } from "@/components/pricing-module/brand";
import { CITIES, MORE_AREAS, NEARBY_CITIES, SERVICES } from "@/lib/site";

const CARD = `reveal flex flex-col p-6 sm:p-8 ${SOFT_CARD}`;
const TITLE = "font-display text-2xl text-charcoal";
const ROW = "flex min-h-11 items-center border-b border-charcoal/10 py-2 font-semibold text-rust hover:underline";

// Internal links for a city page: core services, the pricing estimator,
// nearby city pages, and neighborhoods that point back to this city.
export function CityLinks({ slug, city }: { slug: string; city: string }) {
  const nearby = (NEARBY_CITIES[slug] ?? [])
    .map((s) => CITIES.find((c) => c.slug === s))
    .filter((c): c is (typeof CITIES)[number] => Boolean(c));
  const self = CITIES.find((c) => c.slug === slug);
  const neighborhoods = self ? MORE_AREAS.filter((a) => a.href === self.href) : [];

  return (
    <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
      <div className={CARD}>
        <h2 className={TITLE}>Junk removal services in {city}</h2>
        <ul className="mt-4">
          {SERVICES.map((service) => (
            <li key={service.href}>
              <Link href={service.href} className={ROW}>
                {service.title} in {city}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className={CARD}>
        <h2 className={TITLE}>What will it cost in {city}?</h2>
        <p className="mt-3 leading-7 text-ink/75">
          Tap your items into our dump truck estimator and see a price in seconds. Single items
          start at $125.
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-6">
          <Link href="/pricing/#estimate" className={`btn-shine ${BUTTON_PILL}`}>
            Open the price estimator
          </Link>
          <Link href="/pricing/" className="flex min-h-11 items-center justify-center font-bold text-rust hover:underline">
            See full pricing
          </Link>
        </div>
      </div>

      <div className={CARD}>
        <h2 className={TITLE}>Nearby cities we serve</h2>
        <ul className="mt-4 grid grid-cols-2 gap-x-4">
          {nearby.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className={`h-full ${ROW}`}>
                {c.name} junk removal
              </Link>
            </li>
          ))}
        </ul>
        {neighborhoods.length > 0 ? (
          <p className="mt-4 text-sm leading-6 text-ink/75">
            Also serving {city}-area neighborhoods: {neighborhoods.map((n) => n.name).join(", ")}.
          </p>
        ) : null}
        <Link href="/service-areas/" className="mt-auto flex min-h-11 items-center pt-4 font-bold text-rust hover:underline">
          All service areas
        </Link>
      </div>
    </div>
  );
}
