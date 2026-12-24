"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FlagBadge } from "@/components/FlagBadge";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-charcoal bg-charcoal text-cream">
      <div className="splatter-band h-2 w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="inline-flex bg-khaki px-2 py-1">
            <Image
              src="/images/brand/logo.webp"
              alt="Ruff Removal Co. logo"
              width={168}
              height={74}
              className="h-11 w-auto"
              priority
            />
          </span>
        </Link>
        <nav className="hidden items-center gap-4 text-xs font-semibold uppercase tracking-wide text-khaki xl:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap hover:text-orange-hot">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="btn-orange whitespace-nowrap px-3 py-2 text-sm font-bold uppercase tracking-wide"
          >
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap border-2 border-khaki px-3 py-2 text-sm font-bold uppercase tracking-wide text-khaki hover:bg-white/10"
          >
            Book Online
          </a>
        </div>
        <button
          type="button"
          className="border-2 border-khaki px-3 py-2 text-sm font-bold uppercase tracking-wide text-khaki xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-khaki/20 bg-ink px-4 py-4 xl:hidden">
          <div className="mb-3">
            <FlagBadge />
          </div>
          <nav className="flex flex-col gap-3 text-base font-semibold uppercase tracking-wide text-khaki">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="btn-orange px-4 py-3 text-center text-sm font-bold uppercase tracking-wide"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-khaki px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-khaki"
            >
              Book Online
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
