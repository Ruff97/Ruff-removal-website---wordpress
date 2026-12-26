import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HomeHero } from "@/components/HomeHero";
import { ItemChecker } from "@/components/ItemChecker";
import { MeetThePack } from "@/components/MeetThePack";
import { PricingModule } from "@/components/pricing-module/PricingModule";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ScriptLine } from "@/components/ScriptLine";
import { ServicePanels } from "@/components/ServicePanels";
import { TrustBar } from "@/components/TrustBar";
import { BUTTON_PILL, BUTTON_PILL_DARK, BUTTON_PILL_QUIET, EYEBROW, SOFT_CARD } from "@/components/pricing-module/brand";
import { CITIES, HOME_FAQS, MORE_AREAS, SITE, SPECIALTY_SERVICES } from "@/lib/site";

const HEADING = "text-center font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl";

const ARROW_LINK = "inline-flex min-h-11 items-center gap-2 text-lg font-bold text-rust hover:underline";

/** A tile for every city and town. The few without a page of their own go to the nearest one that has. */
const TOWNS = [...CITIES, ...MORE_AREAS.filter((area) => area.kind !== "Neighborhood")].sort((a, b) => a.name.localeCompare(b.name));

const STATS = [
  { label: "Google rating", value: "5.0 ★" },
  { label: "Google reviews", value: "193" },
  { label: "Cities we serve", value: String(TOWNS.length) },
];

const AWARD_POINTS = [
  "5.0 from 193 Google reviews",
  "Licensed & insured · WA Lic. #606171254",
  "Veteran owned & family run",
  "Upfront pricing, no surprises",
];

export const metadata: Metadata = {
  title: "Junk Removal in Bothell, WA | Ruff Removal Co",
  description:
    "We haul the Ruff stuff. You reclaim your space. Ruff Removal Co. is veteran and family-owned junk removal in Bothell, WA. Open 24 hours, 7 days a week. Call today!",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Cut off at the sides only, so the truck can drive in from the edge of the window. */}
      <section id="estimate" className="-scroll-mt-2 overflow-x-clip bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 lg:pt-14">
          <PricingModule />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 lg:pb-24">
          <h2 className={HEADING}>
            From one couch to the <span className="slide-in text-rust">whole house.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-base leading-7 text-ink/70 sm:text-lg">
            Sheds, garages, yards and job sites. Pick the job that looks like yours.
          </p>
          <div className="reveal mt-10">
            <ServicePanels />
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-balance text-center text-sm leading-6 text-ink/70">
            Looking for something else? See{" "}
            {SPECIALTY_SERVICES.map((item) => (
              <span key={item.href}>
                <Link href={item.href} className="font-bold text-rust hover:underline">
                  {item.label.toLowerCase()}
                </Link>
                ,{" "}
              </span>
            ))}
            or{" "}
            <Link href="/services/" className="font-bold text-rust hover:underline">
              all of our services
            </Link>
            .
          </p>
        </div>
      </section>

      <TrustBar />

      <section className="curve-left">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <h2 className={HEADING}>
            Real Google <span className="slide-in text-rust">reviews</span>
          </h2>
          <div className="reveal mt-8 lg:mt-12">
            <ReviewCarousel />
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-3 border-y border-charcoal/15 py-8 text-center lg:mt-12 lg:py-10">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col justify-between">
                <dt className="text-xs uppercase leading-5 tracking-[0.08em] text-ink/70 sm:text-base sm:tracking-[0.16em]">{stat.label}</dt>
                <dd className="mt-1 whitespace-nowrap font-display text-3xl text-rust sm:text-5xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 lg:pb-24">
          <MeetThePack />
        </div>
      </div>

      <section className="curve-right">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <h2 className={HEADING}>
            Junk gone in <span className="slide-in text-rust">3 easy steps</span>
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
            <li className={`reveal flex flex-col p-6 sm:p-8 ${SOFT_CARD}`}>
              <span className="font-display text-6xl leading-none text-rust">1</span>
              <h3 className="mt-5 font-display text-2xl text-charcoal">Reach the owner directly</h3>
              <p className="mt-3 leading-7 text-ink/75">
                No call centers. Brent picks up the phone, day or night, and when he&apos;s busy on a job our AI receptionist answers so you&apos;re never left hanging. Text a photo of the pile for the
                fastest quote, or grab a time online.
              </p>
              <div className="mt-auto flex flex-col gap-2.5 pt-6">
                <a href={`tel:${SITE.phoneTel}`} className={BUTTON_PILL_DARK}>
                  Call {SITE.phoneDisplay}
                </a>
                <a href={`sms:${SITE.phoneTel}`} className={BUTTON_PILL_QUIET}>
                  Text us a photo
                </a>
                <a href={SITE.bookingUrl} className={BUTTON_PILL_QUIET}>
                  Book online
                </a>
              </div>
            </li>
            <li className={`reveal flex flex-col p-6 sm:p-8 ${SOFT_CARD}`}>
              <span className="font-display text-6xl leading-none text-rust">2</span>
              <h3 className="mt-5 font-display text-2xl text-charcoal">Know your price first</h3>
              <p className="mt-3 leading-7 text-ink/75">
                Tap your items into our truck estimator and see a ballpark in seconds. Single items start at
                $125 and a full 12-ft truck is $825. You get the exact price on-site before we lift a thing.
              </p>
              <div className="mt-auto flex flex-col pt-6">
                <a href="#estimate" className={`btn-shine ${BUTTON_PILL}`}>
                  Try the estimator
                </a>
              </div>
            </li>
            <li className={`reveal flex flex-col p-6 sm:p-8 ${SOFT_CARD}`}>
              <span className="font-display text-6xl leading-none text-rust">3</span>
              <h3 className="mt-5 font-display text-2xl text-charcoal">We haul it, you relax</h3>
              <p className="mt-3 leading-7 text-ink/75">
                Point to what goes. We do all the lifting from anywhere on the property, including stairs,
                basements and backyards. Usable items get donated, the rest is recycled or disposed of
                properly, and we sweep or blow the space clean before we leave.
              </p>
              <p className="mt-auto pt-6 font-bold text-charcoal">Same-day pickups available!</p>
            </li>
          </ol>
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 lg:pb-24">
          <ItemChecker />
        </div>
      </div>

      <section className="pinstripe bg-charcoal text-white">
        <div className="reveal mx-auto max-w-4xl px-4 py-16 text-center lg:py-24">
          <ScriptLine as="h2" className="text-4xl text-sand sm:text-5xl lg:text-6xl">
            The Ruff Promise
          </ScriptLine>
          <p className="mt-5 text-pretty text-lg leading-8 text-white/90 sm:text-2xl sm:leading-10">
            You get your price before we lift a thing, with no surprise fees at the end.
            We show up when we say we will, and if anything changes, we call ahead. We
            treat your home like our own, and when the truck is loaded we sweep up
            or run the leaf blower so the space is cleaner than we found it.
          </p>
        </div>
      </section>

      <section className="curve-left">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 lg:gap-14 lg:py-24">
          <Image
            src="/images/badges/angi-super-service-2026.jpg"
            alt="Ruff Removal Co. 2026 Angi Super Service Award winner, with the wrapped dump truck in the snow"
            width={1080}
            height={1080}
            className="reveal w-full rounded-[20px] shadow-[0_20px_50px_-20px_rgba(20,20,19,0.45)]"
          />
          <div>
            <p className={EYEBROW}>Award winner</p>
            <h2 className="mt-2 font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl">
              2026 Angi <span className="slide-in text-rust">Super Service Award</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/75 sm:text-lg sm:leading-8">
              Angi gives the Super Service Award to pros who keep earning top ratings from
              real customers. Thank you to our Snohomish &amp; King County neighbors for
              trusting our crew this year.
            </p>
            <ul className="mt-6 grid gap-3 border-t border-charcoal/15 pt-6 font-bold text-charcoal">
              {AWARD_POINTS.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="text-rust">★</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 lg:pb-24">
          <h2 className={HEADING}>
            Junk removal <span className="slide-in text-rust">near you</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-lg font-semibold leading-7 text-charcoal sm:text-xl">
            {TOWNS.length} cities and towns in Snohomish and King County. Tap yours.
          </p>
          <ul className="reveal mt-10 grid grid-cols-3 gap-2 sm:grid-cols-5 xl:grid-cols-10">
            {TOWNS.map((town) => (
              <li key={town.name}>
                <Link
                  href={town.href}
                  className="flex h-full min-h-16 items-center justify-center rounded-[14px] border-[1.5px] border-rust bg-white px-1.5 py-2 text-balance text-center text-sm font-bold leading-5 text-rust transition-colors hover:bg-rust hover:text-white"
                >
                  {town.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/service-areas/" className={ARROW_LINK}>
              Search by ZIP or neighborhood <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <h2 className={HEADING}>
            Common <span className="slide-in text-rust">questions</span>
          </h2>
          <p className="mt-4 text-center text-base leading-7 text-ink/70 sm:text-lg">Straight answers before you book.</p>
          <div className="mx-auto mt-10 max-w-5xl">
            <FaqAccordion items={HOME_FAQS} />
          </div>
          <p className="mt-8 text-center">
            <Link href="/faqs/" className={ARROW_LINK}>
              See all FAQs <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>

      {/* The page closes the way it opens: a full-width photo with the words over it. */}
      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        {/* The truck has its own lettering, so it stands beside the words: above them on a phone, to the right on a computer. */}
        <div className="absolute inset-x-0 top-0 -z-10 h-80 sm:h-[26rem] lg:left-[34%] lg:h-full" aria-hidden="true">
          <Image src="/images/team/ruff-truck-hero.webp" alt="" fill sizes="(min-width: 64rem) 66vw, 100vw" className="object-cover object-[70%_50%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-charcoal/20 lg:bg-gradient-to-r lg:from-charcoal lg:via-charcoal/20 lg:to-charcoal/10" />
        </div>
        <div className="mx-auto flex max-w-[90rem] flex-col justify-center px-4 pb-16 pt-72 sm:px-6 sm:pt-96 lg:min-h-[42rem] lg:py-20 xl:px-24">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-sand">Open 24/7 · Free estimates</p>
          <h2 className="mt-3 max-w-xl font-display text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Book your removal <span className="slide-in text-sand">today</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-7 text-white/90 sm:text-xl sm:leading-8">
            Whether you’re clearing out a home, job site, or business, we handle
            the heavy lifting, loading, and hauling from start to finish.
          </p>
          <div className="mt-7">
            <CtaButtons tone="dark" />
          </div>
          <p className="mt-5 text-sm leading-6 text-white/85">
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
