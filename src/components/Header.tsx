"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-pine/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/brand/logo.webp"
            alt="Ruff Removal Co. logo"
            width={168}
            height={74}
            className="h-12 w-auto"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-pine lg:flex">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-clay">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="rounded-full bg-clay px-4 py-2 text-sm font-semibold text-white hover:bg-clay-dark"
          >
            {SITE.phoneDisplay}
          </a>
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-pine/20 px-4 py-2 text-sm font-semibold text-pine hover:bg-white"
          >
            Book Online
          </a>
        </div>
        <button
          type="button"
          className="rounded-md border border-pine/20 px-3 py-2 text-sm font-semibold text-pine lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-pine/10 bg-cream px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3 text-base font-medium text-pine">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="rounded-full bg-clay px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Call {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-pine/20 px-4 py-3 text-center text-sm font-semibold text-pine"
            >
              Book Online
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
