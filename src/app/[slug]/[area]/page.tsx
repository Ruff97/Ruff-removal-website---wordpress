import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalPage } from "@/components/local/LocalPage";
import { LOCAL_SERVICES, TOWNS, localPath, serviceBySlug, townBySlug } from "@/content/local";
import { descriptionFor, titleFor } from "@/lib/local-pages";

/** One service in one town, such as /couch-removal/everett-wa/. All 900 are built ahead of time, so they load fast. */
type Props = { params: Promise<{ slug: string; area: string }> };

// Any other address waits for a real "not found" answer instead of a page that loads first.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return LOCAL_SERVICES.flatMap((service) => TOWNS.map((town) => ({ slug: service.slug, area: town.slug })));
}

async function find(params: Props["params"]) {
  const { slug, area } = await params;
  return { service: serviceBySlug(slug), town: townBySlug(area) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, town } = await find(params);
  if (!service || !town) return { title: "Page not found | Ruff Removal Co." };
  const title = titleFor(service, town);
  const description = descriptionFor(service, town);
  const url = localPath(service, town);
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function ServiceInTownPage({ params }: Props) {
  const { service, town } = await find(params);
  if (!service || !town) notFound();
  return <LocalPage service={service} town={town} />;
}
