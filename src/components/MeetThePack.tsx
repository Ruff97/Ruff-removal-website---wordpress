import Image from "next/image";
import Link from "next/link";
import { FlagBadge } from "@/components/FlagBadge";

export function MeetThePack() {
  return (
    <section className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 lg:grid-cols-2">
        <div className="overflow-hidden border-4 border-sand">
          <Image
            src="/images/about/family.webp"
            alt="Brent and Elyssa with their child, black Lab Rocky, and Vizsla Thunder in the dump truck bed"
            width={900}
            height={1100}
            className="h-[28rem] w-full object-cover"
          />
        </div>
        <div>
          <FlagBadge />
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-sand">
            Meet the pack
          </p>
          <h2 className="mt-2 font-display text-4xl text-sand sm:text-5xl">
            Veteran owned. Family operated. Bothell rooted.
          </h2>
          <p className="mt-4 text-base leading-7 text-cream/90">
            Ruff Removal Co. is run by U.S. Air Force veteran Brent Rodgers and
            his wife Elyssa. The name is a nod to their black Lab Rocky and their
            Vizsla Thunder, and to the ruff jobs most people would rather not touch.
          </p>
          <p className="mt-4 text-base leading-7 text-cream/90">
            When you call, the owner answers the phone. We show up, haul the
            load, and leave the property cleaner than we found it.
          </p>
          <Link
            href="/about-us/"
            className="mt-6 inline-block border-2 border-sand px-4 py-2 text-sm font-bold uppercase tracking-wide text-sand hover:bg-white/10"
          >
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
