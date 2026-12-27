import { ADDONS, LOAD_SIZES, MINIMUM_PRICE, TRUCK_CUBIC_FEET } from "@/lib/site";

/**
 * Prices the truck module uses. Load prices, the minimum and the hot tub
 * demolition range come from `@/lib/site`, so they are only ever set there.
 * The item fees below repeat the SURCHARGES table in that file as numbers:
 * change both together.
 */

export { TRUCK_CUBIC_FEET };

/** Load sizes, smallest first. `at` is the share of the bed, in percent, where the price is exactly `amount`. */
export const PRICING = LOAD_SIZES.map((size) => ({ name: size.name, short: size.short, at: size.fill * 100, amount: size.min }));

/** Smallest charge for a pickup, in dollars. */
export const MINIMUM_PICKUP = MINIMUM_PRICE;
/** Up to this share of the bed, about one couch, a pickup is the minimum. */
export const MINIMUM_FILL = 0.14;

/** Per item, per flight of stairs. */
export const STAIRS_PER_FLIGHT = 20;
export const MAX_FLIGHTS = 4;

/** Military and first responder discount. */
export const DISCOUNT = 0.1;

export const HOT_TUB_DEMO = ADDONS[0];

/** Fees added on top of the load price. */
export const SURCHARGES = [
  { key: "tire", amount: 10, unit: "each" },
  { key: "paint", amount: 3, unit: "gallon" },
  { key: "piano", amount: 300, unit: "each" },
  { key: "mattress", amount: 50, unit: "each" },
  { key: "hotTub", amount: 100, unit: "seat" },
  { key: "freon", amount: 75, unit: "each" },
] as const;

/**
 * Price for a share of the bed, 0 to 1. Between the load sizes the price
 * slides from one to the next, so a partly full truck is not charged the next
 * size up. Rounded to $5.
 */
export function priceForFill(fill: number): number {
  if (fill <= 0) return 0;
  if (fill <= MINIMUM_FILL) return MINIMUM_PICKUP;
  let from = { at: MINIMUM_FILL, amount: MINIMUM_PICKUP as number };
  for (const size of PRICING) {
    const to = { at: size.at / 100, amount: size.amount as number };
    if (fill <= to.at) {
      return Math.round((from.amount + ((fill - from.at) / (to.at - from.at)) * (to.amount - from.amount)) / 5) * 5;
    }
    from = to;
  }
  return from.amount;
}
