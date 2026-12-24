import Image from "next/image";
import { CtaButtons } from "@/components/CtaButtons";

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  imageAlt,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="bg-pine text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{title}</h1>
          {lede ? <p className="mt-4 max-w-xl text-base leading-7 text-cream/85">{lede}</p> : null}
          <div className="mt-6">
            <CtaButtons tone="dark" />
          </div>
        </div>
        {image ? (
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={image}
              alt={imageAlt || title}
              width={1200}
              height={800}
              className="h-64 w-full object-cover sm:h-80"
              priority
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
