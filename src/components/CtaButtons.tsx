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
      ? "border-khaki/50 bg-transparent text-cream hover:bg-white/10"
      : "border-charcoal bg-khaki text-charcoal hover:bg-sand";

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={`tel:${SITE.phoneTel}`}
        className="btn-orange inline-flex items-center justify-center px-5 py-3 text-sm font-bold uppercase tracking-wide shadow-[4px_4px_0_#141413] transition"
      >
        Call {SITE.phoneDisplay}
      </a>
      <a
        href={SITE.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center border-2 px-5 py-3 text-sm font-bold uppercase tracking-wide transition ${bookClass}`}
      >
        {bookLabel}
      </a>
    </div>
  );
}
