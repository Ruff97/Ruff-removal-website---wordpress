import { ACCENT } from "@/components/pricing-module/brand";

/** Endings that belong together, longest first. */
const PHRASES = [
  /Ruff Removal Co\.?( Makes)?\??$/,
  // What follows the last comma, as in "…, from Rucker Hill to Silver Lake" or "…, Open 24 Hours".
  /(?<=, )(from|in|between|a|open|nights|day|any|plus) [^,]*$/i,
  /(?<= across )Bothell, .*$/,
  /(?<=^Ready .* in )[A-Z].*\?$/,
  /whole house cleanouts$/i,
  /junk removal quote$/i,
  /hot tub( job)?\??$/i,
  /(?<= )(works|pricing|transformations)$/i,
];
const SMALL = new Set(["a", "an", "the", "or", "and", "&", "of", "to", "in", "with", "for", "we", "us", "can"]);

/** Splits a headline into its start and the closing words that take the color. */
function split(text: string): [string, string] {
  for (const phrase of PHRASES) {
    const at = text.search(phrase);
    if (at > 0) return [text.slice(0, at), text.slice(at)];
  }
  const words = text.split(" ");
  let count = words.length > 3 ? 2 : words.length > 1 ? 1 : 0;
  if (count === 2 && SMALL.has(words[words.length - 2].toLowerCase())) count = 3;
  const cut = words.length - count;
  return [words.slice(0, cut).join(" ") + (count ? " " : ""), words.slice(cut).join(" ")];
}

/** A headline from the written content, with its last few words in color. */
export function Accented({ text, className = ACCENT }: { text: string; className?: string }) {
  const [start, end] = split(text);
  return (
    <>
      {start}
      {end ? <span className={className}>{end}</span> : null}
    </>
  );
}
