import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaButtons } from "@/components/CtaButtons";
import { ServiceCards } from "@/components/ServiceCards";
import { TrustBar } from "@/components/TrustBar";
import { CITIES, REVIEWS, SITE, SPECIALTY_SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Junk Removal in Bothell, WA | Ruff Removal Co",
  description:
    "We haul the Ruff stuff. You reclaim your space. Ruff Removal Co. is veteran and family-owned junk removal in Bothell, WA. Open 24 hours, 7 days a week. Call today!",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="bg-pine text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand">
              Veteran-owned junk removal in Bothell, WA
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-6xl">
              We Haul the Ruff Stuff. You Reclaim Your Space.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-cream/85">
              Full-service junk removal in the PNW. Fast, friendly, and
              veteran/locally owned. Open 24 hours, 7 days a week.
            </p>
            <div className="mt-7">
              <CtaButtons tone="dark" />
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/10">
            <Image
              src="/images/team/family-truck.webp"
              alt="The Ruff Removal Co. family sitting in the back of their truck with two dogs"
              width={900}
              height={1100}
              className="h-[28rem] w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>
      <TrustBar />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Upfront & Honest Pricing", "No surprises, just fair and transparent quotes from the start."],
            ["We Haul the RUFF Stuff", "Sit back and relax while we handle all the heavy lifting and hauling for you."],
            ["Trusted, Quality Service", "Reliable, professional work you can count on every time."],
            ["Fast Response Times", "We get back to you quickly and get your job scheduled without the wait."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-3xl border border-pine/10 bg-white p-5">
              <h2 className="font-serif text-xl text-pine">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/75">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 lg:grid-cols-2">
          <Image
            src="/images/team/owners-truck.webp"
            alt="A woman and a man from Ruff Removal Co. standing in front of their truck"
            width={900}
            height={600}
            className="h-80 w-full rounded-3xl object-cover"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
              About Ruff Removal Co.
            </p>
            <h2 className="mt-3 font-serif text-3xl text-pine sm:text-4xl">
              Your Local Junk Removal Experts
            </h2>
            <p className="mt-4 text-base leading-7 text-ink/80">
              Ruff Removal Co. is a veteran-owned, family-owned, and locally
              operated junk removal company serving Bothell and the greater
              Pacific Northwest. We’re committed to reliable service, honest
              pricing, and making every job fast and stress-free. We haul the
              RUFF stuff.
            </p>
            <p className="mt-4 text-base leading-7 text-ink/80">
              At Ruff Removal Co., we treat every job like we’re helping out a
              neighbor because we are. We show up ready to work, haul the RUFF
              stuff, and make the whole process easy on you.
            </p>
            <Link href="/about-us/" className="mt-5 inline-block font-semibold text-clay">
              Read our story
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-clay">
              Our Services
            </p>
            <h2 className="mt-2 font-serif text-3xl text-pine">
              Our Junk Removal Services
            </h2>
            <p className="mt-3 max-w-2xl text-ink/75">
              We handle everything from single-item pickups to full property
              cleanouts; fast, reliable, and hassle-free.
            </p>
          </div>
          <Link href="/services/" className="font-semibold text-clay">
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
              <Link href={item.href} className="font-semibold text-clay">
                {item.label}
              </Link>
              {index < SPECIALTY_SERVICES.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
      </section>

      <section className="bg-pine text-cream">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-serif text-3xl">Need Junk Gone Fast?</h2>
          <p className="mt-3 max-w-2xl text-cream/85">
            We offer quick scheduling and same-day service when available. No
            waiting, no hassle, just reliable junk removal when you need it.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["26+", "Service areas"],
              ["24/7", "Open every day"],
              ["Same-day", "When available"],
              ["5 star", "Customer satisfaction"],
            ].map(([stat, label]) => (
              <div key={label} className="rounded-3xl bg-white/10 p-5">
                <p className="font-serif text-3xl">{stat}</p>
                <p className="mt-1 text-sm text-cream/80">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-serif text-3xl text-pine">Real Experiences From Real Customers</h2>
        <p className="mt-2 text-ink/70">Excellent, based on 178 Google reviews.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <blockquote key={review.name} className="rounded-3xl border border-pine/10 bg-white p-5">
              <p className="text-sm leading-6 text-ink/80">“{review.text}”</p>
              <footer className="mt-4 text-sm font-semibold text-pine">
                {review.name}
                <span className="block font-normal text-ink/60">{review.date}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-serif text-3xl text-pine">Proudly serving nearby cities</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {CITIES.map((city) => (
              <Link
                key={city.href}
                href={city.href}
                className="rounded-full border border-pine/15 bg-cream px-4 py-2 text-sm font-medium text-pine hover:border-clay hover:text-clay"
              >
                {city.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="rounded-[2rem] bg-clay px-6 py-10 text-white sm:px-10">
          <h2 className="font-serif text-3xl">Book Your Removal Today!</h2>
          <p className="mt-3 max-w-2xl text-white/90">
            Whether you’re clearing out a home, job site, or business, Ruff
            Removal Co. makes the process simple and stress-free. Just reach out
            and tell us what you need removed, we’ll take care of the heavy
            lifting, loading, and hauling from start to finish.
          </p>
          <div className="mt-6">
            <CtaButtons tone="dark" />
          </div>
          <p className="mt-4 text-sm text-white/80">
            Prefer a written quote?{" "}
            <Link href="/contact-us/" className="font-semibold underline">
              Contact us
            </Link>{" "}
            or email {SITE.email}.
          </p>
        </div>
      </section>
    </>
  );
}
