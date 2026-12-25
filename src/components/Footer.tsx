import Image from "next/image";
import Link from "next/link";
import { FlagBadge } from "@/components/FlagBadge";
import { SplatterBand } from "@/components/SplatterBand";
import { SocialLinks } from "@/components/SocialLinks";
import { CITIES, NAV, SERVICES, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-auto bg-charcoal pb-24 text-cream lg:pb-0">
      <SplatterBand />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <span className="inline-flex bg-khaki px-2 py-1">
            <Image
              src="/images/brand/logo.webp"
              alt="Ruff Removal Co."
              width={168}
              height={74}
              className="h-14 w-auto"
            />
          </span>
          <p className="mt-4 font-display text-2xl text-sand">We Haul the Ruff Stuff</p>
          <div className="mt-3">
            <FlagBadge />
          </div>
          <p className="mt-3 text-sm leading-6 text-cream/80">
            Veteran-owned and family operated in Bothell, WA. U.S. Air Force
            veteran Brent Rodgers. Licensed and insured. Open 24/7.
          </p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-sand">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-orange-hot">
                Call or text {SITE.phoneDisplay}
              </a>
            </li>
            <li className="text-cream/70">Owner answers the phone</li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-orange-hot">
                {SITE.email}
              </a>
            </li>
            <li>{SITE.hours}</li>
            <li>Credit and debit cards via Stripe</li>
          </ul>
          <SocialLinks />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-sand">
            Pages
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-1 hover:text-orange-hot">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-sand">
            Services
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICES.map((service) => (
              <li key={service.href}>
                <Link href={service.href} className="inline-block py-1 hover:text-orange-hot">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <p className="text-xs font-bold uppercase tracking-wide text-sand">
            Service areas
          </p>
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-2 text-sm text-cream/80">
            {CITIES.map((city) => (
              <Link key={city.href} href={city.href} className="inline-block py-1 hover:text-orange-hot">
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
