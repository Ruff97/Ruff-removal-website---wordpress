import Image from "next/image";
import Link from "next/link";

export function MeetThePack() {
  return (
    <section className="bg-charcoal text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 lg:grid-cols-2">
        <div className="overflow-hidden border-4 border-sand">
          <Image
            src="/images/about/family.webp"
            alt="Brent and Elyssa with their child, black Lab Rocky, and Vizsla Tunder in the dump truck bed"
            width={900}
            height={1100}
            className="h-[28rem] w-full object-cover"
          />
        </div>
        <div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-sand">
            Meet the pack
          </p>
          <h2 className="mt-2 font-display text-4xl text-sand sm:text-5xl">
            Veteran owned. Family operated. Bothell rooted.
          </h2>
          <p className="mt-4 text-base leading-7 text-cream/90">
            Ruff Removal Co. is a veteran-owned, family-owned, and locally
            operated junk removal company serving Bothell and the greater
            Pacific Northwest. We haul the ruff stuff, then leave the property
            cleaner than we found it.
          </p>
          <p className="mt-4 text-base leading-7 text-cream/90">
            Before Ruff Removal, we worked alongside a general contractor on
            demolition and renovation jobs. That background is why we know how to
            take down a shed, gut a room or haul remodel debris safely, and how to
            protect floors, walls and doorways while we work in your home.
          </p>
          <p className="mt-4 text-base leading-7 text-cream/90">
            You deal with the owner from the first call to the last sweep. You
            get your price before we start, and we stand behind every job. Paying
            is easy too: we accept just about every form of payment, including all
            major credit and debit cards. Just ask if you need another option.
          </p>
          <Link
            href="/about-us/#our-story"
            className="mt-6 inline-block border-2 border-sand px-4 py-2 text-sm font-bold uppercase tracking-wide text-sand hover:bg-white/10"
          >
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
