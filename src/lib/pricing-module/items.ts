/**
 * Everything the pricing module can load into the truck.
 *
 * PLACEHOLDERS: `sizePct` (how much of the bed one piece takes) is our own
 * estimate. The pricing page does not publish item sizes, so the owners should
 * correct these. `sizePct` alone decides which load price shows.
 *
 * `w` and `h` are the size of the piece in the animation, in scene units
 * (the bed is 860 wide and 390 tall). They are also the viewBox of the item's
 * drawing in src/components/pricing-module/art. Keep the two in step.
 */

export type SurchargeKey = "freon" | "tire" | "paint" | "piano" | "mattress" | "hotTub";
export type NoticeKey = "heavy" | "yard";

export const CATEGORIES = [
  { id: "furniture", label: "Furniture" },
  { id: "appliances", label: "Appliances" },
  { id: "outdoor", label: "Outdoor" },
  { id: "debris", label: "Debris" },
  { id: "special", label: "Special items" },
] as const;
export type CategoryId = (typeof CATEGORIES)[number]["id"];

export type ItemDef = {
  id: string;
  name: string;
  plural: string;
  category: CategoryId;
  /** Share of the bed one unit takes, in percent. PLACEHOLDER. */
  sizePct: number;
  /** Size in scene units, and the drawing's viewBox. */
  w: number;
  h: number;
  shape?: "circle";
  surcharge?: SurchargeKey;
  notice?: NoticeKey;
  /** Most pieces of this item in one load. */
  max: number;
  /** Set when one piece is counted in units (hot tub seats). */
  units?: { label: string; plural: string; min: number; max: number; default: number };
};

const def = <T extends string>(items: readonly (ItemDef & { id: T })[]) => items;

export const ITEMS = def([
  // Furniture
  { id: "couch", name: "Couch", plural: "Couches", category: "furniture", sizePct: 18, w: 276, h: 131, max: 6 },
  { id: "loveseat", name: "Loveseat", plural: "Loveseats", category: "furniture", sizePct: 12, w: 197, h: 123, max: 6 },
  { id: "armchair", name: "Armchair", plural: "Armchairs", category: "furniture", sizePct: 9, w: 135, h: 135, max: 8 },
  { id: "dresser", name: "Dresser", plural: "Dressers", category: "furniture", sizePct: 10, w: 162, h: 124, max: 8 },
  { id: "bookcase", name: "Bookcase", plural: "Bookcases", category: "furniture", sizePct: 8, w: 90, h: 179, max: 8 },
  { id: "diningSet", name: "Table and chairs", plural: "Tables and chairs", category: "furniture", sizePct: 12, w: 197, h: 123, max: 4 },
  { id: "desk", name: "Desk", plural: "Desks", category: "furniture", sizePct: 8, w: 160, h: 100, max: 8 },
  { id: "mattress", name: "Mattress", plural: "Mattresses", category: "furniture", sizePct: 8, w: 284, h: 57, surcharge: "mattress", max: 10 },
  { id: "boxSpring", name: "Box spring", plural: "Box springs", category: "furniture", sizePct: 8, w: 284, h: 57, surcharge: "mattress", max: 10 },
  { id: "futon", name: "Futon", plural: "Futons", category: "furniture", sizePct: 10, w: 200, h: 100, surcharge: "mattress", max: 6 },
  // Appliances
  { id: "fridge", name: "Fridge", plural: "Fridges", category: "appliances", sizePct: 12, w: 110, h: 220, surcharge: "freon", max: 6 },
  { id: "freezer", name: "Freezer", plural: "Freezers", category: "appliances", sizePct: 12, w: 190, h: 127, surcharge: "freon", max: 6 },
  { id: "washer", name: "Washer", plural: "Washers", category: "appliances", sizePct: 7, w: 106, h: 133, max: 6 },
  { id: "dryer", name: "Dryer", plural: "Dryers", category: "appliances", sizePct: 7, w: 109, h: 129, max: 6 },
  { id: "stove", name: "Stove", plural: "Stoves", category: "appliances", sizePct: 7, w: 106, h: 133, max: 6 },
  { id: "dishwasher", name: "Dishwasher", plural: "Dishwashers", category: "appliances", sizePct: 5, w: 87, h: 116, max: 6 },
  { id: "acUnit", name: "AC unit", plural: "AC units", category: "appliances", sizePct: 2, w: 75, h: 54, surcharge: "freon", max: 8 },
  { id: "tv", name: "TV", plural: "TVs", category: "appliances", sizePct: 2, w: 80, h: 50, max: 10 },
  // Outdoor and garage
  { id: "grill", name: "Grill", plural: "Grills", category: "outdoor", sizePct: 6, w: 104, h: 116, max: 6 },
  { id: "bike", name: "Bike", plural: "Bikes", category: "outdoor", sizePct: 4, w: 113, h: 71, max: 10 },
  { id: "trampoline", name: "Trampoline", plural: "Trampolines", category: "outdoor", sizePct: 15, w: 311, h: 97, max: 3 },
  { id: "treadmill", name: "Treadmill", plural: "Treadmills", category: "outdoor", sizePct: 8, w: 145, h: 111, max: 6 },
  { id: "tire", name: "Tire", plural: "Tires", category: "outdoor", sizePct: 2, w: 72, h: 72, shape: "circle", surcharge: "tire", max: 12 },
  // Debris
  { id: "box", name: "Box or bag", plural: "Boxes or bags", category: "debris", sizePct: 1.5, w: 55, h: 55, max: 40 },
  { id: "yardWaste", name: "Yard waste", plural: "Yard waste piles", category: "debris", sizePct: 10, w: 174, h: 116, notice: "yard", max: 8 },
  { id: "lumber", name: "Lumber or drywall", plural: "Lumber or drywall piles", category: "debris", sizePct: 10, w: 246, h: 82, max: 8 },
  { id: "concrete", name: "Concrete or tile", plural: "Concrete or tile piles", category: "debris", sizePct: 8, w: 160, h: 100, notice: "heavy", max: 8 },
  // Special items
  { id: "piano", name: "Piano", plural: "Pianos", category: "special", sizePct: 15, w: 194, h: 155, surcharge: "piano", max: 2 },
  {
    id: "hotTub", name: "Hot tub", plural: "Hot tubs", category: "special", sizePct: 10, w: 421, h: 191, surcharge: "hotTub", max: 1,
    units: { label: "seat", plural: "seats", min: 2, max: 8, default: 4 },
  },
  { id: "paint", name: "Paint (1 gallon)", plural: "Gallons of paint", category: "special", sizePct: 0.3, w: 23, h: 27, surcharge: "paint", max: 20 },
] as const);

export type ItemId = (typeof ITEMS)[number]["id"];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((item) => [item.id, item])) as unknown as Record<ItemId, ItemDef>;

/** One thing in the truck. `units` is 1, except a hot tub, where it is seats. */
export type LoadPiece = { uid: string; itemId: ItemId; units: number };

/** Most pieces the animation will hold at once. */
export const MAX_PIECES = 60;

/** The hot tub drawing is made for this many seats; other sizes scale from it. */
export const HOT_TUB_ART_SEATS = 4;

/** Size of a piece in scene units. Only the hot tub changes with its units. */
export function pieceSize(itemId: ItemId, units = 1): { w: number; h: number } {
  const item = ITEM_BY_ID[itemId];
  if (!item.units) return { w: item.w, h: item.h };
  const scale = Math.sqrt(units / HOT_TUB_ART_SEATS);
  return { w: Math.round(item.w * scale), h: Math.round(item.h * scale) };
}

export const NOTICES: Record<NoticeKey, string> = {
  heavy: "Heavy material can cost more because the dump charges by weight.",
  yard: "Yard waste can't be mixed with household junk and may need a second trip.",
};

export const NOT_ACCEPTED = ["Hazardous materials", "Dead animals", "Feces"] as const;
