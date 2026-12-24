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
          className="overflow-hidden rounded-3xl border border-pine/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <Image
            src={service.image}
            alt={service.alt}
            width={640}
            height={420}
            className="h-44 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="font-serif text-xl text-pine">{service.title}</h3>
            <p className="mt-2 text-sm leading-6 text-ink/75">{service.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
