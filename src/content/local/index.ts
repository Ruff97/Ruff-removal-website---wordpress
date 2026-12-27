import { SERVICES_A } from "./services-a";
import { SERVICES_B } from "./services-b";
import { TOWNS_A } from "./towns-a";
import { TOWNS_B } from "./towns-b";

export type { Service, Town } from "./types";

/** The 30 services and 30 towns behind the 900 pages such as /couch-removal/everett-wa/. */
export const LOCAL_SERVICES = [...SERVICES_A, ...SERVICES_B].sort((a, b) => a.name.localeCompare(b.name));
export const TOWNS = [...TOWNS_A, ...TOWNS_B].sort((a, b) => a.name.localeCompare(b.name));

export const serviceBySlug = (slug: string) => LOCAL_SERVICES.find((service) => service.slug === slug);
export const townBySlug = (slug: string) => TOWNS.find((town) => town.slug === slug);
export const localPath = (service: { slug: string }, town: { slug: string }) => `/${service.slug}/${town.slug}/`;
