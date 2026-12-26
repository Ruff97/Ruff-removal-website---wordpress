import Image from "next/image";
import { Accented } from "@/components/Accented";
import { CtaButtons } from "@/components/CtaButtons";
import { FlagBadge } from "@/components/FlagBadge";
import { ScriptLine } from "@/components/ScriptLine";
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
            className="whitespace-nowrap font-bold underline"
          >
            {SITE.phoneDisplay}
          </a>,
          part,
        ],
  );
}

/** Tall photos, aimed at the truck or the crew. */
function framing(image: string) {
  if (image.includes("ruff-truck-snow")) return "object-[50%_74%]";
  if (image.includes("construction-job")) return "object-[50%_58%]";
  return "";
}

/**
 * The top of every page but the home page. Many of the photos show the truck,
 * which has its own lettering, so the photo stands beside the words: above them
 * on a phone, to the right on a computer.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  video,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  video?: string;
  imageAlt: string;
}) {
  return (
    <section data-photo-top="" className="relative isolate -mt-[88px] overflow-hidden bg-charcoal text-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-80 sm:h-[28rem] lg:left-[38%] lg:h-full">
        {video ? (
          // Real job clip: silent, starts by itself, loops like a live job.
          <video
            src={video}
            poster={image}
            autoPlay
            muted
            loop
            playsInline
            aria-label={imageAlt}
            className="h-full w-full object-cover object-[50%_58%]"
          />
        ) : (
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 64rem) 62vw, 100vw"
            className={`object-cover ${framing(image)}`}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 to-transparent to-35%" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent lg:bg-gradient-to-r lg:via-charcoal/35 lg:via-45%"
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto flex max-w-[90rem] flex-col justify-center px-4 pb-12 pt-60 sm:px-6 sm:pt-[22rem] lg:min-h-[42rem] lg:pb-16 lg:pt-36 xl:px-24">
        <div className="hero-rise">
          <FlagBadge />
        </div>
        <ScriptLine className="hero-rise mt-4 text-3xl text-sand sm:text-4xl">{eyebrow}</ScriptLine>
        <h1
          className={`hero-rise mt-2 max-w-3xl font-display text-4xl leading-[1.05] ${
            title.length > 45 ? "sm:text-5xl xl:text-6xl" : "sm:text-6xl xl:text-7xl"
          }`}
        >
          <Accented text={title} className="text-sand" />
        </h1>
        <p className="hero-rise mt-4 max-w-xl text-lg leading-7 text-white/90 [animation-delay:150ms] sm:text-xl sm:leading-8">
          <LinkedPhone text={lede} />
        </p>
        <div className="hero-rise mt-7 [animation-delay:250ms]">
          <CtaButtons tone="dark" />
        </div>
      </div>
    </section>
  );
}
