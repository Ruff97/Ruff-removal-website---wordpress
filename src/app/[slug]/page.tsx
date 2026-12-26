import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentBlocks } from "@/components/ContentBlocks";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ItemChecker } from "@/components/ItemChecker";
import { JsonLd } from "@/components/JsonLd";
import { MeetThePack } from "@/components/MeetThePack";
import { PageHero } from "@/components/PageHero";
import { PricingModule } from "@/components/pricing-module/PricingModule";
import { ServiceAreaFinder } from "@/components/ServiceAreaFinder";
import { ServiceCards } from "@/components/ServiceCards";
import { TrustBar } from "@/components/TrustBar";
import { getAllPages, getPageBySlug } from "@/lib/content";
import { cityJsonLd, faqJsonLd } from "@/lib/schema";
import { CityLinks } from "@/components/CityLinks";
import {
  GALLERY_ALBUMS,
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
        Simple, upfront pricing with no hidden fees. Load the truck above for a
        ballpark price. The exact free quote happens on-site.
      </p>
      <p className="text-sm leading-6 text-ink/70">
        Minimum pickup pricing starts at $125 depending on load size and
        location. Final pricing may vary depending on weight, materials, access,
        or special disposal requirements. Military and first responders get
        10% off.
      </p>
      <div>
        <h2 className="font-display text-3xl text-charcoal">Additional surcharge items</h2>
        <p className="mt-2 text-sm text-ink/70">
          Some items require special handling or disposal and may include an
          additional fee.
        </p>
        <div className="mt-4 overflow-x-auto border-2 border-charcoal bg-cream">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-sand text-charcoal">
              <tr>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Note</th>
                <th className="px-4 py-3">Cost</th>
              </tr>
            </thead>
            <tbody>
              {SURCHARGES.map((row) => (
                <tr key={row.item} className="border-t-2 border-charcoal/20">
                  <td className="px-4 py-3">{row.item}</td>
                  <td className="px-4 py-3">{row.note}</td>
                  <td className="px-4 py-3 font-semibold">{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-sm leading-6 text-ink/75">
        Donation and recycling pickups still cover labor, transportation, fuel,
        and hauling time. We accept all major credit and debit cards via Stripe.
      </p>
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
        <figure key={image.src} className="overflow-hidden border-2 border-charcoal bg-cream">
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
      {page.kind === "city" && page.city ? <JsonLd data={cityJsonLd(page.city, page.path)} /> : null}
      {slug === "pricing" ? (
        <>
          {/* A short hero here, so the truck pulls up in view as the page opens. */}
          <section className="bg-charcoal text-cream">
            <div className="mx-auto max-w-6xl px-4 py-5 sm:py-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sand">{SITE.name}</p>
              <h1 className="mt-1 font-display text-3xl leading-tight sm:text-4xl">{page.h1}</h1>
            </div>
          </section>
          {/* City pages link to /pricing/#estimate. */}
          <div id="estimate" className="overflow-x-clip bg-white">
            <div className="mx-auto max-w-7xl px-4 pb-12 pt-6">
              <PricingModule inFirstView />
            </div>
          </div>
        </>
      ) : (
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
            (slug === "construction-debris-removal"
              ? "/images/gallery/construction-job.jpg"
              : slug === "demolition-hauling"
                ? "/videos/demolition-timelapse-poster.jpg"
                : null) ||
            page.image ||
            (page.kind === "city"
              ? `/images/cities/${page.slug.replace("-wa", "").replace("-junk-removal", "")}.webp`
              : page.kind === "service"
                ? "/images/team/ruff-truck-hero.webp"
                : "/images/team/ruff-truck-snow.webp")
          }
          video={
            slug === "construction-debris-removal"
              ? "/videos/construction-timelapse.mp4"
              : slug === "demolition-hauling"
                ? "/videos/demolition-timelapse.mp4"
                : undefined
          }
          imageAlt={page.imageAlt || page.h1}
        />
      )}
      <TrustBar />
      <section className="mx-auto max-w-6xl px-4 py-12">
        {slug === "services" ? (
          <div className="space-y-10">
            <div>
              <h2 className="font-display text-4xl text-charcoal">Our Junk Removal Services</h2>
              <p className="mt-3 max-w-3xl text-ink/75">
                We handle everything from single-item pickups to full property
                cleanouts; fast, reliable, and hassle-free.
              </p>
            </div>
            <ServiceCards />
            <div>
              <h2 className="font-display text-3xl text-charcoal">Specialty Removal Services</h2>
              <p className="mt-2 text-ink/75">
                Need help with one specific job? These pages explain how we handle each one.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SPECIALTY_SERVICES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-2 border-charcoal bg-khaki px-4 py-2 text-sm font-bold uppercase tracking-wide text-charcoal"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <ItemChecker />
          </div>
        ) : null}

        {slug === "pricing" ? <PricingView /> : null}

        {slug === "service-areas" ? (
          <div className="mb-10">
            <ServiceAreaFinder />
          </div>
        ) : null}

        {slug === "faqs" && faqs.length ? (
          <div className="mb-10">
            <FaqAccordion items={faqs} />
          </div>
        ) : null}

        {slug === "junk-gallery" ? (
          <div className="space-y-8">
            <p className="max-w-3xl text-ink/80">
              From cluttered garages to full property cleanouts, we help
              homeowners and businesses reclaim their space with fast, reliable
              junk removal services.
            </p>
            <nav className="flex flex-wrap gap-2" aria-label="Photo albums">
              {GALLERY_ALBUMS.map((album) => (
                <a
                  key={album.id}
                  href={`#${album.id}`}
                  className="rounded-full border-2 border-charcoal bg-khaki px-4 py-2 text-sm font-bold uppercase tracking-wide text-charcoal hover:bg-sand"
                >
                  {album.title}
                </a>
              ))}
            </nav>
            {GALLERY_ALBUMS.map((album) => (
              <section key={album.id} id={album.id} className="scroll-mt-28 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-3xl text-charcoal">{album.title}</h2>
                  {album.href ? (
                    <Link href={album.href} className="text-sm font-bold uppercase tracking-wide text-rust hover:underline">
                      About this service
                    </Link>
                  ) : null}
                </div>
                <GalleryGrid images={album.images} />
              </section>
            ))}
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
          <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="border-2 border-charcoal bg-cream p-4 shadow-[6px_6px_0_#141413] sm:p-6">
              <h2 className="font-display text-3xl text-charcoal">Get Your Free Junk Removal Quote</h2>
              <p className="mt-3 text-ink/80">
                Call, text, email, or book online. The owner answers the phone.
                We will get back to you as quickly as possible with a free,
                no-obligation quote.
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                <li>
                  Phone:{" "}
                  <a className="font-semibold text-rust" href={`tel:${SITE.phoneTel}`}>
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  Email:{" "}
                  <a className="font-semibold text-rust" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                </li>
                <li>Hours: {SITE.hours}</li>
                <li>Licensed & insured</li>
                <li>Credit and debit cards via Stripe</li>
              </ul>
              <div className="mt-6">
                <CtaButtons />
              </div>
            </div>
            <form
              className="border-2 border-charcoal bg-cream p-4 sm:p-6"
              action={`mailto:${SITE.email}`}
              method="post"
              encType="text/plain"
            >
              <h2 className="font-display text-3xl text-charcoal">Tell us about your project</h2>
              <label className="mt-4 block text-sm font-medium text-charcoal">
                Name
                <input name="name" className="mt-1 w-full border-2 border-charcoal bg-paper px-3 py-2" />
              </label>
              <label className="mt-3 block text-sm font-medium text-charcoal">
                Phone
                <input name="phone" className="mt-1 w-full border-2 border-charcoal bg-paper px-3 py-2" />
              </label>
              <label className="mt-3 block text-sm font-medium text-charcoal">
                What do you need removed?
                <textarea name="details" rows={5} className="mt-1 w-full border-2 border-charcoal bg-paper px-3 py-2" />
              </label>
              <button
                type="submit"
                className="btn-orange mt-4 px-5 py-3 text-sm font-bold uppercase tracking-wide"
              >
                Email {SITE.email}
              </button>
            </form>
          </div>
        ) : null}

        {slug === "about-us" ? (
          <div className="mb-10 space-y-8">
            <MeetThePack />
            <div className="grid gap-4 sm:grid-cols-3">
              <Image
                src="/images/about/family.webp"
                alt="The Ruff Removal Co. family"
                width={600}
                height={700}
                className="h-64 w-full border-2 border-charcoal object-cover"
              />
              <Image
                src="/images/about/about-1.jpg"
                alt="Ruff Removal Co. family in the dump truck"
                width={800}
                height={500}
                className="h-64 w-full border-2 border-charcoal object-cover"
              />
              <Image
                src="/images/team/ruff-truck-hero.webp"
                alt="Ruff Removal Co. wrapped dump truck"
                width={800}
                height={500}
                className="h-64 w-full border-2 border-charcoal object-cover"
              />
            </div>
          </div>
        ) : null}

        {slug !== "services" &&
        slug !== "pricing" &&
        slug !== "junk-gallery" &&
        slug !== "before-after-transformations" &&
        slug !== "video-transformations" &&
        slug !== "contact-us" &&
        slug !== "faqs" ? (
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

        {slug === "faqs" ? (
          <ContentBlocks
            blocks={page.blocks.filter((block) => block.type !== "faq")}
          />
        ) : null}

        {page.kind === "city" && page.city ? <CityLinks slug={slug} city={page.city} /> : null}

        {page.photoCredit ? (
          <p className="mt-8 text-xs text-ink/50">{page.photoCredit}</p>
        ) : null}

        <div className="mt-12 border-4 border-charcoal bg-charcoal px-6 py-8 text-cream">
          <h2 className="font-display text-3xl">Ready to clear your space?</h2>
          <p className="mt-2 text-cream/80">
            Call or text{" "}
            <a href={`tel:${SITE.phoneTel}`} className="font-bold underline">
              {SITE.phoneDisplay}
            </a>
            , or book online. We are open 24 hours, 7 days a week.
          </p>
          <div className="mt-5">
            <CtaButtons tone="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
