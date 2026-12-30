import { PageSplatter } from "@/components/CamoSplatter";
import Link from "next/link";
import type { ReactNode } from "react";
import { Accented } from "@/components/Accented";
import { CtaButtons } from "@/components/CtaButtons";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ACCENT, HEADING, LINK_TILE, PROSE, SOFT_CARD } from "@/components/pricing-module/brand";
import type { ContentBlock } from "@/lib/content";
import { CITIES, SITE } from "@/lib/site";

type Faq = Extract<ContentBlock, { type: "faq" }>["items"];

/** One headline and everything under it, up to the next headline. */
type Group = {
  level: 2 | 3;
  heading?: string;
  body: ContentBlock[];
  /** Small headings with their text, shown as cards. */
  cards: { title: string; body: ContentBlock[] }[];
  faq?: Faq;
};

function group(blocks: ContentBlock[]): Group[] {
  const groups: Group[] = [];
  const open = (level: 2 | 3, heading?: string) => {
    const next: Group = { level, heading, body: [], cards: [] };
    groups.push(next);
    return next;
  };
  let current: Group | undefined;
  for (const block of blocks) {
    if (block.type === "h2" || block.type === "h3") {
      current = open(block.type === "h2" ? 2 : 3, block.text);
      continue;
    }
    current ??= open(2);
    if (block.type === "h4") current.cards.push({ title: block.text, body: [] });
    else if (block.type === "faq") current.faq = block.items;
    else (current.cards.at(-1) ?? current).body.push(block);
  }
  return groups;
}

const isPhone = (block: ContentBlock) => block.type === "p" && block.text === SITE.phoneDisplay;

function kindOf(item: Group) {
  if (item.faq) return "faq";
  if (item.cards.length) return "cards";
  if (item.body.some(isPhone)) return "call";
  return "text";
}

function linkPhone(text: string) {
  const parts = text.split(SITE.phoneDisplay);
  if (parts.length === 1) return text;
  return parts.flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <a key={`${index}-phone`} href={`tel:${SITE.phoneTel}`} className="whitespace-nowrap font-bold text-rust underline">
            {SITE.phoneDisplay}
          </a>,
          part,
        ],
  );
}

/** Heading text to a link anchor, e.g. "Our Story" -> "our-story". */
function anchor(text?: string) {
  return text?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function List({ items }: { items: string[] }) {
  // City names become tiles that open that city's page.
  const cities = items.map((item) => CITIES.find((city) => city.name === item));
  if (cities.every(Boolean)) {
    return (
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {cities.map((city) => (
          <li key={city!.name}>
            <Link href={city!.href} className={LINK_TILE} aria-label={`${city!.name} junk removal`}>
              {city!.name}
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className={`grid gap-x-8 gap-y-3.5 p-6 sm:grid-cols-2 sm:p-8 ${SOFT_CARD}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-7 text-charcoal">
          <svg viewBox="0 0 20 20" className="mt-1 h-5 w-5 shrink-0 text-rust" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 10.5l4 4 8-9" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Body({ blocks, className = PROSE }: { blocks: ContentBlock[]; className?: string }) {
  return blocks.map((block, index) => {
    if (block.type === "ul") return <List key={index} items={block.items} />;
    if (block.type === "p") {
      return (
        <p key={index} className={className}>
          {linkPhone(block.text)}
        </p>
      );
    }
    return null;
  });
}

function Title({ item, className, accent = ACCENT }: { item: Group; className: string; accent?: string }) {
  if (!item.heading) return null;
  const Tag = `h${item.level}` as const;
  return (
    <Tag id={anchor(item.heading)} className={className}>
      <Accented text={item.heading} className={accent} />
    </Tag>
  );
}

/** Rows of text: the headline on the left, the words on the right, a thin line between rows. */
function TextRows({ items, dog }: { items: Group[]; dog: boolean }) {
  return (
    <section className={dog ? "dog-left" : "bg-white"}>
      {dog ? <PageSplatter side="left" /> : null}
      <div className="mx-auto max-w-7xl divide-y divide-charcoal/15 px-4 py-6 lg:py-10">
        {items.map((item, index) =>
          item.heading ? (
            <div key={index} className="grid gap-x-14 gap-y-5 py-10 lg:grid-cols-12 lg:py-14">
              <Title item={item} className="font-display text-3xl leading-[1.12] text-charcoal sm:text-4xl lg:col-span-5 lg:text-[2.75rem]" />
              <div className="space-y-5 lg:col-span-7">
                <Body blocks={item.body} />
              </div>
            </div>
          ) : (
            <div key={index} className="mx-auto max-w-4xl space-y-4 py-10 text-pretty text-center lg:py-14">
              <Body blocks={item.body} className="text-lg leading-8 text-ink/80 sm:text-xl sm:leading-9" />
            </div>
          ),
        )}
      </div>
    </section>
  );
}

/** Cards in rows of two or three, or four short ones side by side. A short last row sits in the middle. */
function Cards({ item, dog }: { item: Group; dog: boolean }) {
  const CardTitle = item.level === 2 ? "h3" : "h4";
  const columns = item.cards.length % 3 === 1 ? "" : "lg:*:w-[calc((100%-3rem)/3)]";
  return (
    <section className={dog ? "dog-right" : "bg-white"}>
      {dog ? <PageSplatter /> : null}
      <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
        <Title item={item} className={HEADING} />
        {item.body.length ? (
          <div className="mx-auto mt-4 max-w-2xl space-y-4 text-pretty text-center">
            <Body blocks={item.body} />
          </div>
        ) : null}
        <div className={`mt-10 flex flex-wrap justify-center gap-5 *:w-full md:*:w-[calc((100%-1.25rem)/2)] lg:mt-14 lg:gap-6 lg:*:w-[calc((100%-1.5rem)/2)] ${columns}`}>
          {item.cards.map((card) => (
            <div key={card.title} className={`reveal p-6 sm:p-8 ${SOFT_CARD}`}>
              <CardTitle className="font-display text-2xl leading-tight text-charcoal">{card.title}</CardTitle>
              <div className="mt-3 space-y-3">
                <Body blocks={card.body} className="leading-7 text-ink/75" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A dark band that asks for the call. */
export function CallBand({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="pinstripe bg-charcoal text-white">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center lg:py-24">
        {title}
        <div className="mt-4 space-y-2 text-pretty text-lg leading-8 text-white/90 sm:text-xl">{children}</div>
        <div className="mt-8 flex flex-col sm:items-center">
          <CtaButtons tone="dark" />
        </div>
      </div>
    </section>
  );
}

export const BAND_HEADING = "font-display text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl";
export const BAND_ACCENT = "slide-in text-sand";

/** A page's written content, laid out as full-width sections. */
export function ContentBlocks({ blocks, afterIntro }: { blocks: ContentBlock[]; afterIntro?: ReactNode }) {
  // Rows of text that follow each other share one section.
  const sections: { kind: ReturnType<typeof kindOf>; items: Group[] }[] = [];
  for (const item of group(blocks)) {
    const kind = kindOf(item);
    const last = sections.at(-1);
    if (kind === "text" && last?.kind === "text") last.items.push(item);
    else sections.push({ kind, items: [item] });
  }
  const firstText = sections.findIndex((section) => section.kind === "text");

  const rendered = sections.map(({ kind, items }, index) => {
    const [item] = items;
    if (kind === "text") return <TextRows key={index} items={items} dog={index === firstText && items.length > 1} />;
    if (kind === "cards") return <Cards key={index} item={item} dog={firstText < 0} />;
    if (kind === "call") {
      return (
        <CallBand key={index} title={<Title item={item} className={BAND_HEADING} accent={BAND_ACCENT} />}>
          {item.body.map((block, at) => (block.type === "p" && !isPhone(block) ? <p key={at}>{block.text}</p> : null))}
        </CallBand>
      );
    }
    return (
      <section key={index} className="bg-mist">
        <div className="mx-auto max-w-5xl px-4 py-16 lg:py-24">
          <Title item={item} className={HEADING} />
          {item.body.length ? (
            <div className="mx-auto mt-4 max-w-2xl space-y-3 text-pretty text-center">
              <Body blocks={item.body} />
            </div>
          ) : null}
          <div className="mt-10">
            <FaqAccordion items={item.faq ?? []} />
          </div>
        </div>
      </section>
    );
  });

  if (!afterIntro) return rendered;

  // City pages open with the intro and the first written section; photos sit after that.
  const insertAt = (firstText >= 0 ? firstText : -1) + 1;
  return [...rendered.slice(0, insertAt), afterIntro, ...rendered.slice(insertAt)];
}
