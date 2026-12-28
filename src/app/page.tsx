import { PageSplatter } from "@/components/CamoSplatter";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HomeHero } from "@/components/HomeHero";
import { JsonLd } from "@/components/JsonLd";
import { MeetThePack } from "@/components/MeetThePack";
import { PricingModule } from "@/components/pricing-module/PricingModule";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ScriptLine } from "@/components/ScriptLine";
import { ServicePanels } from "@/components/ServicePanels";
import { TrustBar } from "@/components/TrustBar";
import { ARROW_LINK, BUTTON_PILL, BUTTON_PILL_DARK, BUTTON_PILL_QUIET, EYEBROW, HEADING, LINK_TILE, SOFT_CARD } from "@/components/pricing-module/brand";
import { getHomePage } from "@/lib/content";
import { originalPageBreadcrumbJsonLd } from "@/lib/schema";
import { CITIES, HOME_FAQS, MORE_AREAS, SITE, SPECIALTY_SERVICES } from "@/lib/site";

/** A tile for every city and town. The few without a page of their own go to the nearest one that has. */
const TOWNS = [...CITIES, ...MORE_AREAS.filter((area) => area.kind !== "Neighborhood")].sort((a, b) => a.name.localeCompare(b.name));
const NEAR_TOWNS = ["Bothell", "Kenmore", "Woodinville", "Mill Creek", "Lynnwood", "Kirkland", "Brier", "Maltby"].map((name) => TOWNS.find((town) => town.name === name)!).filter(Boolean);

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
  const home = getHomePage();
  return (
    <>
      {home ? <JsonLd data={originalPageBreadcrumbJsonLd(home)} /> : null}
      <HomeHero />

      <section className="dog-right">
        <PageSplatter />
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <h2 className={HEADING}>
            Junk gone in <span className="slide-in text-rust">3 easy steps</span>
          </h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
            <li className={`reveal flex flex-col p-6 sm:p-8 ${SOFT_CARD}`}>
              <span className="font-display text-6xl leading-none text-rust">1</span>
              <div className="mt-5 self-start rounded-full bg-rust px-5 py-2 text-center text-white">
                <span className="block text-xs font-semibold">Call, text or book</span>
                <span className="block font-display text-lg uppercase leading-tight">Talk to the owner</span>
              </div>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-ink/75">
                <li>No call centers. Brent answers, day or night.</li>
                <li>When he&apos;s on a job, our AI receptionist picks up so you&apos;re never left waiting.</li>
                <li>Text a photo of the pile for the fastest answer, or grab a time online.</li>
              </ul>
              <div className="mt-auto flex flex-col gap-2.5 pt-6">
                <a href={`tel:${SITE.phoneTel}`} className={BUTTON_PILL_DARK}>
                  Call {SITE.phoneDisplay}
                </a>
                <a href={`sms:${SITE.phoneTel}`} className={BUTTON_PILL_QUIET}>
                  Text us a photo
                </a>
                <a href={SITE.bookingUrl} className={`btn-shine ${BUTTON_PILL}`}>
                  Book online
                </a>
              </div>
            </li>
            <li className={`reveal flex flex-col p-6 sm:p-8 ${SOFT_CARD}`}>
              <span className="font-display text-6xl leading-none text-rust">2</span>
              <div className="mt-5 self-start rounded-full bg-rust px-5 py-2 text-center text-white">
                <span className="block text-xs font-semibold">Free, no pressure</span>
                <span className="block font-display text-lg uppercase leading-tight">Know your price first</span>
              </div>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-ink/75">
                <li>Get a ballpark on our website in seconds, or have us give you a quote on site.</li>
                <li>Quotes are free, with no obligation.</li>
                <li>One clear price up front, with no surprise fees at the end.</li>
                <li>Say yes and we get to work right away to clear up your space.</li>
              </ul>
              <div className="mt-auto flex flex-col pt-6">
                <a href="#estimate" className={`btn-shine ${BUTTON_PILL}`}>
                  Try the estimator
                </a>
              </div>
            </li>
            <li className={`reveal flex flex-col p-6 sm:p-8 ${SOFT_CARD}`}>
              <span className="font-display text-6xl leading-none text-rust">3</span>
              <div className="mt-5 self-start rounded-full bg-rust px-5 py-2 text-center text-white">
                <span className="block text-xs font-semibold">Same-day pickups available</span>
                <span className="block font-display text-lg uppercase leading-tight">We haul, you relax</span>
              </div>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-ink/75">
                <li>Show us what needs to be removed. We lift from anywhere, including stairs, basements and backyards.</li>
                <li>We load carefully so we can donate usable items, recycle what we can, and lastly dispose of the junk.</li>
                <li>Satisfaction guaranteed. We don&apos;t leave until you&apos;re pleased.</li>
              </ul>
              <p className="mt-auto pt-6 text-center font-bold text-charcoal">
                <span className="text-amber-500">★★★★★</span> Google 5.0 · 193 reviews
              </p>
            </li>
          </ol>
        </div>
      </section>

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

      <section className="dog-left">
        <PageSplatter side="left" />
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <h2 className={HEADING}>
            Real Google <span className="slide-in text-rust">reviews</span>
          </h2>
          <div className="reveal mt-8 lg:mt-12">
            <ReviewCarousel />
          </div>
          <p className="mt-8 text-center">
            <a
              href="https://g.page/r/CTevxve_mOUFEAI"
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-shine ${BUTTON_PILL}`}
            >
              Read all our reviews
            </a>
          </p>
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

      <section className="dog-left">
        <PageSplatter />
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 md:grid-cols-2 lg:gap-14 lg:py-24">
          <Image
            src="/images/badges/angi-super-service-2026.jpg"
            alt="Ruff Removal Co. 2026 Angi Super Service Award winner, with the wrapped dump truck in the snow"
            width={1080}
            height={1080}
            className="reveal relative z-2 w-full rounded-[20px] shadow-[0_20px_50px_-20px_rgba(20,20,19,0.45)]"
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
            Junk Removal <span className="slide-in text-rust">near you</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-lg font-semibold leading-7 text-charcoal sm:text-xl">
            Our closest towns to Bothell. Don&apos;t see yours? We serve {TOWNS.length} cities across Snohomish and King County.
          </p>
          <ul className="reveal mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {NEAR_TOWNS.map((town) => (
              <li key={town.name}>
                <Link
                  href={town.href}
                  className={LINK_TILE}
                >
                  {town.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-center">
            <Link href="/service-areas/" className={ARROW_LINK}>
              Search all cities, ZIPs and neighborhoods <span aria-hidden="true">→</span>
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

    </>
  );
}
