/** White rows on soft gray. Opening one closes the rest, and every answer is in the page for search engines. */
export function FaqAccordion({
  items,
}: {
  items: readonly {
    q: string;
    a: string;
    link?: { href: string; label: string };
    extraLinks?: { href: string; label: string }[];
  }[];
}) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details key={item.q} name="faq" className="group rounded-[20px] bg-white">
          <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-4 rounded-[20px] px-5 py-4 text-base font-bold text-charcoal sm:px-6 sm:text-lg [&::-webkit-details-marker]:hidden">
            {item.q}
            <svg
              viewBox="0 0 20 20"
              className="h-5 w-5 shrink-0 text-rust transition-transform group-open:rotate-180 motion-reduce:transition-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 7.5l5.5 5 5.5-5" />
            </svg>
          </summary>
          <p className="max-w-3xl px-5 pb-5 text-base leading-7 text-ink/75 sm:px-6">
            {item.a}
            {[item.link, ...(item.extraLinks ?? [])]
              .filter((link): link is { href: string; label: string } => Boolean(link))
              .map((link) => (
                <span key={link.href}>
                  {" "}
                  <a href={link.href} className="font-bold text-rust underline">
                    {link.label} →
                  </a>
                </span>
              ))}
          </p>
        </details>
      ))}
    </div>
  );
}
