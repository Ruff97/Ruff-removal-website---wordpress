import type { Metadata } from "next";
import { Yellowtail } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HomeHero } from "@/components/HomeHero";
import { ItemChecker } from "@/components/ItemChecker";
import { MeetThePack } from "@/components/MeetThePack";
import { PricingModule } from "@/components/pricing-module/PricingModule";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ServiceAreaFinder } from "@/components/ServiceAreaFinder";
import { ServicePanels } from "@/components/ServicePanels";
import { SplatterBand } from "@/components/SplatterBand";
import { TrustBar } from "@/components/TrustBar";
import { HOME_FAQS, SITE, SPECIALTY_SERVICES } from "@/lib/site";

/** Brush lettering, for the one line over the headline. */
const script = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-yellowtail" });

export const metadata: Metadata = {
  title: "Junk Removal in Bothell, WA | Ruff Removal Co",
  description:
    "We haul the Ruff stuff. You reclaim your space. Ruff Removal Co. is veteran and family-owned junk removal in Bothell, WA. Open 24 hours, 7 days a week. Call today!",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <div className={script.variable}>
        <HomeHero />
      </div>

      {/* Cut off at the sides only, so the truck can drive in from the edge of the window. */}
      <section id="estimate" className="scroll-mt-[88px] overflow-x-clip bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 lg:pt-14">
          <PricingModule />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 lg:pb-24">
          <h2 className="text-center font-display text-4xl leading-[1.1] text-charcoal sm:text-5xl lg:text-6xl">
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

      <section className="mx-auto max-w-6xl px-4 pt-12 pb-4">
        <h2 className="font-display text-4xl text-charcoal sm:text-5xl">Real Google <span className="text-rust">reviews</span></h2>
        <p className="mt-2 text-ink/70">Rated 5.0 stars from 193 Google reviews.</p>
        <ReviewCarousel />
      </section>

      <MeetThePack />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-center font-display text-4xl text-charcoal sm:text-5xl">Junk gone in <span className="text-rust">3 easy steps</span></h2>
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
            <p className="mt-auto pt-5 text-sm font-bold text-charcoal">Same-day pickups available!</p>
          </li>
        </ol>
      </section>

      <SplatterBand />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <ItemChecker />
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
            <h2 className="mt-2 font-display text-4xl sm:text-5xl">2026 Angi <span className="text-sand">Super Service Award</span></h2>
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
        <h2 className="font-display text-4xl text-charcoal sm:text-5xl">Common <span className="text-rust">questions</span></h2>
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
          <h2 className="mt-2 font-display text-4xl sm:text-5xl">Book your removal <span className="text-sand">today</span></h2>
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

