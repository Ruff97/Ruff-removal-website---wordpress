import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBlocks } from "@/components/ContentBlocks";
import { CtaButtons } from "@/components/CtaButtons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ServiceCards } from "@/components/ServiceCards";
import { TrustBar } from "@/components/TrustBar";
import { getAllPages, getPageBySlug } from "@/lib/content";
import { faqJsonLd } from "@/lib/schema";
import {
  CITIES,
  PRICING,
  SITE,
  SPECIALTY_SERVICES,
  SURCHARGES,
} from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPages()
    .filter((page) => page.slug)
    .map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) {
    return { title: "Page not found | Ruff Removal Co." };
  }
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.seoTitle,
      description: page.seoDescription,
      url: page.path,
    },
  };
}

function PricingView() {
  return (
    <div className="space-y-10">
      <p className="text-base leading-7 text-ink/80">
        Simple, upfront pricing with no hidden fees. Whether you need a few items
        removed or a full trailer load hauled away, Ruff Removal Co. makes
        cleanup easy.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {PRICING.map((tier) => (
          <div key={tier.name} className="rounded-3xl border border-pine/10 bg-white p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl text-pine">{tier.name}</h2>
                <p className="mt-1 text-sm text-ink/70">{tier.blurb}</p>
              </div>
              <p className="font-serif text-3xl text-clay">{tier.price}</p>
            </div>
            <Image
              src={tier.image}
              alt={`${tier.name} junk removal volume`}
              width={480}
              height={280}
              className="mt-4 h-36 w-full object-contain"
            />
            <ul className="mt-4 space-y-1 text-sm text-ink/80">
              {tier.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-sm leading-6 text-ink/70">
        Minimum pickup pricing starts at $150 depending on load size and
        location. Final pricing may vary depending on weight, materials, access,
        or special disposal requirements.
      </p>
      <div>
        <h2 className="font-serif text-2xl text-pine">Additional surcharge items</h2>
        <p className="mt-2 text-sm text-ink/70">
          Some items require special handling or disposal and may include an
          additional fee.
        </p>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-pine/10 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-cream text-pine">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Note</th>
                <th className="px-4 py-3">Cost</th>
              </tr>
            </thead>
            <tbody>
              {SURCHARGES.map((row) => (
                <tr key={row.item} className="border-t border-pine/10">
                  <td className="px-4 py-3">{row.item}</td>
                  <td className="px-4 py-3">{row.note}</td>
                  <td className="px-4 py-3 font-semibold">{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function GalleryGrid({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image) => (
        <figure key={image.src} className="overflow-hidden rounded-3xl border border-pine/10 bg-white">
          <Image
            src={image.src}
            alt={image.alt}
            width={900}
            height={700}
            className="h-56 w-full object-cover"
          />
          <figcaption className="px-4 py-3 text-sm text-ink/70">{image.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) notFound();

  const faqs = page.faqs ?? [];

  return (
    <>
      {faqs.length ? <JsonLd data={faqJsonLd(faqs)} /> : null}
      <PageHero
        eyebrow={
          page.kind === "city"
            ? `${page.city} junk removal`
            : page.kind === "service"
              ? "Junk removal service"
              : SITE.name
        }
        title={page.h1}
        lede={page.lede || page.seoDescription}
        image={
          page.image ||
          (page.kind === "service"
            ? "/images/team/truck.jpg"
            : "/images/team/owners-truck.webp")
        }
        imageAlt={page.imageAlt || page.h1}
      />
      <TrustBar />
      <section className="mx-auto max-w-6xl px-4 py-12">
        {slug === "services" ? (
          <div className="space-y-10">
            <div>
              <h2 className="font-serif text-3xl text-pine">Our Junk Removal Services</h2>
              <p className="mt-3 max-w-3xl text-ink/75">
                We handle everything from single-item pickups to full property
                cleanouts; fast, reliable, and hassle-free.
              </p>
            </div>
            <ServiceCards />
            <div>
              <h2 className="font-serif text-2xl text-pine">Specialty Removal Services</h2>
              <p className="mt-2 text-ink/75">
                Need help with one specific job? These pages explain how we handle each one.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SPECIALTY_SERVICES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-pine/15 bg-white px-4 py-2 text-sm font-medium text-pine"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {slug === "pricing" ? <PricingView /> : null}

        {slug === "service-areas" ? (
          <div className="mb-10">
            <h2 className="font-serif text-2xl text-pine">Areas we serve</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CITIES.map((city) => (
                <Link
                  key={city.href}
                  href={city.href}
                  className="rounded-2xl border border-pine/10 bg-white px-4 py-3 font-medium text-pine hover:border-clay"
                >
                  {city.name} junk removal
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {slug === "junk-gallery" ? (
          <div className="space-y-8">
            <p className="max-w-3xl text-ink/80">
              From cluttered garages to full property cleanouts, we help
              homeowners and businesses reclaim their space with fast, reliable
              junk removal services.
            </p>
            <GalleryGrid
              images={[
                { src: "/images/gallery/job-1.jpg", alt: "Ruff Removal Co. job photo" },
                { src: "/images/gallery/property-before.webp", alt: "Before property cleanout" },
                { src: "/images/gallery/property-after.webp", alt: "After property cleanout" },
                { src: "/images/gallery/storage-before.webp", alt: "Before storage unit removal" },
                { src: "/images/gallery/storage-after.webp", alt: "After storage unit removal" },
                { src: "/images/gallery/shed.webp", alt: "Shed removal" },
                { src: "/images/gallery/demo.webp", alt: "Demolition and hauling" },
                { src: "/images/gallery/yard.webp", alt: "Yard debris cleanup" },
                { src: "/images/gallery/resell-trailer.jpeg", alt: "A full trailer of resell items" },
                { src: "/images/services/property-cleanouts.webp", alt: "Property cleanouts" },
                { src: "/images/services/demolition.webp", alt: "Demo and haul, shed demolition" },
                { src: "/images/services/construction.webp", alt: "Construction debris" },
              ]}
            />
          </div>
        ) : null}

        {slug === "before-after-transformations" ? (
          <div className="space-y-8">
            <p className="max-w-3xl text-ink/80">
              See real before and after junk removal photos from Ruff Removal Co.
              across Bothell, Snohomish County, and King County.
            </p>
            <GalleryGrid
              images={[
                { src: "/images/before-after/01.webp", alt: "Before and after storage unit cleanout" },
                { src: "/images/before-after/02.webp", alt: "Before and after junk removal" },
                { src: "/images/before-after/03.webp", alt: "Before and after junk removal" },
                { src: "/images/before-after/04.webp", alt: "Before and after junk removal" },
                { src: "/images/before-after/05.webp", alt: "Before and after junk removal" },
                { src: "/images/before-after/06.webp", alt: "Before and after property cleanout" },
                { src: "/images/before-after/07.webp", alt: "Before and after shed removal" },
              ]}
            />
          </div>
        ) : null}

        {slug === "video-transformations" ? (
          <div className="space-y-8">
            <p className="max-w-3xl text-ink/80">
              Watch-style transformation stills from real Ruff Removal Co. jobs
              in Bothell, Snohomish County, and King County.
            </p>
            <GalleryGrid
              images={[
                { src: "/images/video/01.webp", alt: "Junk removal transformation 1" },
                { src: "/images/video/02.webp", alt: "Junk removal transformation 2" },
                { src: "/images/video/03.webp", alt: "Junk removal transformation 3" },
                { src: "/images/video/04.webp", alt: "Junk removal transformation 4" },
              ]}
            />
          </div>
        ) : null}

        {slug === "contact-us" ? (
          <div className="mb-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-pine/10 bg-white p-6">
              <h2 className="font-serif text-2xl text-pine">Get Your Free Junk Removal Quote</h2>
              <p className="mt-3 text-ink/80">
                Call, text, email, or book online. We will get back to you as
                quickly as possible with a free, no-obligation quote.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                <li>
                  Phone:{" "}
                  <a className="font-semibold text-clay" href={`tel:${SITE.phoneTel}`}>
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  Email:{" "}
                  <a className="font-semibold text-clay" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </li>
                <li>Hours: {SITE.hours}</li>
                <li>Licensed & insured</li>
              </ul>
              <div className="mt-6">
                <CtaButtons />
              </div>
            </div>
            <form
              className="rounded-3xl border border-pine/10 bg-white p-6"
              action={`mailto:${SITE.email}`}
              method="post"
              encType="text/plain"
            >
              <h2 className="font-serif text-2xl text-pine">Tell us about your project</h2>
              <label className="mt-4 block text-sm font-medium text-pine">
                Name
                <input name="name" className="mt-1 w-full rounded-xl border border-pine/15 px-3 py-2" />
              </label>
              <label className="mt-3 block text-sm font-medium text-pine">
                Phone
                <input name="phone" className="mt-1 w-full rounded-xl border border-pine/15 px-3 py-2" />
              </label>
              <label className="mt-3 block text-sm font-medium text-pine">
                What do you need removed?
                <textarea name="details" rows={5} className="mt-1 w-full rounded-xl border border-pine/15 px-3 py-2" />
              </label>
              <button
                type="submit"
                className="mt-4 rounded-full bg-clay px-5 py-3 text-sm font-semibold text-white"
              >
                Email {SITE.email}
              </button>
            </form>
          </div>
        ) : null}

        {slug === "about-us" ? (
          <div className="mb-10 grid gap-4 sm:grid-cols-3">
            <Image
              src="/images/about/family.webp"
              alt="The Ruff Removal Co. family"
              width={600}
              height={700}
              className="h-64 w-full rounded-3xl object-cover"
            />
            <Image
              src="/images/about/about-1.jpg"
              alt="Ruff Removal Co. crew on a job"
              width={800}
              height={500}
              className="h-64 w-full rounded-3xl object-cover"
            />
            <Image
              src="/images/team/truck.jpg"
              alt="Ruff Removal Co. truck"
              width={800}
              height={500}
              className="h-64 w-full rounded-3xl object-cover"
            />
          </div>
        ) : null}

        {slug !== "services" &&
        slug !== "pricing" &&
        slug !== "junk-gallery" &&
        slug !== "before-after-transformations" &&
        slug !== "video-transformations" &&
        slug !== "contact-us" ? (
          <ContentBlocks
            blocks={page.blocks.filter(
              (block) =>
                !(
                  block.type === "p" &&
                  (block.text === "Contact Us Call Now" ||
                    block.text.startsWith("Name Email Phone Number"))
                ),
            )}
          />
        ) : null}

        {slug === "contact-us" ? (
          <ContentBlocks
            blocks={page.blocks.filter(
              (block) =>
                !(
                  (block.type === "p" &&
                    (block.text.startsWith("Fill out the form below") ||
                      block.text.startsWith("Name Email Phone Number") ||
                      block.text.startsWith("Ready to book your removal today"))) ||
                  (block.type === "h3" &&
                    (block.text === "Request Your Quote" ||
                      block.text.startsWith("Ready to book your removal today")))
                ),
            )}
          />
        ) : null}

        {page.photoCredit ? (
          <p className="mt-8 text-xs text-ink/50">{page.photoCredit}</p>
        ) : null}

        <div className="mt-12 rounded-[2rem] bg-pine px-6 py-8 text-cream">
          <h2 className="font-serif text-2xl">Ready to clear your space?</h2>
          <p className="mt-2 text-cream/80">
            Call or text {SITE.phoneDisplay}, or book online. We are open 24
            hours, 7 days a week.
          </p>
          <div className="mt-5">
            <CtaButtons tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
