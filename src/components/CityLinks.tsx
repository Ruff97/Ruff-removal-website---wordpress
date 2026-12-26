import Link from "next/link";
import { CITIES, MORE_AREAS, NEARBY_CITIES, SERVICES } from "@/lib/site";

// Internal links for a city page: core services, the pricing estimator,
// nearby city pages, and neighborhoods that point back to this city.
export function CityLinks({ slug, city }: { slug: string; city: string }) {
  const nearby = (NEARBY_CITIES[slug] ?? [])
    .map((s) => CITIES.find((c) => c.slug === s))
    .filter((c): c is (typeof CITIES)[number] => Boolean(c));
  const self = CITIES.find((c) => c.slug === slug);
  const neighborhoods = self ? MORE_AREAS.filter((a) => a.href === self.href) : [];

  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl border-2 border-charcoal bg-cream p-6">
        <h2 className="font-display text-2xl text-charcoal">Junk removal services in {city}</h2>
        <ul className="mt-4 space-y-2">
          {SERVICES.map((service) => (
            <li key={service.href}>
              <Link href={service.href} className="font-semibold text-rust underline-offset-2 hover:underline">
                {service.title} in {city}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border-2 border-charcoal bg-sand p-6">
        <h2 className="font-display text-2xl text-charcoal">What will it cost in {city}?</h2>
        <p className="mt-3 text-ink/80">
          Tap your items into our dump truck estimator and see a price in seconds. Single items
          start at $125.
        </p>
        <Link
          href="/pricing/#estimate"
          className="btn-orange mt-5 inline-block rounded-full px-5 py-3 text-sm font-bold uppercase tracking-wide"
        >
          Open the price estimator
        </Link>
        <p className="mt-3 text-sm">
          <Link href="/pricing/" className="font-semibold text-rust hover:underline">
            See full pricing
          </Link>
        </p>
      </div>

      <div className="rounded-3xl border-2 border-charcoal bg-cream p-6">
        <h2 className="font-display text-2xl text-charcoal">Nearby cities we serve</h2>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {nearby.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="font-semibold text-rust hover:underline">
                {c.name} junk removal
              </Link>
            </li>
          ))}
        </ul>
        {neighborhoods.length > 0 ? (
          <p className="mt-4 text-sm text-ink/75">
            Also serving {city}-area neighborhoods: {neighborhoods.map((n) => n.name).join(", ")}.
          </p>
        ) : null}
        <p className="mt-4 text-sm">
          <Link href="/service-areas/" className="font-semibold text-rust hover:underline">
            All service areas
          </Link>
        </p>
      </div>
    </div>
  );
}
