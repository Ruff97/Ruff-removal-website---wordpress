import { TRUCK_CUBIC_FEET } from "@/lib/site";

/**
 * Everything the pricing module can load into the truck.
 *
 * `cuft` is the room one piece takes in the bed, in cubic feet. It alone
 * decides the load price. Heavy material counts double for its weight.
 * Bookcase, table and chairs, desk, stove, dishwasher, AC unit, grill, bike,
 * treadmill, lumber and paint are our own estimates; the rest came from the
 * owner's first calculator.
 *
 * `w` and `h` are the size of the piece in the animation, in scene units
 * (the bed is 860 wide and 390 tall). They are also the viewBox of the item's
 * drawing in src/components/pricing-module/art. Keep the two in step.
 */

export type SurchargeKey = "tire" | "paint" | "piano" | "mattress" | "hotTub" | "freon";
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
  /** Room one unit takes in the bed, in cubic feet. */
  cuft: number;
  /** Ask how many flights of stairs it comes down. */
  stairs?: boolean;
  /** Ask whether it needs demolition first (labor quoted on site). */
  demo?: boolean;
  /** Reuse another item's photo when this one has none of its own. */
  photo?: string;
  /** Sized by the customer: units are cubic feet from length x width x height. */
  measure?: { l: number; w: number; h: number };
  /** Size in scene units, and the drawing's viewBox. */
  w: number;
  h: number;
  shape?: "circle";
  /** Scale of the piece in the bed, so a full load looks full. */
  drawScale?: number;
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
  { id: "couch", name: "Couch", plural: "Couches", category: "furniture", cuft: 50, stairs: true, w: 276, h: 131, max: 7 },
  { id: "sectional", name: "Sectional", plural: "Sectionals", category: "furniture", cuft: 85, stairs: true, w: 380, h: 131, max: 4 },
  { id: "loveseat", name: "Loveseat", plural: "Loveseats", category: "furniture", cuft: 35, stairs: true, w: 197, h: 123, max: 6 },
  { id: "armchair", name: "Armchair", plural: "Armchairs", category: "furniture", cuft: 20, stairs: true, w: 135, h: 135, max: 8 },
  { id: "dresser", name: "Dresser", plural: "Dressers", category: "furniture", cuft: 25, stairs: true, w: 162, h: 124, max: 8 },
  { id: "bookcase", name: "Bookcase", plural: "Bookcases", category: "furniture", cuft: 20, stairs: true, w: 90, h: 179, max: 8 },
  { id: "diningSet", name: "Table and chairs", plural: "Tables and chairs", category: "furniture", cuft: 35, stairs: true, w: 197, h: 123, max: 4 },
  { id: "desk", name: "Desk", plural: "Desks", category: "furniture", cuft: 25, stairs: true, w: 160, h: 100, max: 8 },
  { id: "mattress", name: "Mattress", plural: "Mattresses", category: "furniture", cuft: 25, stairs: true, w: 284, h: 57, surcharge: "mattress", max: 10 },
  { id: "boxSpring", name: "Box spring", plural: "Box springs", category: "furniture", cuft: 25, stairs: true, w: 284, h: 57, surcharge: "mattress", max: 10 },
  { id: "futon", name: "Couch with mattress", plural: "Couches with mattresses", category: "furniture", cuft: 35, stairs: true, w: 200, h: 100, surcharge: "mattress", max: 6 },
  { id: "crib", name: "Crib", plural: "Cribs", category: "furniture", cuft: 20, stairs: true, w: 160, h: 100, photo: "crib.png", max: 6 },
  { id: "carpet", name: "Carpet or rug (one room)", plural: "Carpets or rugs", category: "furniture", cuft: 20, stairs: true, w: 240, h: 75, photo: "carpet.png", max: 10 },
  { id: "toys", name: "Kids' toys (bin)", plural: "Kids' toy bins", category: "furniture", cuft: 6, w: 55, h: 55, photo: "box", max: 20 },
  // Appliances
  { id: "fridge", name: "Fridge", plural: "Fridges", category: "appliances", cuft: 30, stairs: true, w: 110, h: 220, surcharge: "freon", max: 6 },
  { id: "freezer", name: "Freezer", plural: "Freezers", category: "appliances", cuft: 30, stairs: true, w: 190, h: 127, surcharge: "freon", max: 6 },
  { id: "washer", name: "Washer", plural: "Washers", category: "appliances", cuft: 18, stairs: true, w: 106, h: 133, max: 6 },
  { id: "dryer", name: "Dryer", plural: "Dryers", category: "appliances", cuft: 18, stairs: true, w: 109, h: 129, max: 6 },
  { id: "stove", name: "Stove", plural: "Stoves", category: "appliances", cuft: 18, stairs: true, w: 106, h: 133, max: 6 },
  { id: "dishwasher", name: "Dishwasher", plural: "Dishwashers", category: "appliances", cuft: 14, stairs: true, w: 87, h: 116, max: 6 },
  { id: "acUnit", name: "AC unit", plural: "AC units", category: "appliances", cuft: 6, w: 75, h: 54, surcharge: "freon", max: 8 },
  { id: "tv", name: "TV", plural: "TVs", category: "appliances", cuft: 8, w: 80, h: 50, max: 10 },
  { id: "waterHeater", name: "Water heater", plural: "Water heaters", category: "appliances", cuft: 15, stairs: true, w: 106, h: 133, photo: "washer", max: 4 },
  { id: "electronics", name: "Computer or printer", plural: "Computers or printers", category: "appliances", cuft: 6, w: 80, h: 50, photo: "tv", max: 15 },
  // Outdoor and garage
  { id: "grill", name: "Grill", plural: "Grills", category: "outdoor", cuft: 16, w: 104, h: 116, max: 6 },
  { id: "bike", name: "Bike", plural: "Bikes", category: "outdoor", cuft: 11, w: 113, h: 71, max: 10 },
  { id: "trampoline", name: "Trampoline", plural: "Trampolines", category: "outdoor", cuft: 60, w: 311, h: 97, demo: true, max: 3 },
  { id: "treadmill", name: "Treadmill", plural: "Treadmills", category: "outdoor", cuft: 22, stairs: true, w: 145, h: 111, max: 6 },
  { id: "exercise", name: "Exercise machine", plural: "Exercise machines", category: "outdoor", cuft: 25, stairs: true, w: 145, h: 111, photo: "treadmill", max: 6 },
  { id: "lawnMower", name: "Lawn mower", plural: "Lawn mowers", category: "outdoor", cuft: 12, w: 104, h: 116, photo: "grill", max: 6 },
  { id: "patioSet", name: "Patio furniture set", plural: "Patio furniture sets", category: "outdoor", cuft: 35, w: 197, h: 123, photo: "diningSet", max: 4 },
  { id: "playset", name: "Swing set or playset", plural: "Swing sets or playsets", category: "outdoor", cuft: 80, w: 240, h: 160, demo: true, photo: "playset.png", max: 3 },
  { id: "tire", name: "Tire", plural: "Tires", category: "outdoor", cuft: 5, w: 72, h: 72, shape: "circle", surcharge: "tire", max: 12 },
  // Debris
  { id: "junkPile", name: "Pile of junk", plural: "Piles of junk", category: "debris", cuft: 1, w: 246, h: 120, max: 4, measure: { l: 4, w: 4, h: 3 }, units: { label: "cu ft", plural: "cu ft", min: 1, max: 432, default: 48 } },
  { id: "box", name: "Box or bag", plural: "Boxes or bags", category: "debris", cuft: 4, w: 55, h: 55, max: 40 },
  { id: "yardWaste", name: "Yard waste pile", plural: "Yard waste piles", category: "debris", cuft: 1, w: 174, h: 116, notice: "yard", max: 4, measure: { l: 5, w: 4, h: 2 }, units: { label: "cu ft", plural: "cu ft", min: 1, max: 432, default: 40 } },
  { id: "lumber", name: "Lumber or drywall", plural: "Lumber or drywall piles", category: "debris", cuft: 30, w: 246, h: 82, max: 8 },
  { id: "concrete", name: "Concrete or dirt pile", plural: "Concrete or dirt piles", category: "debris", cuft: 2, w: 160, h: 100, drawScale: 0.6, measure: { l: 3, w: 2, h: 2 }, units: { label: "cu ft", plural: "cu ft", min: 1, max: 216, default: 12 }, notice: "heavy", max: 8 },
  { id: "shedDeck", name: "Old shed or deck", plural: "Old sheds or decks", category: "debris", cuft: 190, w: 440, h: 200, demo: true, max: 2 },
  // Special items
  { id: "piano", name: "Piano", plural: "Pianos", category: "special", cuft: 40, stairs: true, w: 194, h: 155, surcharge: "piano", max: 2 },
  {
    id: "hotTub", name: "Hot tub", plural: "Hot tubs", category: "special", cuft: 32.5, w: 421, h: 191, surcharge: "hotTub", max: 1,
    units: { label: "seat", plural: "seats", min: 2, max: 8, default: 4 },
  },
  { id: "paint", name: "Paint (1 gallon)", plural: "Gallons of paint", category: "special", cuft: 1, w: 23, h: 27, surcharge: "paint", max: 20 },
] as const);

export type ItemId = (typeof ITEMS)[number]["id"];

export const ITEM_BY_ID = Object.fromEntries(ITEMS.map((item) => [item.id, item])) as unknown as Record<ItemId, ItemDef>;

/** One thing in the truck. `units` is 1, except a hot tub, where it is seats. */
export type LoadPiece = { uid: string; itemId: ItemId; units: number };

/** Most pieces the animation will hold at once. */
export const MAX_PIECES = 60;

/** The hot tub drawing is made for this many seats; other sizes scale from it. */
export const HOT_TUB_ART_SEATS = 4;

const DRAW_SCALE = 0.85;

/** Share of the bed one unit takes, in percent. */
export const sizePctOf = (itemId: ItemId) => (ITEM_BY_ID[itemId].cuft / TRUCK_CUBIC_FEET) * 100;

/** Size of a piece in scene units. Only the hot tub changes with its units. */
export function pieceSize(itemId: ItemId, units = 1): { w: number; h: number } {
  const item = ITEM_BY_ID[itemId];
  const scale = (item.drawScale ?? DRAW_SCALE) * (item.units ? Math.sqrt(units / item.units.default) : 1);
  return { w: Math.round(item.w * scale), h: Math.round(item.h * scale) };
}

export const NOTICES: Record<NoticeKey, string> = {
  heavy: "Heavy material can cost more because the dump charges by weight.",
  yard: "Yard waste can't be mixed with household junk and may need a second trip.",
};

export const NOT_ACCEPTED = ["Hazardous materials", "Dead animals", "Feces"] as const;
