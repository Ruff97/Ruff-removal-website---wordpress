import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FlagBadge } from "@/components/FlagBadge";
import { ItemChecker } from "@/components/ItemChecker";
import { LoadCalculator } from "@/components/LoadCalculator";
import { MeetThePack } from "@/components/MeetThePack";
import { ServiceAreaFinder } from "@/components/ServiceAreaFinder";
import { ServiceCards } from "@/components/ServiceCards";
import { SplatterBand } from "@/components/SplatterBand";
import { TrustBar } from "@/components/TrustBar";
import { HOME_FAQS, REVIEWS, SITE, SPECIALTY_SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Junk Removal in Bothell, WA | Ruff Removal Co",
  description:
    "We haul the Ruff stuff. You reclaim your space. Ruff Removal Co. is veteran and family-owned junk removal in Bothell, WA. Open 24 hours, 7 days a week. Call today!",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal text-cream">
        <Image
          src="/images/team/ruff-truck-hero.webp"
          alt="Ruff Removal Co. wrapped 2019 Mitsubishi Fuso dump truck in the snow"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/25" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="order-2 lg:order-1">
            <FlagBadge />
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-sand">
              ★ We Haul the Ruff Stuff ★
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] sm:text-7xl">
              Junk Removal
              <span className="mt-2 block text-sand">Bothell & the North Sound</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-cream/90">
              Veteran-owned and family operated. Open 24/7. Free estimates. The
              owner answers the phone at {SITE.phoneDisplay}.
            </p>
            <div className="mt-7">
              <CtaButtons tone="dark" />
            </div>
            <p className="mt-4 text-sm text-khaki">
              10% veteran and active-duty military discount · No job too small
            </p>
          </div>
          <div className="order-1 overflow-hidden border-4 border-sand shadow-[10px_10px_0_#8c431c] lg:order-2">
            <Image
              src="/images/team/ruff-truck-snow.webp"
              alt="Real photo of the Ruff Removal Co. wrapped dump truck"
              width={1400}
              height={1866}
              className="h-[26rem] w-full object-cover object-[center_72%] lg:h-[32rem]"
              priority
            />
          </div>
        </div>
      </section>
      <TrustBar />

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
              Donation and recycling pickups still cover labor, transportation,
              fuel, and hauling time. We accept cash and credit cards via Square.
            </p>
            <Link href="/about-us/" className="mt-5 inline-block font-bold uppercase tracking-wide text-rust">
              Read our story
            </Link>
          </div>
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

      <MeetThePack />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-4xl text-charcoal">Real Google reviews</h2>
        <p className="mt-2 text-ink/70">Excellent, based on 178 Google reviews.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <blockquote key={review.name} className="border-2 border-charcoal bg-cream p-5 shadow-[4px_4px_0_#141413]">
              <p className="text-sm leading-6 text-ink/80">“{review.text}”</p>
              <footer className="mt-4 text-sm font-bold text-charcoal">
                {review.name}
                <span className="block font-normal text-ink/60">{review.date}</span>
              </footer>
            </blockquote>
          ))}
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
