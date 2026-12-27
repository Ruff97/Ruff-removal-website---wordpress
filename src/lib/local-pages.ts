import { TOWNS, localPath, type Service, type Town } from "@/content/local";
import type { PriceExample } from "@/content/local/types";
import { estimate, lowerFirst, NO_EXTRAS } from "@/lib/pricing-module/estimate";
import { ITEM_BY_ID, type LoadPiece } from "@/lib/pricing-module/items";
import { HOT_TUB_DEMO, STAIRS_PER_FLIGHT } from "@/lib/pricing-module/pricing";
import { getPageBySlug } from "@/lib/content";
import { LOAD_SIZES, MINIMUM_PRICE, SITE } from "@/lib/site";

export type PriceRow = { label: string; price: string; detail?: string };

const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;

/** "Couch Removal" in the middle of a sentence. TV keeps its capitals. */
export const inSentence = (service: Service) =>
  service.name.split(" ").map((word) => (word === "TV" ? word : word.toLowerCase())).join(" ");

export const listOf = (words: readonly string[]) =>
  words.length < 2 ? words.join("") : `${words.slice(0, -1).join(", ")} and ${words.at(-1)}`;

/** The truck tool's own price for a sample load, so the two can never disagree. */
function rowOf(example: PriceExample): PriceRow {
  const pieces: LoadPiece[] = example.load.flatMap(([itemId, count]) =>
    // Hot tubs count seats, and loose piles count cubic feet, so those are one piece.
    ITEM_BY_ID[itemId].units
      ? [{ uid: itemId, itemId, units: count }]
      : Array.from({ length: count }, (_, at) => ({ uid: `${itemId}${at}`, itemId, units: 1 })),
  );
  const result = estimate(pieces, { ...NO_EXTRAS, hotTubDemo: Boolean(example.hotTubDemo) });
  const fees = result.surchargeLines.map((line) =>
    line.amountMax ? `${lowerFirst(line.label)}, $${line.amount} to $${line.amountMax}` : `${lowerFirst(line.label)}, ${line.detail}`,
  );
  return {
    label: example.label,
    price: result.totalMax > result.total ? `${dollars(result.total)} to ${dollars(result.totalMax)}` : dollars(result.total),
    detail: fees.length ? `Fees included: ${fees.join(", and ")}` : undefined,
  };
}

/** Sample prices for a service. Whole cleanouts show the four load sizes. */
export function priceRows(service: Service): PriceRow[] {
  if (service.examples.length) return service.examples.map(rowOf);
  return LOAD_SIZES.map((size) => ({ label: size.name, price: size.price, detail: size.blurb }));
}

export function priceNotes(service: Service): string[] {
  const stairs = service.examples.some((example) => example.load.some(([itemId]) => ITEM_BY_ID[itemId].stairs));
  return [
    ...(service.priceNote ? [service.priceNote] : []),
    ...(service.slug === "hot-tub-removal" ? [`Cutting a tub down adds $${HOT_TUB_DEMO.min} to $${HOT_TUB_DEMO.max}.`] : []),
    ...(stairs ? [`Stairs can add $${STAIRS_PER_FLIGHT} an item for each flight.`] : []),
    "Military and first responders get 10% off.",
  ];
}

export function faqsFor(service: Service, town?: Town) {
  const rows = priceRows(service);
  const samples = rows.slice(0, service.examples.length ? 2 : 4).map((row) => `${lowerFirst(row.label)}: ${row.price}`);
  const place = town ? town.name : "Snohomish and King County";
  const faqs = [
    {
      q: `How much does ${inSentence(service)} cost in ${place}?`,
      a: `Here is a rough idea. ${samples.map((text) => text[0].toUpperCase() + text.slice(1)).join(". ")}. We give you the exact price, free, before any work starts.`,
    },
    ...service.faqs,
  ];
  if (town) {
    const near = town.nearby.slice(0, 3).map((slug) => TOWNS.find((other) => other.slug === slug)!.name);
    faqs.push({
      q: `Which parts of ${town.name} do you cover?`,
      a: `All of it, including ${listOf(town.areas)}. We also serve ${listOf(near)}.`,
    });
  }
  return faqs;
}

/** Older pages already named for Bothell. The new Bothell page says which part of town instead. */
const olderBothellPage = (service: Service) => getPageBySlug(service.slug)?.seoTitle.includes("Bothell");

export function headlineFor(service: Service, town?: Town) {
  if (!town) return `${service.name} in Snohomish and King County`;
  if (town.slug === "bothell-wa" && olderBothellPage(service)) return `${service.name}, Canyon Park to Downtown Bothell`;
  return `${service.name} in ${town.name}, WA`;
}

/** Google cuts titles near 60 letters, so the name is shortened or dropped when it does not fit. */
export function titleFor(service: Service, town?: Town) {
  const headline = town ? headlineFor(service, town) : `${service.name} in Snohomish & King County`;
  for (const ending of [" | Ruff Removal Co.", " | Ruff Removal"]) {
    if (headline.length + ending.length <= 60) return headline + ending;
  }
  return headline;
}

export function descriptionFor(service: Service, town?: Town) {
  const place = town ? `${town.name}, WA` : "Snohomish and King County";
  const start = `${service.meta} in ${place}.`;
  const middle = ` Pickups from $${MINIMUM_PRICE}. Veteran owned, open 24/7.`;
  const end = ` Call or text ${SITE.phoneDisplay}.`;
  return [start, middle, end].join("").length <= 158 ? start + middle + end : `${start} Veteran owned, open 24/7.${end}`;
}

export function localJsonLd(service: Service, town?: Town) {
  const path = town ? localPath(service, town) : `/${service.slug}/`;
  const url = `${SITE.url}${path}`;
  const crumbs = [
    { name: "Home", item: `${SITE.url}/` },
    { name: "Services", item: `${SITE.url}/services/` },
    { name: service.name, item: `${SITE.url}/${service.slug}/` },
    ...(town ? [{ name: town.name, item: url }] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: headlineFor(service, town),
        serviceType: service.name,
        description: descriptionFor(service, town),
        url,
        provider: { "@id": `${SITE.url}/#business` },
        areaServed: town
          ? { "@type": "City", name: `${town.name}, WA`, containedInPlace: { "@type": "AdministrativeArea", name: `${town.county}, WA` } }
          : ["Snohomish County, WA", "King County, WA"].map((name) => ({ "@type": "AdministrativeArea", name })),
        offers: {
          "@type": "Offer",
          priceSpecification: { "@type": "PriceSpecification", minPrice: MINIMUM_PRICE, priceCurrency: "USD" },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, at) => ({ "@type": "ListItem", position: at + 1, ...crumb })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqsFor(service, town).map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
}
