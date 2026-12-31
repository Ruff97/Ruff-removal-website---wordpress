import { PageSplatter } from "@/components/CamoSplatter";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accented } from "@/components/Accented";
import { CityJobPhotos } from "@/components/CityJobPhotos";
import { CityLinks } from "@/components/CityLinks";
import { BAND_ACCENT, BAND_HEADING, CallBand, ContentBlocks } from "@/components/ContentBlocks";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { LocalPage } from "@/components/local/LocalPage";
import { CityServiceTiles, TownTiles } from "@/components/local/Tiles";
import { MeetThePack } from "@/components/MeetThePack";
import { PageHero } from "@/components/PageHero";
import {
  ACCENT,
  ARROW_LINK,
  BUTTON_PILL,
  BUTTON_PILL_QUIET,
  FIELD,
  HEADING,
  LABEL,
  LINK,
  LINK_TILE,
  PANEL,
  PHOTO,
  PROSE,
  SOFT_CARD,
} from "@/components/pricing-module/brand";
import { PricingModule } from "@/components/pricing-module/PricingModule";
import { ServiceAreaFinder } from "@/components/ServiceAreaFinder";
import { ServiceCards } from "@/components/ServiceCards";
import { TrustBar } from "@/components/TrustBar";
import { cityJobPhotosFor } from "@/content/city-job-photos";
import { LOCAL_SERVICES, serviceBySlug } from "@/content/local";
import { getAllPages, getPageBySlug, type PageContent } from "@/lib/content";
import { descriptionFor, titleFor } from "@/lib/local-pages";
import { cityJsonLd, faqJsonLd, originalPageBreadcrumbJsonLd } from "@/lib/schema";
import { GALLERY_ALBUMS, LOAD_SIZES, MINIMUM_PRICE, SERVICES, SITE, SPECIALTY_SERVICES, SURCHARGES } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const slugs = getAllPages().map((page) => page.slug).filter(Boolean);
  // Five of the 30 local services already had a page here. The rest get theirs from LocalPage.
  return [...new Set([...slugs, ...LOCAL_SERVICES.map((service) => service.slug)])].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) {
    const service = serviceBySlug(slug);
    if (!service) return { title: "Page not found | Ruff Removal Co." };
    const title = titleFor(service);
    const description = descriptionFor(service);
    return { title, description, alternates: { canonical: `/${slug}/` }, openGraph: { title, description, url: `/${slug}/` } };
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

const BAND = "mx-auto max-w-7xl px-4 py-16 lg:py-24";
const INTRO = `mx-auto mt-4 max-w-3xl text-pretty text-center ${PROSE}`;

/** The hero's photo or clip, for the pages that do not carry their own. */
function heroMedia(page: PageContent) {
  if (page.slug === "construction-debris-removal") {
    return { image: "/images/gallery/construction-job.jpg", video: "/videos/construction-timelapse.mp4" };
  }
  if (page.slug === "demolition-hauling") {
    return { image: "/videos/demolition-timelapse-poster.jpg", video: "/videos/demolition-timelapse.mp4" };
  }
  if (page.image) return { image: page.image };
  if (page.kind === "city") {
    return { image: `/images/cities/${page.slug.replace("-wa", "").replace("-junk-removal", "")}.webp` };
  }
  return { image: page.kind === "service" ? "/images/team/ruff-truck-hero.webp" : "/images/team/ruff-truck-snow.webp" };
}

/** Lines from the old site's forms and buttons, which these pages draw for themselves. */
const LEFTOVERS = [
  "Contact Us Call Now",
  "Name Email Phone Number",
  "Fill out the form below",
  "Ready to book your removal today",
  "Request Your Quote",
];

function written(page: PageContent) {
  return page.blocks.filter((block) => !("text" in block) || !LEFTOVERS.some((line) => block.text.startsWith(line)));
}

function PricingView() {
  return (
    <section className="dog-left">
      <PageSplatter side="left" />
      <div className={BAND}>
        <h2 className={HEADING}>
          Truck <span className={ACCENT}>load prices</span>
        </h2>
        <p className={INTRO}>
          Priced by how much of our 12 × 8 × 4.5 ft truck your junk fills. You get the exact price on site before we start.
        </p>
        <div className={`mx-auto mb-16 mt-10 max-w-5xl px-5 py-3 sm:px-8 sm:py-5 lg:mb-24 ${PANEL}`}>
          <table className="w-full text-left text-base sm:text-lg">
            <thead className="text-xs uppercase tracking-[0.12em] text-ink/70 sm:text-sm">
              <tr>
                <th className="py-4 pr-3 font-bold">Load</th>
                <th className="py-4 text-right font-bold">Price</th>
              </tr>
            </thead>
            <tbody>
              {[
                { load: "Minimum", price: `\$${MINIMUM_PRICE}` },
                ...LOAD_SIZES.map((size) => ({ load: `${size.short} Load`, price: size.price })),
              ].map((row) => (
                <tr key={row.load} className="border-t border-charcoal/15 align-baseline">
                  <td className="py-4 pr-3 font-bold text-charcoal">{row.load}</td>
                  <td className="whitespace-nowrap py-4 text-right font-display text-xl text-rust sm:text-2xl">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 className={HEADING}>
          Additional <span className={ACCENT}>surcharge items</span>
        </h2>
        <p className={INTRO}>
          Some items require special handling or disposal and may include an
          additional fee.
        </p>
        <div className={`mx-auto mt-10 max-w-5xl px-5 py-3 sm:px-8 sm:py-5 ${PANEL}`}>
          <table className="w-full text-left text-base sm:text-lg">
            <thead className="text-xs uppercase tracking-[0.12em] text-ink/70 sm:text-sm">
              <tr>
                <th className="py-4 pr-3 font-bold">Item</th>
                <th className="py-4 pr-3 font-bold">Note</th>
                <th className="py-4 text-right font-bold">Cost</th>
              </tr>
            </thead>
            <tbody>
              {SURCHARGES.map((row) => (
                <tr key={row.item} className="border-t border-charcoal/15 align-baseline">
                  <td className="py-4 pr-3 font-bold text-charcoal">{row.item}</td>
                  <td className="py-4 pr-3 text-sm leading-6 text-ink/75 sm:text-base">{row.note}</td>
                  <td className="whitespace-nowrap py-4 text-right font-display text-xl text-rust sm:text-2xl">{row.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-5 lg:grid-cols-3 lg:gap-6">
          <p className={`p-6 leading-7 text-ink/80 ${SOFT_CARD}`}>
            Simple, upfront pricing with no hidden fees. Load the truck above for a
            ballpark price. The exact free quote happens on-site.
          </p>
          <p className={`p-6 leading-7 text-ink/80 ${SOFT_CARD}`}>
            Minimum pickup pricing starts at $125 depending on load size and
            location. Final pricing may vary depending on weight, materials, access,
            or special disposal requirements. Military and first responders get
            10% off.
          </p>
          <p className={`p-6 leading-7 text-ink/80 ${SOFT_CARD}`}>
            Donation and recycling pickups still cover labor, transportation, fuel,
            and hauling time. We accept all major credit and debit cards via Stripe.
          </p>
        </div>
        <p className={`mx-auto mt-10 max-w-3xl text-pretty text-center ${PROSE}`}>
          For the Bothell price sheet and what can change the quote, see{" "}
          <Link href="/junk-removal-cost-bothell/" className={LINK}>
            junk removal cost in Bothell
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

function ServicesView() {
  return (
    <>
      <section className="bg-white">
        <div className={BAND}>
          <h2 className={HEADING}>
            Our Junk Removal <span className={ACCENT}>Services</span>
          </h2>
          <p className={INTRO}>
            We handle everything from single-item pickups to full property
            cleanouts; fast, reliable, and hassle-free.
          </p>
          <div className="mt-10 lg:mt-14">
            <ServiceCards />
          </div>
        </div>
      </section>
      <section className="dog-right">
        <PageSplatter />
        <div className={BAND}>
          <h2 className={HEADING}>
            Specialty <span className={ACCENT}>Removal Services</span>
          </h2>
          <p className={INTRO}>
            Need help with one specific job? These pages explain how we handle each one.
          </p>
          <ul className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-3 lg:grid-cols-3">
            {[
              ...SPECIALTY_SERVICES,
              ...LOCAL_SERVICES.map((item) => ({ href: `/${item.slug}/`, label: item.name })).filter(
                (item) => ![...SPECIALTY_SERVICES, ...SERVICES].some((listed) => listed.href === item.href),
              ),
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`${LINK_TILE} min-h-20 sm:text-lg`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

type Photo = { src: string; alt: string };

/** Two or four photos sit two across, so no row is left half empty. */
function PhotoGrid({ images, wide = images.length === 2 || images.length === 4 }: { images: readonly Photo[]; wide?: boolean }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 lg:gap-6 ${wide ? "" : "lg:grid-cols-3"}`}>
      {images.map((image, index) => {
        // An odd photo out opens the set at full width.
        const full = wide && images.length % 2 === 1 && index === 0;
        return (
          <figure key={image.src} className={`reveal ${full ? "sm:col-span-2" : ""}`}>
            <div className={PHOTO}>
              <Image
                src={image.src}
                alt={image.alt}
                width={1200}
                height={800}
                sizes={full ? "(min-width: 80rem) 78rem, 100vw" : wide ? "(min-width: 40rem) 50vw, 100vw" : "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"}
                className={`w-full object-cover ${wide ? "aspect-[8/5]" : "aspect-[4/3]"}`}
              />
            </div>
            <figcaption className="mt-3 px-1 text-sm leading-6 text-ink/70">{image.alt}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

const BEFORE_AFTER: Photo[] = [
  { src: "/images/before-after/01.webp", alt: "Before and after storage unit cleanout" },
  { src: "/images/before-after/02.webp", alt: "Before and after junk removal" },
  { src: "/images/before-after/03.webp", alt: "Before and after junk removal" },
  { src: "/images/before-after/04.webp", alt: "Before and after junk removal" },
  { src: "/images/before-after/05.webp", alt: "Before and after junk removal" },
  { src: "/images/before-after/06.webp", alt: "Before and after property cleanout" },
  { src: "/images/before-after/07.webp", alt: "Before and after shed removal" },
];

const TRANSFORMATIONS: Photo[] = [1, 2, 3, 4].map((n) => ({
  src: `/images/video/0${n}.webp`,
  alt: `Junk removal transformation ${n}`,
}));

function GalleryView() {
  return (
    <section className="bg-white">
      <div className={BAND}>
        <p className={`mx-auto max-w-3xl text-pretty text-center ${PROSE}`}>
          From cluttered garages to full property cleanouts, we help
          homeowners and businesses reclaim their space with fast, reliable
          junk removal services.
        </p>
        <nav className="mt-8 flex flex-wrap justify-center gap-2.5" aria-label="Photo albums">
          {GALLERY_ALBUMS.map((album) => (
            <a key={album.id} href={`#${album.id}`} className={BUTTON_PILL_QUIET}>
              {album.title}
            </a>
          ))}
        </nav>
        {GALLERY_ALBUMS.map((album) => (
          <section key={album.id} id={album.id} className="mt-14 border-t border-charcoal/15 pt-10 lg:mt-20 lg:pt-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 lg:mb-8">
              <h2 className="font-display text-3xl text-charcoal sm:text-4xl lg:text-5xl">
                <Accented text={album.title} />
              </h2>
              {album.href ? (
                <Link href={album.href} className={ARROW_LINK}>
                  About this service <span aria-hidden="true">→</span>
                </Link>
              ) : null}
            </div>
            <PhotoGrid images={album.images} />
          </section>
        ))}
        <div className="mt-14 flex flex-wrap justify-center gap-2.5 lg:mt-20">
          <a href="https://www.instagram.com/ruffremovalco" target="_blank" rel="noopener noreferrer" className={`btn-shine ${BUTTON_PILL}`}>
            View our Instagram for more job transformations
          </a>
        </div>
      </div>
    </section>
  );
}

function PhotosView({ intro, images }: { intro: string; images: Photo[] }) {
  return (
    <section className="bg-white">
      <div className={BAND}>
        <p className={`mx-auto max-w-3xl text-pretty text-center ${PROSE}`}>{intro}</p>
        <div className="mt-10 lg:mt-14">
          <PhotoGrid images={images} wide />
        </div>
      </div>
    </section>
  );
}

function ContactView() {
  return (
    <section className="bg-white">
      <div className={`grid gap-5 lg:grid-cols-2 lg:gap-6 ${BAND}`}>
        <div className={`flex flex-col p-6 sm:p-10 ${SOFT_CARD}`}>
          <h2 className="font-display text-3xl leading-[1.12] text-charcoal sm:text-4xl">
            Get Your Free <span className={ACCENT}>Junk Removal Quote</span>
          </h2>
          <p className={`mt-4 ${PROSE}`}>
            Call, text, email, or book online. The owner answers the phone.
            We will get back to you as quickly as possible with a free,
            no-obligation quote.
          </p>
          <ul className="mt-6 divide-y divide-charcoal/15 border-y border-charcoal/15 text-charcoal *:py-3.5">
            <li>
              Phone:{" "}
              <a className="font-bold text-rust" href={`tel:${SITE.phoneTel}`}>
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              Email:{" "}
              <a className="break-words font-bold text-rust" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
            </li>
            <li>Hours: {SITE.hours}</li>
            <li>Licensed & insured</li>
            <li>Credit and debit cards via Stripe</li>
          </ul>
          <div className="mt-auto pt-8">
            <CtaButtons />
          </div>
        </div>
        <form className={`flex flex-col p-6 sm:p-10 ${PANEL}`} action={`mailto:${SITE.email}`} method="post" encType="text/plain">
          <h2 className="font-display text-3xl leading-[1.12] text-charcoal sm:text-4xl">
            Tell us about <span className={ACCENT}>your project</span>
          </h2>
          <label className={`mt-6 ${LABEL}`}>
            Name
            <input name="name" autoComplete="name" className={`${FIELD} min-h-13 font-normal`} />
          </label>
          <label className={`mt-4 ${LABEL}`}>
            Phone
            <input name="phone" type="tel" autoComplete="tel" className={`${FIELD} min-h-13 font-normal`} />
          </label>
          <label className={`mb-6 mt-4 ${LABEL}`}>
            What do you need removed?
            <textarea name="details" rows={6} className={`${FIELD} font-normal`} />
          </label>
          <button type="submit" className={`btn-shine mt-auto min-h-14 break-all ${BUTTON_PILL}`}>
            Email {SITE.email}
          </button>
        </form>
      </div>
    </section>
  );
}

function AboutView() {
  const photos: Photo[] = [
    { src: "/images/about/family.webp", alt: "The Ruff Removal Co. family" },
    { src: "/images/about/about-1.jpg", alt: "Ruff Removal Co. family in the dump truck" },
    { src: "/images/team/ruff-truck-hero.webp", alt: "Ruff Removal Co. wrapped dump truck" },
  ];
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-16 lg:pt-24">
        <MeetThePack />
        <div className="mt-10 grid gap-5 sm:grid-cols-3 lg:mt-14 lg:gap-6">
          {photos.map((photo) => (
            <div key={photo.src} className={`reveal ${PHOTO}`}>
              <Image src={photo.src} alt={photo.alt} width={800} height={600} className="aspect-[4/3] w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** What each page draws for itself, before its written content. */
function PageView({ page }: { page: PageContent }) {
  switch (page.slug) {
    case "services":
      return <ServicesView />;
    case "pricing":
      return <PricingView />;
    case "junk-gallery":
      return <GalleryView />;
    case "before-after-transformations":
      return (
        <PhotosView
          intro="See real before and after junk removal photos from Ruff Removal Co. across Bothell, Snohomish County, and King County."
          images={BEFORE_AFTER}
        />
      );
    case "video-transformations":
      return (
        <PhotosView
          intro="Watch-style transformation stills from real Ruff Removal Co. jobs in Bothell, Snohomish County, and King County."
          images={TRANSFORMATIONS}
        />
      );
    case "contact-us":
      return <ContactView />;
    case "about-us":
      return <AboutView />;
    case "service-areas":
      return (
        <div className="bg-white">
          <div className={BAND}>
            <ServiceAreaFinder />
          </div>
        </div>
      );
    case "faqs":
      return (
        <section className="bg-mist">
          <div className="mx-auto max-w-5xl px-4 py-16 lg:py-24">
            <FaqAccordion items={page.faqs ?? []} />
          </div>
        </section>
      );
  }
  return null;
}

/** These pages are drawn in full above; their old written content would only repeat it. */
const NO_WRITTEN = ["services", "pricing", "junk-gallery", "before-after-transformations", "video-transformations"];

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  const service = serviceBySlug(slug);
  if (!page) {
    if (!service) notFound();
    return <LocalPage service={service} />;
  }

  const faqs = page.faqs ?? [];
  const blocks = NO_WRITTEN.includes(slug)
    ? []
    : slug === "faqs"
      ? page.blocks.filter((block) => block.type !== "faq")
      : written(page);
  const jobPhotos = page.kind === "city" ? cityJobPhotosFor(slug) : undefined;

  return (
    <>
      {faqs.length ? <JsonLd data={faqJsonLd(faqs)} /> : null}
      {page.kind === "city" && page.city ? <JsonLd data={cityJsonLd(page.city, page.path)} /> : null}
      <JsonLd data={originalPageBreadcrumbJsonLd(page)} />
      {slug === "pricing" ? (
        <>
          {/* A short hero here, so the truck pulls up in view as the page opens. */}
          <section className="pinstripe bg-charcoal text-white">
            <div className="mx-auto max-w-7xl px-4 py-5 text-center sm:py-6">
              <h1 className="font-display text-3xl leading-tight sm:text-4xl">
                <Accented text={page.h1} className="text-sand" />
              </h1>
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
          imageAlt={page.imageAlt || page.h1}
          {...heroMedia(page)}
        />
      )}
      <TrustBar />
      <PageView page={page} />
      <ContentBlocks
        blocks={blocks}
        afterIntro={jobPhotos ? <CityJobPhotos key="city-job-photos" {...jobPhotos} /> : undefined}
      />
      {service ? <TownTiles service={service} /> : null}
      {page.kind === "city" ? <CityServiceTiles cityPage={page.path} /> : null}

      {page.kind === "city" && page.city ? (
        <div className="bg-white">
          <div className={BAND}>
            <CityLinks slug={slug} city={page.city} />
            {page.photoCredit ? <p className="mt-8 text-center text-xs text-ink/60">{page.photoCredit}</p> : null}
          </div>
        </div>
      ) : null}

      <CallBand
        title={
          <h2 className={BAND_HEADING}>
            Ready to clear <span className={BAND_ACCENT}>your space?</span>
          </h2>
        }
      >
        <p>
          Call or text{" "}
          <a href={`tel:${SITE.phoneTel}`} className="whitespace-nowrap font-bold underline">
            {SITE.phoneDisplay}
          </a>
          , or book online.
        </p>
      </CallBand>
    </>
  );
}
