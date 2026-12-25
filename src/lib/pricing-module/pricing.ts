/**
 * Prices the animated pricing module uses. They match the Book Online form.
 *
 * They are kept apart from the lists in `@/lib/site` because those lists show
 * different amounts for some lines. One of the two should be corrected so the
 * site quotes a single set of prices.
 */

/** Load sizes, smallest first. `maxFill` is the largest share of the bed, in percent, that still counts as that size. */
export const PRICING = [
  { name: "1/4 Load", amount: 325, maxFill: 25 },
  { name: "1/2 Load", amount: 500, maxFill: 50 },
  { name: "3/4 Load", amount: 675, maxFill: 75 },
  { name: "Full Load", amount: 800, maxFill: 100 },
] as const;

/** Smallest charge for a pickup, in dollars. */
export const MINIMUM_PICKUP = 150;

/** Fees added on top of the load price. */
export const SURCHARGES = [
  { key: "freon", item: "Fridge / Freezer / AC", note: "Freon removal", cost: "$75", amount: 75, unit: "each" },
  { key: "tire", item: "Tires", note: "Passenger vehicle", cost: "$25", amount: 25, unit: "each" },
  { key: "paint", item: "Paint", note: "Any kind", cost: "$3/gal", amount: 3, unit: "gallon" },
  { key: "piano", item: "Piano", note: "Minimum charge applies", cost: "$500", amount: 500, unit: "each" },
  { key: "mattress", item: "Mattress / Box Spring / Futon", note: "Per item", cost: "$50", amount: 50, unit: "each" },
  { key: "hotTub", item: "Hot tub removal", note: "Per seat", cost: "$100", amount: 100, unit: "seat" },
] as const;
