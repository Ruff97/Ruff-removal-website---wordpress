import type { ContentBlock } from "@/lib/content";
import Link from "next/link";
import { CITIES, SITE } from "@/lib/site";

function linkPhone(text: string) {
  const parts = text.split(SITE.phoneDisplay);
  if (parts.length === 1) return text;
  return parts.flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <a
            key={`${index}-phone`}
            href={`tel:${SITE.phoneTel}`}
            className="font-bold text-rust underline"
          >
            {SITE.phoneDisplay}
          </a>,
          part,
        ],
  );
}

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} id={anchor(block.text)} className="scroll-mt-28 pt-4 font-display text-3xl text-charcoal sm:text-4xl">
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={index} id={anchor(block.text)} className="scroll-mt-28 pt-2 font-display text-2xl text-charcoal sm:text-3xl">
              {block.text}
            </h3>
          );
        }
        if (block.type === "h4") {
          return (
            <h4 key={index} className="pt-1 text-lg font-bold uppercase tracking-wide text-charcoal">
              {block.text}
            </h4>
          );
        }
        if (block.type === "p") {
          return (
            <p key={index} className="text-base leading-7 text-ink/85">
              {linkPhone(block.text)}
            </p>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="grid gap-2 sm:grid-cols-2">
              {block.items.map((item) => {
                // A city name in a list links to that city's page.
                const city = CITIES.find((c) => c.name === item);
                return city ? (
                  <li key={item}>
                    <Link
                      href={city.href}
                      className="block border-2 border-charcoal bg-cream px-4 py-3 text-sm font-bold leading-6 text-rust hover:bg-sand"
                    >
                      {item} junk removal →
                    </Link>
                  </li>
                ) : (
                  <li
                    key={item}
                    className="border-2 border-charcoal bg-cream px-4 py-3 text-sm leading-6 text-ink/85"
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          );
        }
        if (block.type === "faq") {
          return (
            <div key={index} className="space-y-3">
              {block.items.map((item) => (
                <details
                  key={item.q}
                  className="border-2 border-charcoal bg-cream px-4 py-3"
                >
                  <summary className="cursor-pointer font-bold text-charcoal">
                    {item.q}
                  </summary>
                  <p className="mt-2 text-sm leading-6 text-ink/85">{item.a}</p>
                </details>
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

// Heading text to a link anchor, e.g. "Our Story" -> "our-story".
function anchor(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
