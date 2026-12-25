import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CamoSplatter } from "@/components/CamoSplatter";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FlagBadge } from "@/components/FlagBadge";
import { ItemChecker } from "@/components/ItemChecker";
import { LoadCalculator } from "@/components/LoadCalculator";
import { MeetThePack } from "@/components/MeetThePack";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ServiceAreaFinder } from "@/components/ServiceAreaFinder";
import { ServiceCards } from "@/components/ServiceCards";
import { SplatterBand } from "@/components/SplatterBand";
import { TrustBar } from "@/components/TrustBar";
import { HOME_FAQS, SITE, SPECIALTY_SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Junk Removal in Bothell, WA | Ruff Removal Co",
  description:
    "We haul the Ruff stuff. You reclaim your space. Ruff Removal Co. is veteran and family-owned junk removal in Bothell, WA. Open 24 hours, 7 days a week. Call today!",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-sand text-charcoal">
        <CamoSplatter className="opacity-90" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 lg:grid-cols-[1.1fr_0.9fr] lg:pb-20 lg:pt-16">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <FlagBadge />
              <span className="rounded-full bg-charcoal px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sand">
                Bothell &amp; the North Sound
              </span>
            </div>
            <h1 className="mt-5 font-display text-6xl uppercase leading-[0.9] sm:text-8xl">
              We haul
              <span className="block text-rust">the ruff stuff</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-ink/85">
              Veteran-owned, family-run junk removal. Open 24/7, upfront prices,
              and the owner answers the phone.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${SITE.phoneTel}`}
                className="btn-orange inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold uppercase tracking-wide"
              >
                Call {SITE.phoneDisplay}
              </a>
              <a
                href={`sms:${SITE.phoneTel}`}
                className="inline-flex items-center justify-center rounded-full bg-charcoal px-6 py-3 text-sm font-bold uppercase tracking-wide text-sand"
              >
                Text us a photo
              </a>
              <a
                href="#estimate"
                className="inline-flex items-center justify-center rounded-full border-2 border-charcoal px-6 py-3 text-sm font-bold uppercase tracking-wide"
              >
                Get a price
              </a>
            </div>
            <p className="mt-4 text-sm font-semibold text-ink/75">
              ★★★★★ 5.0 from 193 Google reviews · 10% off for military &amp; first responders
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="overflow-hidden rounded-3xl border-4 border-charcoal shadow-[12px_12px_0_#8c431c]">
              <Image
                src="/images/team/ruff-truck-snow.webp"
                alt="The Ruff Removal Co. wrapped dump truck"
                width={1400}
                height={1866}
                className="h-80 w-full object-cover object-[center_72%] sm:h-[28rem]"
                priority
              />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl bg-charcoal px-4 py-3 text-sand shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-khaki">Same-day pickups</p>
              <p className="font-display text-xl">when there&apos;s a slot</p>
            </div>
          </div>
        </div>
      </section>
      <TrustBar />

      <section className="mx-auto max-w-6xl px-4 pt-12 pb-4">
        <h2 className="font-display text-4xl text-charcoal">Real Google reviews</h2>
        <p className="mt-2 text-ink/70">Rated 5.0 stars from 193 Google reviews.</p>
        <ReviewCarousel />
      </section>

      <MeetThePack />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-center font-display text-4xl text-charcoal">Junk gone in 3 easy steps</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          <li className="flex flex-col rounded-3xl border-2 border-charcoal bg-cream p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rust font-display text-2xl text-cream">1</span>
            <h3 className="mt-4 font-display text-2xl text-charcoal">Reach the owner directly</h3>
            <p className="mt-2 text-ink/80">
              No call centers. Brent picks up the phone, day or night, and when he&apos;s busy on a job our AI receptionist answers so you&apos;re never left hanging. Text a photo of the pile for the
              fastest quote, or grab a time online.
            </p>
            <div className="mt-auto flex flex-col gap-2 pt-5">
              <a href={`tel:${SITE.phoneTel}`} className="rounded-full bg-charcoal px-4 py-3 text-center text-sm font-bold text-sand">
                Call {SITE.phoneDisplay}
              </a>
              <a href={`sms:${SITE.phoneTel}`} className="rounded-full border-2 border-charcoal px-4 py-3 text-center text-sm font-bold text-charcoal">
                Text us a photo
              </a>
              <a href={SITE.bookingUrl} className="rounded-full border-2 border-charcoal px-4 py-3 text-center text-sm font-bold text-charcoal">
                Book online
              </a>
            </div>
          </li>
          <li className="flex flex-col rounded-3xl border-2 border-charcoal bg-cream p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rust font-display text-2xl text-cream">2</span>
            <h3 className="mt-4 font-display text-2xl text-charcoal">Know your price first</h3>
            <p className="mt-2 text-ink/80">
              Tap your items into our truck estimator and see a ballpark in seconds. Single items start at
              $125 and a full 12-ft truck is $825. You get the exact price on-site before we lift a thing.
            </p>
            <div className="mt-auto pt-5">
              <a href="#estimate" className="btn-orange block rounded-full px-4 py-3 text-center text-sm font-bold uppercase tracking-wide">
                Try the estimator
              </a>
            </div>
          </li>
          <li className="flex flex-col rounded-3xl border-2 border-charcoal bg-cream p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rust font-display text-2xl text-cream">3</span>
            <h3 className="mt-4 font-display text-2xl text-charcoal">We haul it, you relax</h3>
            <p className="mt-2 text-ink/80">
              Point to what goes. We do all the lifting from anywhere on the property, including stairs,
              basements and backyards. Usable items get donated, the rest is recycled or disposed of
              properly, and we sweep or blow the space clean before we leave.
            </p>
            <p className="mt-auto pt-5 text-sm font-bold text-charcoal">Same-day pickups when there&apos;s a slot.</p>
          </li>
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <LoadCalculator />
      </section>

      <SplatterBand />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <ItemChecker />
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-2">
          <Image
            src="/images/team/owners-truck.webp"
            alt="Brent and Elyssa of Ruff Removal Co. standing in the dump truck bed"
            width={900}
            height={600}
            className="h-80 w-full border-4 border-charcoal object-cover"
          />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
              About Ruff Removal Co.
            </p>
            <h2 className="mt-3 font-display text-4xl text-charcoal">
              Your local junk removal crew
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/85">
              Ruff Removal Co. is a veteran-owned, family-owned, and locally
              operated junk removal company serving Bothell and the greater
              Pacific Northwest. We haul the ruff stuff, then leave the property
              cleaner than we found it.
            </p>
            <p className="mt-4 text-base leading-7 text-ink/85">
              Before Ruff Removal, we worked alongside a general contractor on
              demolition and renovation jobs. That background is why we know how to
              take down a shed, gut a room or haul remodel debris safely, and how to
              protect floors, walls and doorways while we work in your home.
            </p>
            <p className="mt-4 text-base leading-7 text-ink/85">
              You deal with the owner from the first call to the last sweep. You
              get your price before we start, and we stand behind every job. Paying is easy too: we accept just about
              every form of payment, including all major credit and debit
              cards. Just ask if you need another option.
            </p>
            <Link href="/about-us/#our-story" className="mt-5 inline-block font-bold uppercase tracking-wide text-rust">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-cream">
        <div className="mx-auto max-w-4xl px-4 py-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sand">The Ruff Promise</p>
          <p className="mt-3 text-lg leading-8 text-cream/90">
            You get your price before we lift a thing, with no surprise fees at the end.
                We show up when we say we will, and if anything changes, we call ahead. We
                treat your home like our own, and when the truck is loaded we sweep up
                or run the leaf blower so the space is cleaner than we found it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-rust">
              Our Services
            </p>
            <h2 className="mt-2 font-display text-4xl text-charcoal">
              Junk removal services
            </h2>
            <p className="mt-3 max-w-2xl text-ink/75">
              From a single-item pickup to a full property cleanout. Fast,
              reliable, and hassle-free.
            </p>
          </div>
          <Link href="/services/" className="font-bold uppercase tracking-wide text-rust">
            View all services
          </Link>
        </div>
        <div className="mt-8">
          <ServiceCards />
        </div>
        <p className="mt-6 text-sm text-ink/70">
          Looking for a specific job? See our dedicated pages for{" "}
          {SPECIALTY_SERVICES.map((item, index) => (
            <span key={item.href}>
              <Link href={item.href} className="font-bold text-rust">
                {item.label}
              </Link>
              {index < SPECIALTY_SERVICES.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </section>


      <section className="bg-charcoal text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-[0.9fr_1.1fr]">
          <Image
            src="/images/badges/angi-super-service-2026.jpg"
            alt="Ruff Removal Co. 2026 Angi Super Service Award winner, with the wrapped dump truck in the snow"
            width={1080}
            height={1080}
            className="w-full rounded-3xl border-4 border-sand"
          />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sand">Award winner</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl">2026 Angi Super Service Award</h2>
            <p className="mt-4 text-lg leading-8 text-cream/85">
              Angi gives the Super Service Award to pros who keep earning top ratings from
              real customers. Thank you to our Snohomish &amp; King County neighbors for
              trusting our crew this year.
            </p>
            <ul className="mt-6 grid gap-2 text-sm font-bold uppercase tracking-wide text-sand sm:grid-cols-2">
              <li>★ 5.0 from 193 Google reviews</li>
              <li>★ Licensed &amp; insured · WA Lic. #606171254</li>
              <li>★ Veteran owned &amp; family run</li>
              <li>★ Upfront pricing, no surprises</li>
            </ul>
          </div>
        </div>
      </section>


      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <ServiceAreaFinder />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl text-charcoal">Common questions</h2>
        <p className="mt-2 text-ink/70">Straight answers before you book.</p>
        <div className="mt-6">
          <FaqAccordion items={HOME_FAQS} />
        </div>
        <Link href="/faqs/" className="mt-5 inline-block font-bold uppercase tracking-wide text-rust">
          See all FAQs
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="border-4 border-charcoal bg-charcoal px-6 py-10 text-cream sm:px-10">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sand">
            Open 24/7 · Free estimates
          </p>
          <h2 className="mt-2 font-display text-4xl">Book your removal today</h2>
          <p className="mt-3 max-w-2xl text-cream/85">
            Whether you’re clearing out a home, job site, or business, we handle
            the heavy lifting, loading, and hauling from start to finish.
          </p>
          <div className="mt-6">
            <CtaButtons tone="dark" />
          </div>
          <p className="mt-4 text-sm text-cream/75">
            Prefer a written quote?{" "}
            <Link href="/contact-us/" className="font-bold underline">
              Contact us
            </Link>{" "}
            or email {SITE.email}.
          </p>
        </div>
      </section>
    </>
  );
}

