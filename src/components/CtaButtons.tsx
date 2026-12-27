import { SITE } from "@/lib/site";

export function CtaButtons({
  tone = "light",
  bookLabel = "Book Online",
}: {
  tone?: "light" | "dark";
  bookLabel?: string;
}) {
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
        className="btn-orange btn-shine inline-flex min-h-14 items-center justify-center rounded-full px-7 text-base font-bold sm:text-lg"
      >
        {bookLabel}
      </a>
    </div>
  );
}
