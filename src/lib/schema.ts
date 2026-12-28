import type { PageContent } from "@/lib/content";
import { CITIES, MORE_AREAS, SERVICES, SITE } from "@/lib/site";

type Crumb = { name: string; item: string };

const HOME_CRUMB: Crumb = { name: "Home", item: `${SITE.url}/` };

/** Same ListItem shape the newer local pages already emit. */
export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, at) => ({ "@type": "ListItem", position: at + 1, ...crumb })),
  };
}

/** Breadcrumbs for the original WordPress routes. Newer local pages keep their own graph. */
export function originalPageBreadcrumbJsonLd(page: Pick<PageContent, "slug" | "path" | "kind" | "wpTitle" | "city">) {
  if (page.path === "/") return breadcrumbJsonLd([HOME_CRUMB]);

  const crumbs: Crumb[] = [HOME_CRUMB];
  const current = { name: page.kind === "city" ? (page.city ?? page.wpTitle) : page.wpTitle, item: `${SITE.url}${page.path}` };

  if (page.kind === "city") {
    crumbs.push({ name: "Service Areas", item: `${SITE.url}/service-areas/` }, current);
  } else if (page.kind === "service" && page.slug !== "services") {
    crumbs.push({ name: "Services", item: `${SITE.url}/services/` }, current);
  } else {
    crumbs.push(current);
  }

  return breadcrumbJsonLd(crumbs);
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phoneTel,
    email: SITE.email,
    image: `${SITE.url}/images/brand/logo.webp`,
    logo: `${SITE.url}/images/brand/logo.webp`,
    description: SITE.description,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Snohomish County, WA" },
      { "@type": "AdministrativeArea", name: "King County, WA" },
      ...CITIES.map((city) => ({ "@type": "City", name: `${city.name}, WA` })),
      ...MORE_AREAS.map((area) => ({ "@type": "Place", name: `${area.name}, WA` })),
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: [SITE.bookingUrl],
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// Schema for one city page: the business, plus each core service, with
// areaServed set to that city so search engines tie the page to the town.
export function cityJsonLd(city: string, path: string) {
  const area = {
    "@type": "City",
    name: `${city}, WA`,
    containedInPlace: { "@type": "State", name: "Washington" },
  };
  const pageUrl = `${SITE.url}${path}`;
  const business = {
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phoneTel,
    email: SITE.email,
    image: `${SITE.url}/images/brand/logo.webp`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: "US",
    },
    areaServed: area,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "Service",
        "@id": `${pageUrl}#junk-removal`,
        name: `Junk Removal in ${city}, WA`,
        serviceType: "Junk removal",
        url: pageUrl,
        provider: { "@id": `${SITE.url}/#business` },
        areaServed: area,
      },
      ...SERVICES.map((service) => ({
        "@type": "Service",
        "@id": `${pageUrl}#${service.slug}`,
        name: `${service.title} in ${city}, WA`,
        serviceType: service.title,
        description: service.summary,
        url: `${SITE.url}${service.href}`,
        provider: { "@id": `${SITE.url}/#business` },
        areaServed: area,
      })),
    ],
  };
}
