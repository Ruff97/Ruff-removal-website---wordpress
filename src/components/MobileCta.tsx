import { SITE } from "@/lib/site";

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-pine/10 bg-cream/95 p-3 backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-6xl gap-2">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="flex-1 rounded-full bg-clay px-4 py-3 text-center text-sm font-semibold text-white"
        >
          Call {SITE.phoneDisplay}
        </a>
        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full border border-pine/20 bg-white px-4 py-3 text-center text-sm font-semibold text-pine"
        >
          Book Online
        </a>
      </div>
    </div>
  );
}
