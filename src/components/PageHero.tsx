import Image from "next/image";
import { CtaButtons } from "@/components/CtaButtons";
import { FlagBadge } from "@/components/FlagBadge";
import { SITE } from "@/lib/site";

function LinkedPhone({ text }: { text: string }) {
  const parts = text.split(SITE.phoneDisplay);
  if (parts.length === 1) return text;
  return parts.flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <a
            key={`${index}-phone`}
            href={`tel:${SITE.phoneTel}`}
            className="font-bold underline"
          >
            {SITE.phoneDisplay}
          </a>,
          part,
        ],
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  video,
  imageAlt,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  image?: string;
  video?: string;
  imageAlt?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-charcoal text-cream">
      <div className="absolute inset-0">
        <Image
          src={image || "/images/team/ruff-truck-hero.webp"}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-35"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/40" />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <div className="mb-4">
            <FlagBadge />
          </div>
          {eyebrow ? (
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sand">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{title}</h1>
          {lede ? (
            <p className="mt-4 max-w-xl text-base leading-7 text-cream/90">
              <LinkedPhone text={lede} />
            </p>
          ) : null}
          <div className="mt-6">
            <CtaButtons tone="dark" />
          </div>
        </div>
        {image ? (
          <div className="overflow-hidden border-4 border-sand shadow-[8px_8px_0_#8c431c]">
            {video ? (
              <video
                src={video}
                poster={image}
                autoPlay
                muted
                loop
                playsInline
                aria-label={imageAlt || title}
                className="h-64 w-full object-cover object-[50%_58%] sm:h-80"
              />
            ) : (
            <Image
              src={image}
              alt={imageAlt || title}
              width={1200}
              height={800}
              className={`h-64 w-full object-cover sm:h-80 ${
                // The snow photo is tall with the truck low in the frame: aim at the truck.
                image.includes("ruff-truck-snow")
                  ? "object-[50%_74%]"
                  : // Tall job photo: frame the truck and crew in a wide crop.
                    image.includes("construction-job")
                    ? "object-[50%_58%]"
                    : ""
              }`}
              priority
            />
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
