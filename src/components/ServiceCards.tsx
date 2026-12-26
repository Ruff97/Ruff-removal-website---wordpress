import Image from "next/image";
import Link from "next/link";
import { PANEL } from "@/components/pricing-module/brand";
import { SERVICES } from "@/lib/site";

export function ServiceCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {SERVICES.map((service) => (
        <Link
          key={service.slug}
          href={service.href}
          className={`reveal group overflow-hidden ${PANEL}`}
        >
          {"video" in service && service.video ? (
            // Real job clip: silent, starts by itself, loops like a live job.
            <video
              src={service.video}
              poster={service.image}
              autoPlay
              muted
              loop
              playsInline
              aria-label={service.alt}
              className="h-56 w-full object-cover object-[50%_58%]"
            />
          ) : (
            <Image
              src={service.image}
              alt={service.alt}
              width={640}
              height={420}
              className="h-56 w-full object-cover"
            />
          )}
          <div className="p-6">
            <h3 className="font-display text-2xl text-charcoal group-hover:text-rust">{service.title}</h3>
            <p className="mt-2 leading-7 text-ink/75">{service.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
