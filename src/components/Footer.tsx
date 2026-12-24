import Link from "next/link";
import { CITIES, NAV, SERVICES, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-pine text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-serif text-2xl">{SITE.name}</p>
          <p className="mt-3 text-sm leading-6 text-cream/80">
            Veteran-owned, family-run junk removal based in Bothell, WA. Licensed
            and insured. Open 24 hours, 7 days a week.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sand">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-white">
                Call or text {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
            <li>{SITE.hours}</li>
            <li>Licensed & insured</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sand">
            Pages
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-sand">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICES.map((service) => (
              <li key={service.href}>
                <Link href={service.href} className="hover:text-white">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-sand">
            Service areas
          </p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-sm text-cream/80">
            {CITIES.map((city) => (
              <Link key={city.href} href={city.href} className="hover:text-white">
                {city.name}
              </Link>
            ))}
          </p>
          <p className="mt-6 text-xs text-cream/60">
            © 2026 {SITE.name} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
