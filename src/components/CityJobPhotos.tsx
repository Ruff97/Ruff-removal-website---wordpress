import Image from "next/image";
import { ACCENT, HEADING, PHOTO } from "@/components/pricing-module/brand";
import type { CityJobPhotos as CityJobPhotosData, CityJobShot } from "@/content/city-job-photos";

function Shot({ label, photo }: { label: string; photo: CityJobShot }) {
  return (
    <figure className="reveal">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-rust">{label}</p>
      <div className={PHOTO}>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 48rem) 50vw, 100vw"
          className="h-auto w-full"
        />
      </div>
    </figure>
  );
}

/** Before and after photos from a recent job in one city. */
export function CityJobPhotos({ city, before, after }: CityJobPhotosData) {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24">
        <h2 className={HEADING}>
          Recent job in <span className={ACCENT}>{city}</span>
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
          <Shot label="Before" photo={before} />
          <Shot label="After" photo={after} />
        </div>
      </div>
    </section>
  );
}
