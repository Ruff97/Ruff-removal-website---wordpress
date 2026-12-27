import type { StationId, WasteKind } from "./types";

/**
 * Where people can take things themselves. Names and addresses come from the
 * Snohomish County, King County and Seattle Public Utilities websites, checked
 * in December 2026. Fees are left out on purpose, because they change each year.
 */
type System = "snohomish" | "king" | "seattle";

export const STATIONS: Record<StationId, { name: string; address: string; system: System; dropBox?: true }> = {
  southwest: { name: "Southwest Recycling and Transfer Station", address: "21311 61st Place W, Mountlake Terrace", system: "snohomish" },
  airport: { name: "Airport Road Recycling and Transfer Station", address: "10700 Minuteman Drive, Everett", system: "snohomish" },
  north: { name: "North County Recycling and Transfer Station", address: "19600 63rd Avenue NE, Arlington", system: "snohomish" },
  dubuque: { name: "Dubuque Road Drop Box", address: "19619 Dubuque Road, Snohomish", system: "snohomish", dropBox: true },
  granite: { name: "Granite Falls Drop Box", address: "7526 Menzel Lake Road, Granite Falls", system: "snohomish", dropBox: true },
  sultanBox: { name: "Sultan Drop Box", address: "33014 Cascade View Drive, Sultan", system: "snohomish", dropBox: true },
  shoreline: { name: "Shoreline Recycling and Transfer Station", address: "2300 N 165th Street, Shoreline", system: "king" },
  houghton: { name: "Houghton Transfer Station", address: "11724 NE 60th Street, Kirkland", system: "king" },
  factoria: { name: "Factoria Recycling and Transfer Station", address: "13800 SE 32nd Street, Bellevue", system: "king" },
  seattleNorth: { name: "North Transfer Station", address: "1350 N 34th Street, Seattle", system: "seattle" },
  seattleSouth: { name: "South Transfer Station", address: "130 S Kenyon Street, Seattle", system: "seattle" },
};

export const SYSTEMS: Record<System, { label: string; href: string }> = {
  snohomish: { label: "Snohomish County hours and fees", href: "https://www.snohomishcountywa.gov/SWLocations" },
  king: { label: "King County hours and fees", href: "https://kingcounty.gov/en/dept/dnrp/waste-services/garbage-recycling-compost/solid-waste-facilities" },
  seattle: { label: "Seattle hours and fees", href: "https://www.seattle.gov/utilities/your-services/collection-and-disposal/transfer-stations" },
};

/** The rule worth knowing before you load the car. */
export const RULES: Record<WasteKind, Record<System, string>> = {
  bulky: {
    snohomish: "There is a minimum fee, even for one item, and you do your own unloading.",
    king: "There is a minimum fee, even for one item, and you do your own unloading.",
    seattle: "There is a minimum fee, even for one item, and you do your own unloading.",
  },
  mattress: {
    snohomish: "Ask what the fee is for a mattress before you tie it to the roof.",
    king: "King County charges a fee for each mattress, box spring and futon, and takes no more than six pieces a day from one customer.",
    seattle: "The city's stations take mattresses for a fee.",
  },
  freon: {
    snohomish: "The county does not take fridges, freezers or AC units with its other scrap appliances, because of the refrigerant inside. Ask before you load one up.",
    king: "King County charges a fee for each appliance with refrigerant in it. Shoreline and Factoria recycle large appliances. Houghton is not on the county's list.",
    seattle: "The city's stations take home appliances for a fee, but not commercial ones.",
  },
  appliance: {
    snohomish: "The county recycles scrap appliances, but anything with refrigerant in it has its own rules.",
    king: "Shoreline and Factoria recycle large appliances. Houghton is not on the county's list.",
    seattle: "The city's stations take home appliances for a fee, but not commercial ones.",
  },
  electronics: {
    snohomish: "For TVs, computers, monitors and tablets, skip the dump. Washington's E-Cycle program takes them from households for free at drop-off sites.",
    king: "For TVs, computers, monitors and tablets, skip the dump. Washington's E-Cycle program takes them from households for free at drop-off sites.",
    seattle: "The city's stations do not take TVs or electronics as garbage. Washington's E-Cycle program takes TVs, computers, monitors and tablets from households for free at drop-off sites.",
  },
  tires: {
    snohomish: "Ask how many tires you can bring and what they charge for each one.",
    king: "King County takes no more than four car tires a visit from a household.",
    seattle: "The city's stations take vehicle tires. Ask about the limit and the fee.",
  },
  yard: {
    snohomish: "Keep yard debris apart from garbage. The transfer stations have a lower rate for it than for trash, but the drop boxes do not.",
    king: "Keep yard waste apart from garbage. Shoreline and Factoria have a separate rate for it.",
    seattle: "Keep yard waste apart from garbage. The city's stations take it at a separate rate.",
  },
  debris: {
    snohomish: "Building material is heavy, and you pay by weight after the minimum. Ask first about anything that could have asbestos in it.",
    king: "King County has its own rules for construction debris, and some of it has to go to other sites. Check before you load up.",
    seattle: "Seattle has its own rules for construction debris, and some of it has to be recycled. Check before you load up.",
  },
};

export const E_CYCLE = { label: "Find a free E-Cycle site", href: "https://www.ecyclewa.org/" };
