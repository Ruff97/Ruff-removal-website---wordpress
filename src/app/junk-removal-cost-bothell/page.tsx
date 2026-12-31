import type { Metadata } from "next";
import Link from "next/link";
import { PageSplatter } from "@/components/CamoSplatter";
import { BAND_ACCENT, BAND_HEADING, CallBand } from "@/components/ContentBlocks";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ACCENT, ARROW_LINK, HEADING, LINK, PANEL, PROSE, SOFT_CARD } from "@/components/pricing-module/brand";
import { TrustBar } from "@/components/TrustBar";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/schema";
import { LOAD_SIZES, MINIMUM_PRICE, SITE, SURCHARGES } from "@/lib/site";

const PATH = "/junk-removal-cost-bothell/";
const TITLE = "Junk Removal Cost in Bothell, WA | Prices & What Affects Them | Ruff Removal Co";
const DESCRIPTION =
  "Junk removal in Bothell starts at $125. See load prices, extra fees, and what affects your quote. Free on site estimate. Call (425) 522-3063.";
const H1 = "How much does junk removal cost in Bothell?";
const BAND = "mx-auto max-w-7xl px-4 py-16 lg:py-24";
const INTRO = `mx-auto mt-4 max-w-3xl text-pretty text-center ${PROSE}`;

const quarter = LOAD_SIZES[0];
const half = LOAD_SIZES[1];
const threeQuarter = LOAD_SIZES[2];
const full = LOAD_SIZES[3];

const COST_FAQS = [
  {
    q: "How much does junk removal cost in Bothell?",
    a: `Pricing is based on how much of our 12 × 8 × 4.5 ft dump truck your junk fills. The minimum pickup is $${MINIMUM_PRICE}. A quarter load is ${quarter.price}, a half load is ${half.price}, a three quarter load is ${threeQuarter.price} and a full load is ${full.price}. You get the exact price on site before we start. Military and first responders get 10% off.`,
  },
  {
    q: "Do you charge by the hour for junk removal?",
    a: "No. We price by how much of the truck the load fills, not by the hour. We give you the exact price on site before any work begins.",
  },
  {
    q: "Which items have extra fees?",
    a: `Tires are ${SURCHARGES[0].cost} each. Paint is $3 per gallon, by container size. A piano is ${SURCHARGES[2].cost}. A mattress, box spring, or couch with mattress is ${SURCHARGES[3].cost} each. Hot tub removal is ${SURCHARGES[4].cost} per seat. A fridge, freezer, or AC unit is ${SURCHARGES[5].cost} for Freon recycling. Oil, gas, and other hazardous items are quoted up front.`,
  },
  {
    q: "What can change the junk removal price?",
    a: "The price depends on how much truck space the load takes, the weight and material, special items with set fees, access and labor, and location and sorting. Concrete, dirt, and drywall cost more because the dump charges more for weight. A quarter bed of concrete or dirt is priced as a half load.",
  },
  {
    q: "Are there hidden fees or cancellation fees?",
    a: "No. Pricing is upfront with no hidden fees. There are no fees to reschedule or cancel. The on site estimate is free.",
  },
] as const;

const PRICE_FACTORS = [
  {
    title: "How much truck space it takes",
    text: "We price by how much of the 12 × 8 × 4.5 ft dump truck the load fills, not by the hour. A few items can stay at the minimum. A fuller truck moves up through the quarter, half, three quarter, and full load prices.",
  },
  {
    title: "Weight and material",
    text: "Concrete, dirt, and drywall cost more because the dump charges more for weight. A quarter bed of concrete or dirt is priced as a half load.",
  },
  {
    title: "Special items with set fees",
    text: "Some items have a set fee on top of the load price. That includes tires, paint, pianos, mattresses, box springs, couches with mattresses, hot tubs, and fridges, freezers, or AC units that need Freon recycling. Oil, gas, and other hazardous items are quoted up front.",
  },
  {
    title: "Access and labor",
    text: "A long walk from the item to the truck, stairs, or tight spaces take more time and labor, which can add to the price. If items are organized and easy to reach, that can lower the quote.",
  },
  {
    title: "Location and sorting",
    text: `Minimum pickup pricing starts at $${MINIMUM_PRICE} depending on load size and location. Yard waste cannot be mixed with household junk, so it has to be separated.`,
  },
] as const;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

export default function JunkRemovalCostBothellPage() {
  return (
    <>
      <JsonLd data={faqJsonLd([...COST_FAQS])} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", item: `${SITE.url}/` },
          { name: "Pricing", item: `${SITE.url}/pricing/` },
          { name: "Junk removal cost in Bothell", item: `${SITE.url}${PATH}` },
        ])}
      />
      <PageHero
        eyebrow="Bothell junk removal"
        title={H1}
        lede="We price by how much of our 12 × 8 × 4.5 ft dump truck your load fills, not by the hour. You get the exact price on site before any work begins."
        image="/images/team/ruff-truck-hero.webp"
        imageAlt="Ruff Removal Co. wrapped dump truck"
      />
      <TrustBar />

      <section className="bg-white">
        <div className={BAND}>
          <h2 className={HEADING}>
            Priced by the <span className={ACCENT}>truck load</span>
          </h2>
          <p className={INTRO}>
            Junk removal in Bothell is priced by how much of the 12 × 8 × 4.5 ft dump truck the load fills, not by the hour.
            We give you the exact price on site before any work begins.
          </p>
        </div>
      </section>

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
                  { load: "Minimum", price: `$${MINIMUM_PRICE}` },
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
            Some items require special handling or disposal and may include an additional fee.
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
          <p className={`mx-auto mt-10 max-w-3xl text-pretty text-center ${PROSE}`}>
            Military and first responders get 10% off.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className={BAND}>
          <h2 className={HEADING}>
            5 things that affect <span className={ACCENT}>your price</span>
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
            {PRICE_FACTORS.map((factor) => (
              <div key={factor.title} className={`p-6 sm:p-8 ${SOFT_CARD}`}>
                <h3 className="font-display text-2xl leading-tight text-charcoal">{factor.title}</h3>
                <p className="mt-3 leading-7 text-ink/75">{factor.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dog-right">
        <PageSplatter />
        <div className={BAND}>
          <h2 className={HEADING}>
            No hidden <span className={ACCENT}>fees</span>
          </h2>
          <p className={INTRO}>
            Simple, upfront pricing with no hidden fees. There are no fees to reschedule or cancel. The on site estimate is free.
          </p>
          <div className="mt-8 flex flex-col items-center gap-5">
            <CtaButtons />
            <Link href="/pricing/#estimate" className={ARROW_LINK}>
              Try the price estimator <span aria-hidden="true">→</span>
            </Link>
            <p className={PROSE}>
              Call or text{" "}
              <a href={`tel:${SITE.phoneTel}`} className={LINK}>
                {SITE.phoneDisplay}
              </a>
              , or book online.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-5xl px-4 py-16 lg:py-24">
          <h2 className={HEADING}>
            Cost <span className={ACCENT}>questions</span>
          </h2>
          <div className="mt-10">
            <FaqAccordion items={COST_FAQS} />
          </div>
        </div>
      </section>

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
