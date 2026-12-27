import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { E_CYCLE, RULES, STATIONS, SYSTEMS } from "@/content/local/dump-sites";
import { serviceBySlug, townBySlug, localPath, type Service, type Town } from "@/content/local";
import { BAND_ACCENT, BAND_HEADING, CallBand } from "@/components/ContentBlocks";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { ARROW_LINK, HEADING, LINK, PANEL, PROSE, SOFT_CARD } from "@/components/pricing-module/brand";
import { TrustBar } from "@/components/TrustBar";
import { ServiceTiles, TownTiles } from "@/components/local/Tiles";
import { faqsFor, headlineFor, inSentence, localJsonLd, priceNotes, priceRows } from "@/lib/local-pages";
import { ITEM_BY_ID } from "@/lib/pricing-module/items";
import { REVIEWS, SITE } from "@/lib/site";

const ROW_TITLE = "font-display text-3xl leading-[1.12] text-charcoal sm:text-4xl lg:col-span-5";
const BAND = "mx-auto max-w-7xl px-4 py-14 lg:py-20";
/** Native size of the cut-out item photos, for the ones these pages use. */
const CUTOUTS: Partial<Record<string, [number, number]>> = {
  bike: [267, 168], bookcase: [144, 286], box: [168, 168], boxSpring: [454, 91], concrete: [269, 168], couch: [442, 210],
  desk: [269, 168], diningSet: [315, 197], dishwasher: [139, 186], dresser: [259, 198], dryer: [174, 206], freezer: [304, 203],
  fridge: [176, 352], hotTub: [674, 306], mattress: [454, 91], piano: [310, 248], sectional: [608, 210], stove: [170, 213],
  tire: [168, 168], treadmill: [232, 178], tv: [269, 168], washer: [170, 213],
};
/** The real review that fits each kind of job best. The rest use Tony's. */
const REVIEW_FOR: Record<string, string> = {
  "shed-removal": "Remy Shriver", "storage-unit-cleanout": "Jane Schermer", "commercial-junk-removal": "Jane Schermer",
  "office-furniture-removal": "Kelly Qi", "rental-cleanout": "KAFA", "same-day-junk-removal": "KAFA", "yard-waste-removal": "Heather Lane",
  "deck-removal": "Heather Lane", "fence-removal": "Heather Lane", "construction-debris-removal": "Heather Lane",
  "concrete-and-dirt-removal": "Heather Lane",
};

function Row({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-x-14 gap-y-5 py-10 lg:grid-cols-12 lg:py-14">
      <h2 className={ROW_TITLE}>{title}</h2>
      <div className={`space-y-5 lg:col-span-7 ${PROSE}`}>{children}</div>
    </div>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className={`grid gap-x-8 gap-y-3 p-6 text-base sm:grid-cols-2 sm:p-8 ${SOFT_CARD}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-7 text-charcoal">
          <span className="font-bold text-rust" aria-hidden="true">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Small photos on a white card. They sit below the words on a phone, so the words show first. */
function HeroPicture({ service }: { service: Service }) {
  if (service.photo) {
    return (
      <Image
        src={service.photo.src}
        alt={service.photo.alt}
        width={640}
        height={480}
        sizes="(min-width: 64rem) 32rem, calc(100vw - 2rem)"
        quality={60}
        preload
        fetchPriority="high"
        className="aspect-[4/3] w-full rounded-[20px] object-cover"
      />
    );
  }
  const items = service.cutouts ?? [];
  // Two wide things, like couches or beds, stack on a computer so they show bigger.
  const wide = items.length > 1 && items.every((id) => CUTOUTS[id]![0] > CUTOUTS[id]![1] * 1.8);
  return (
    <div className={`flex aspect-[2/1] w-full items-center justify-center gap-4 rounded-[20px] bg-white p-6 sm:p-8 lg:aspect-[3/2] ${wide ? "lg:flex-col lg:gap-6" : "lg:gap-8"}`}>
      {items.map((id) => {
        const [width, height] = CUTOUTS[id]!;
        return (
          // Already 2 to 22 KB each, so they skip the image resizer.
          <Image key={id} src={`/images/pricing/items/${id}.webp`} alt={ITEM_BY_ID[id].name} width={width} height={height} unoptimized loading="eager" className="h-auto max-h-full w-auto min-h-0 min-w-0 max-w-full shrink object-contain" />
        );
      })}
    </div>
  );
}

function Crumbs({ service, town }: { service: Service; town?: Town }) {
  const link = "inline-flex min-h-11 items-center hover:underline";
  return (
    <nav aria-label="Breadcrumb" className="text-sm font-semibold text-white/75">
      <ol className="flex flex-wrap items-center gap-x-2">
        <li><Link href="/" className={link}>Home</Link></li>
        <li aria-hidden="true">/</li>
        <li><Link href="/services/" className={link}>Services</Link></li>
        <li aria-hidden="true">/</li>
        {town ? (
          <>
            <li><Link href={`/${service.slug}/`} className={link}>{service.name}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-sand">{town.name}</li>
          </>
        ) : (
          <li aria-current="page" className="text-sand">{service.name}</li>
        )}
      </ol>
    </nav>
  );
}

function DumpSites({ service, town }: { service: Service; town: Town }) {
  const sites = town.stations.map((id) => STATIONS[id]);
  const systems = [...new Set(sites.map((site) => site.system))];
  const rules = [...new Set(systems.map((system) => RULES[service.waste][system]))];
  return (
    <Row title={<>Want to haul it <span className="text-rust">yourself?</span></>}>
      <p>
        You can. If you have a truck and the time, {sites.length === 1 ? "this public dump site is" : "these public dump sites are"} an
        option from {town.name}:
      </p>
      <ul className="space-y-2">
        {sites.map((site) => (
          <li key={site.name}>
            <strong className="text-charcoal">{site.name}</strong>, {site.address}
          </li>
        ))}
      </ul>
      {rules.map((rule) => <p key={rule}>{rule}</p>)}
      {sites.some((site) => site.dropBox) ? <p>Drop boxes are only open some days, so check before you drive out.</p> : null}
      <p className="flex flex-wrap gap-x-6 gap-y-1">
        {[...systems.map((system) => SYSTEMS[system]), ...(service.waste === "electronics" ? [E_CYCLE] : [])].map((item) => (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center ${LINK}`}>
            {item.label}
          </a>
        ))}
      </p>
    </Row>
  );
}

const CARD_LINK = "flex min-h-11 items-center border-b border-charcoal/10 py-2 font-semibold text-rust hover:underline";

/** One service in one town, or the service's main page when no town is given. */
export function LocalPage({ service, town }: { service: Service; town?: Town }) {
  const name = inSentence(service);
  const headline = headlineFor(service, town);
  const at = headline.lastIndexOf(town ? town.name : "Snohomish");
  const review = REVIEWS.find((item) => item.name === (REVIEW_FOR[service.slug] ?? "Tony Rhodes"))!;
  const rows = priceRows(service);

  return (
    <>
      <JsonLd data={localJsonLd(service, town)} />
      <section className="pinstripe bg-charcoal text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-x-14 gap-y-10 px-4 pb-12 pt-4 lg:grid-cols-12 lg:pb-20 lg:pt-8">
          <div className="lg:col-span-7">
            <Crumbs service={service} town={town} />
            <h1 className="mt-5 font-display text-4xl leading-[1.05] sm:text-5xl xl:text-6xl">
              {headline.slice(0, at)}
              <span className="text-sand">{headline.slice(at)}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-7 text-white/90 sm:text-xl sm:leading-8">
              {service.lede}
              {town ? `, ${town.span}` : ""}. Open 24 hours, 7 days a week.
            </p>
            <div className="mt-7">
              <CtaButtons tone="dark" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroPicture service={service} />
          </div>
        </div>
      </section>
      <TrustBar />

      <section className="bg-white">
        <div className="mx-auto max-w-7xl divide-y divide-charcoal/15 px-4 py-4 lg:py-8">
          <Row title={town ? <>{service.localTitle} in <span className="text-rust">{town.name}</span></> : <>We do the <span className="text-rust">heavy part</span></>}>
            {town ? <p className="text-charcoal">{town.notes[service.note]}</p> : null}
            {service.intro.map((text) => <p key={text}>{text}</p>)}
          </Row>
          <Row title={<>What we <span className="text-rust">take</span></>}>
            <CheckList items={service.takes} />
          </Row>
          <Row title={<>How it <span className="text-rust">works</span></>}>
            <p>{service.how}</p>
            <h3 className="pt-2 font-display text-xl text-charcoal">Before we get there</h3>
            <CheckList items={service.prep} />
          </Row>
        </div>
      </section>

      <section className="bg-mist">
        <div className={BAND}>
          <h2 className={HEADING}>
            What {name} costs{town ? <> in <span className="text-rust">{town.name}</span></> : null}
          </h2>
          <div className={`mx-auto mt-8 max-w-3xl divide-y divide-charcoal/15 px-5 sm:px-8 ${PANEL}`}>
            {rows.map((row) => (
              <div key={row.label} className="flex items-baseline justify-between gap-6 py-4">
                <p className="font-bold text-charcoal">
                  {row.label}
                  {row.detail ? <span className="block text-sm font-normal leading-6 text-ink/75">{row.detail}</span> : null}
                </p>
                <p className="shrink-0 text-right font-display text-xl text-rust sm:text-2xl">{row.price}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-5 max-w-3xl space-y-2 text-center text-ink/75">
            <p>These are ballpark prices. You get the exact price, free, before any work starts.</p>
            <p>{priceNotes(service).join(" ")}</p>
            <p>
              <Link href="/pricing/#estimate" className={ARROW_LINK}>
                Price your own load <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${BAND} grid items-center gap-8 lg:grid-cols-12`}>
          <blockquote className="lg:col-span-8">
            <p className="font-display text-2xl leading-snug text-charcoal sm:text-3xl">“{review.text}”</p>
            <footer className="mt-4 font-semibold text-ink/75">{review.name}, {review.date}</footer>
          </blockquote>
          <p className="text-lg font-bold text-charcoal lg:col-span-4 lg:text-right">
            <span className="block font-display text-5xl text-rust">5.0 ★</span>
            from 193 Google reviews
          </p>
        </div>
      </section>

      {town ? (
        <section className="border-t border-charcoal/10 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4 lg:py-8">
            <DumpSites service={service} town={town} />
          </div>
        </section>
      ) : null}

      <section className="bg-mist">
        <div className="mx-auto max-w-5xl px-4 py-14 lg:py-20">
          <h2 className={`mb-8 ${HEADING}`}>
            Common <span className="text-rust">questions</span>
          </h2>
          <FaqAccordion items={faqsFor(service, town)} />
        </div>
      </section>

      {town ? (
        <section className="bg-white">
          <div className={`${BAND} grid gap-5 lg:grid-cols-2 lg:gap-6`}>
            <div className={`p-6 sm:p-8 ${SOFT_CARD}`}>
              <h2 className="font-display text-2xl text-charcoal">More we haul in {town.name}</h2>
              <ul className="mt-4">
                {service.related.map((slug) => {
                  const other = serviceBySlug(slug)!;
                  return (
                    <li key={slug}>
                      <Link href={localPath(other, town)} className={CARD_LINK}>{other.name} in {town.name}</Link>
                    </li>
                  );
                })}
              </ul>
              <Link href={`${town.cityPage}#services`} className="mt-3 flex min-h-11 items-center font-bold text-rust hover:underline">
                See everything we haul here
              </Link>
            </div>
            <div className={`p-6 sm:p-8 ${SOFT_CARD}`}>
              <h2 className="font-display text-2xl text-charcoal">{service.name} nearby</h2>
              <ul className="mt-4">
                {town.nearby.slice(0, 5).map((slug) => {
                  const other = townBySlug(slug)!;
                  return (
                    <li key={slug}>
                      <Link href={localPath(service, other)} className={CARD_LINK}>{service.name} in {other.name}</Link>
                    </li>
                  );
                })}
              </ul>
              <Link href={`/${service.slug}/`} className="mt-3 flex min-h-11 items-center font-bold text-rust hover:underline">
                See all 30 towns
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <>
          <TownTiles service={service} />
          <ServiceTiles title={<>Also on the <span className="text-rust">truck</span></>} services={service.related.map((slug) => serviceBySlug(slug)!)} />
        </>
      )}

      <CallBand
        title={
          <h2 className={BAND_HEADING}>
            Ready when <span className={BAND_ACCENT}>you are</span>
          </h2>
        }
      >
        <p>
          Call or text{" "}
          <a href={`tel:${SITE.phoneTel}`} className="whitespace-nowrap font-bold underline">{SITE.phoneDisplay}</a>
          {town ? `, tell us what you have in ${town.name}, and we will give you a free price.` : ", tell us what you have, and we will give you a free price."}
        </p>
      </CallBand>
    </>
  );
}
