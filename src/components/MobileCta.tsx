import { SITE } from "@/lib/site";

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-4 border-charcoal bg-charcoal p-3 lg:hidden">
      <div className="mx-auto flex max-w-6xl gap-2">
        <a
          href={`tel:${SITE.phoneTel}`}
          className="btn-orange flex-1 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide"
        >
          Call Now
        </a>
        <a
          href={SITE.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 border-2 border-khaki bg-khaki px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-charcoal"
        >
          Book Online
        </a>
      </div>
    </div>
  );
}
