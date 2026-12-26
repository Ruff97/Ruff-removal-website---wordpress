import { SITE } from "@/lib/site";

export function CtaButtons({
  tone = "light",
  bookLabel = "Book Online",
}: {
  tone?: "light" | "dark";
  bookLabel?: string;
}) {
  const bookClass =
    tone === "dark"
      ? "border-white/45 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
      : "border-charcoal/25 bg-white text-charcoal hover:border-charcoal";

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={`tel:${SITE.phoneTel}`}
        className="btn-orange btn-shine inline-flex min-h-14 items-center justify-center rounded-full px-7 text-base font-bold sm:text-lg"
      >
        Call {SITE.phoneDisplay}
      </a>
      <a
        href={SITE.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-14 items-center justify-center rounded-full border px-7 text-base font-bold transition-colors sm:text-lg ${bookClass}`}
      >
        {bookLabel}
      </a>
    </div>
  );
}
