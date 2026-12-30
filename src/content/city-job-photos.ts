export type CityJobShot = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type CityJobPhotos = {
  city: string;
  before: CityJobShot;
  after: CityJobShot;
};

/** Real job pairs for city pages. Only cities listed here show the section. */
export const CITY_JOB_PHOTOS: Record<string, CityJobPhotos> = {
  "lake-stevens-wa": {
    city: "Lake Stevens",
    before: {
      src: "/images/city-jobs/lake-stevens-before.webp",
      alt: "Before junk removal in Lake Stevens, WA: couch, washer, dresser and household items piled by a fence",
      width: 1200,
      height: 1600,
    },
    after: {
      src: "/images/city-jobs/lake-stevens-after.webp",
      alt: "After junk removal in Lake Stevens, WA: the same area cleared",
      width: 1200,
      height: 1600,
    },
  },
};

export function cityJobPhotosFor(slug: string) {
  return CITY_JOB_PHOTOS[slug];
}
