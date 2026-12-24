import { SITE } from "@/lib/site";

export function CtaButtons({
  tone = "light",
}: {
  tone?: "light" | "dark";
}) {
  const callClass =
    tone === "dark"
      ? "bg-clay text-white hover:bg-clay-dark"
      : "bg-clay text-white hover:bg-clay-dark";
  const bookClass =
    tone === "dark"
      ? "border-white/30 bg-white/10 text-white hover:bg-white/20"
      : "border-pine/20 bg-white text-pine hover:bg-cream";

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={`tel:${SITE.phoneTel}`}
        className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold shadow-sm transition ${callClass}`}
      >
        Call {SITE.phoneDisplay}
      </a>
      <a
        href={SITE.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold transition ${bookClass}`}
      >
        Book Online
      </a>
    </div>
  );
}
