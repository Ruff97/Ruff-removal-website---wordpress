import Link from "next/link";
import type { ReactNode } from "react";
import { LOCAL_SERVICES, TOWNS, localPath, type Service, type Town } from "@/content/local";
import { ACCENT, HEADING, LINK_TILE } from "@/components/pricing-module/brand";

const GRID = "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5";

/** Every town for one service: /couch-removal/everett-wa/ and so on. */
export function TownTiles({ service }: { service: Service }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:py-20">
        <h2 className={HEADING}>
          {service.name} <span className={ACCENT}>near you</span>
        </h2>
        <ul className={`mt-8 lg:mt-10 ${GRID}`}>
          {TOWNS.map((town) => (
            <li key={town.slug}>
              <Link href={localPath(service, town)} className={LINK_TILE} aria-label={`${service.name} in ${town.name}`}>
                {town.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A few services by their main pages, or all of them for one town. */
export function ServiceTiles({ title, services, town }: { title: ReactNode; services: Service[]; town?: Town }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-14 lg:pb-20">
        <h2 className={HEADING}>{title}</h2>
        <ul className={`mt-8 lg:mt-10 ${GRID}`}>
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={town ? localPath(service, town) : `/${service.slug}/`}
                className={LINK_TILE}
                aria-label={town ? `${service.name} in ${town.name}` : undefined}
              >
                {service.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * All 30 services for a city page. A few small towns have no page of their own,
 * so the bigger neighbor their home page tile opens carries their list too.
 */
export function CityServiceTiles({ cityPage }: { cityPage: string }) {
  const towns = TOWNS.filter((town) => town.cityPage === cityPage).sort((a, b) => Number(Boolean(a.noOwnPage)) - Number(Boolean(b.noOwnPage)));
  return (
    <div id="services">
      {towns.map((town) => (
        <ServiceTiles
          key={town.slug}
          title={<>What we haul in <span className={ACCENT}>{town.name}</span></>}
          services={LOCAL_SERVICES}
          town={town}
        />
      ))}
    </div>
  );
}
