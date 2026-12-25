import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/site";

export function ServiceCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service) => (
        <Link
          key={service.slug}
          href={service.href}
          className="overflow-hidden border-2 border-charcoal bg-cream shadow-[5px_5px_0_#141413] transition hover:-translate-y-0.5"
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
              className="h-44 w-full object-cover object-[50%_58%]"
            />
          ) : (
            <Image
              src={service.image}
              alt={service.alt}
              width={640}
              height={420}
              className="h-44 w-full object-cover"
            />
          )}
          <div className="p-5">
            <h3 className="font-display text-2xl text-charcoal">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/80">{service.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
