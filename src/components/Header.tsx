"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { FlagBadge } from "@/components/FlagBadge";
import { CITIES, NAV, SERVICES, SITE, SPECIALTY_SERVICES } from "@/lib/site";

const MENUS: Record<string, { href: string; label: string }[]> = {
  "/services/": [
    ...SERVICES.map((service) => ({ href: service.href, label: service.title })),
    ...SPECIALTY_SERVICES,
  ],
  "/service-areas/": CITIES.map((city) => ({ href: city.href, label: city.name })),
};

function onScroll(changed: () => void) {
  window.addEventListener("scroll", changed, { passive: true });
  return () => window.removeEventListener("scroll", changed);
}

/**
 * 88px tall on every page; the page tops slide up under it by that much.
 * It is charcoal, except at the top of a page that opens with a photo or
 * video: there it is see-through (see .site-header in globals.css).
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 24, () => false);

  return (
    <header data-solid={scrolled || open ? "" : undefined} className="site-header sticky top-0 z-40 text-white">
      <div className="mx-auto flex h-[88px] max-w-[90rem] items-center justify-between gap-4 px-4 sm:px-6 xl:px-10">
        <Link href="/" className="shrink-0" onClick={() => { setOpen(false); if (window.location.pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <Image
            src="/images/brand/logo-ruff-dogs.png"
            alt="Ruff Removal Co. logo"
            width={990}
            height={489}
            sizes="140px"
            className="h-[55px] w-auto sm:h-16"
            priority
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-[0.9375rem] font-semibold xl:flex">
          {NAV.map((item) =>
            MENUS[item.href] ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className="flex items-center gap-1 whitespace-nowrap py-2 transition-colors hover:text-sand">
                  {item.label}
                  <span aria-hidden="true" className="text-xs">▾</span>
                </Link>
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul
                    className={`max-h-[70vh] overflow-y-auto rounded-2xl bg-charcoal p-3 shadow-xl ring-1 ring-white/10 ${
                      MENUS[item.href].length > 12 ? "grid w-[34rem] grid-cols-3 gap-x-2" : "w-72"
                    }`}
                  >
                    {MENUS[item.href].map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-white/10 hover:text-sand">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="whitespace-nowrap py-2 transition-colors hover:text-sand">
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="hidden items-center gap-5 xl:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="flex items-center gap-2 whitespace-nowrap py-2 text-[0.9375rem] font-bold transition-colors hover:text-sand"
          >
            <PhoneIcon />
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-orange btn-shine whitespace-nowrap rounded-full px-6 py-3 text-[0.9375rem] font-bold"
          >
            Book Online
          </a>
        </div>
        <button
          type="button"
          className="min-h-11 rounded-full border border-white/40 bg-charcoal/30 px-5 text-sm font-bold xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-88px)] overflow-y-auto border-t border-white/10 bg-charcoal px-4 pb-28 pt-4 xl:hidden"
        >
          <div className="mb-3">
            <FlagBadge />
          </div>
          <nav aria-label="Main" className="flex flex-col text-lg font-semibold">
            {NAV.map((item) =>
              MENUS[item.href] ? (
                <details key={item.href} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-2.5">
                    {item.label}
                    <span aria-hidden="true" className="text-sm transition-transform group-open:rotate-180">▾</span>
                  </summary>
                  <div className="grid grid-cols-2 gap-x-3 pb-2 pl-3 text-base font-normal">
                    <Link href={item.href} className="col-span-2 py-1.5 font-semibold text-sand" onClick={() => setOpen(false)}>
                      All {item.label.toLowerCase()}
                    </Link>
                    {MENUS[item.href].map((link) => (
                      <Link key={link.href} href={link.href} className="py-1.5" onClick={() => setOpen(false)}>
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </details>
              ) : (
                <Link key={item.href} href={item.href} className="py-2.5" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <a href={`tel:${SITE.phoneTel}`} className="btn-orange rounded-full px-4 py-3 text-center font-bold">
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-orange rounded-full px-4 py-3 text-center font-bold"
            >
              Book Online
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M4.2 1.9c.6-.5 1.5-.4 2 .3l1.7 2.4c.4.6.4 1.4-.1 1.9l-1 1.1c.9 1.9 2.4 3.4 4.3 4.3l1.1-1c.5-.5 1.3-.5 1.9-.1l2.4 1.7c.7.5.8 1.4.3 2l-1.1 1.5c-.6.8-1.6 1.2-2.6.9C7.500 15.600 3.300 11.400 1.900 5.800c-.3-1 .1-2 .9-2.600z" />
    </svg>
  );
}
