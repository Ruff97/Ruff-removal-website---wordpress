import type { ItemId } from "@/lib/pricing-module/items";

/** Which of a town's seven notes a service uses. */
export type NoteKey = "furniture" | "heavy" | "cleanout" | "outside" | "debris" | "business" | "pickup";

/** County and city dump sites, described in dump-sites.ts. */
export type StationId =
  | "southwest" | "airport" | "north" | "dubuque" | "granite" | "sultanBox"
  | "shoreline" | "houghton" | "factoria" | "seattleNorth" | "seattleSouth";

/** What the dump-it-yourself advice is about. */
export type WasteKind = "bulky" | "mattress" | "freon" | "appliance" | "electronics" | "tires" | "yard" | "debris";

export type Town = {
  slug: string;
  name: string;
  county: string;
  /** The page the home page's list of cities opens for this town. */
  cityPage: string;
  /** Set for towns whose tile opens a bigger neighbor's page. */
  noOwnPage?: true;
  /** Finishes a sentence: "We haul it away, from Rucker Hill to Silver Lake." */
  span: string;
  areas: string[];
  /** Closest first. */
  stations: StationId[];
  nearby: string[];
  notes: Record<NoteKey, string>;
};

export type PriceExample = {
  label: string;
  /** What goes in the truck: item, and how many (or seats, or cubic feet). */
  load: [ItemId, number][];
  /** Add the hot tub cut-down range. */
  hotTubDemo?: true;
};

export type Service = {
  slug: string;
  /** Title case, as in "Couch Removal". */
  name: string;
  note: NoteKey;
  waste: WasteKind;
  /** Starts the line under the headline; the town's span finishes it. */
  lede: string;
  /** Starts the description Google shows. */
  meta: string;
  /** Heading over the town's own note. */
  localTitle: string;
  intro: string[];
  takes: string[];
  prep: string[];
  how: string;
  examples: PriceExample[];
  /** Said under the prices, when the job needs it. */
  priceNote?: string;
  faqs: { q: string; a: string }[];
  /** Small cut-out item photos, or one real job photo. */
  cutouts?: ItemId[];
  photo?: { src: string; alt: string };
  related: string[];
};
