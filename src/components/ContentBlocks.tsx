import type { ContentBlock } from "@/lib/content";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className="pt-4 font-serif text-2xl text-pine sm:text-3xl">
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={index} className="pt-2 font-serif text-xl text-pine sm:text-2xl">
              {block.text}
            </h3>
          );
        }
        if (block.type === "h4") {
          return (
            <h4 key={index} className="pt-1 text-lg font-semibold text-pine">
              {block.text}
            </h4>
          );
        }
        if (block.type === "p") {
          return (
            <p key={index} className="text-base leading-7 text-ink/80">
              {block.text}
            </p>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="grid gap-2 sm:grid-cols-2">
              {block.items.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-pine/10 bg-white px-4 py-3 text-sm leading-6 text-ink/80"
                >
                  {item}
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "faq") {
          return (
            <div key={index} className="space-y-3">
              {block.items.map((item) => (
                <details
                  key={item.q}
                  className="rounded-2xl border border-pine/10 bg-white px-4 py-3"
                >
                  <summary className="cursor-pointer font-semibold text-pine">
                    {item.q}
                  </summary>
                  <p className="mt-2 text-sm leading-6 text-ink/80">{item.a}</p>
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
