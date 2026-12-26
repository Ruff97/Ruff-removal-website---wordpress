import Image from "next/image";
import Link from "next/link";
import { ScriptLine } from "@/components/ScriptLine";
import { BUTTON_PILL_QUIET } from "@/components/pricing-module/brand";

export function MeetThePack() {
  return (
    <section>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="reveal overflow-hidden rounded-[20px] shadow-[0_20px_50px_-20px_rgba(20,20,19,0.45)]">
          <Image
            src="/images/about/family.webp"
            alt="Brent and Elyssa with their child, black Lab Rocky, and Vizsla Tunder in the dump truck bed"
            width={900}
            height={1100}
            className="h-[26rem] w-full object-cover object-[50%_60%] sm:h-[32rem] lg:h-[38rem]"
          />
        </div>
        <div>
          <ScriptLine className="text-3xl text-rust sm:text-4xl">Meet the pack</ScriptLine>
          <h2 className="mt-2 font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl">
            Veteran owned. Family operated. <span className="slide-in text-rust">Bothell rooted.</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
            Ruff Removal Co. is a veteran-owned, family-owned, and locally
            operated junk removal company serving Bothell and the greater
            Pacific Northwest. We haul the ruff stuff, then leave the property
            cleaner than we found it.
          </p>
          <p className="mt-4 text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
            Before Ruff Removal, we worked alongside a general contractor on
            demolition and renovation jobs. That background is why we know how to
            take down a shed, gut a room or haul remodel debris safely, and how to
            protect floors, walls and doorways while we work in your home.
          </p>
          <p className="mt-4 text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
            You deal with the owner from the first call to the last sweep. You
            get your price before we start, and we stand behind every job. Paying
            is easy too: we accept just about every form of payment, including all
            major credit and debit cards. Just ask if you need another option.
          </p>
          <Link
            href="/about-us/#our-story"
            className={`mt-7 ${BUTTON_PILL_QUIET}`}
          >
            Read our story
          </Link>
        </div>
      </div>
    </section>
  );
}
