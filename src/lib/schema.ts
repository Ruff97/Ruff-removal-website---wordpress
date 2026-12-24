import { CITIES, MORE_AREAS, SITE } from "@/lib/site";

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
