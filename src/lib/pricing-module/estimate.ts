import { DISCOUNT, HOT_TUB_DEMO, MINIMUM_FILL, PRICING, STAIRS_PER_FLIGHT, SURCHARGES, priceForFill } from "./pricing";
import { ITEM_BY_ID, MAX_PIECES, NOTICES, sizePctOf, type ItemId, type LoadPiece, type NoticeKey, type SurchargeKey } from "./items";

/** `amountMax` is set when the line is a range. */
export type EstimateLine = { key: string; label: string; detail?: string; amount: number; amountMax?: number };

/** Answers that change the price but are not things in the truck. */
export type Extras = {
  /** Flights of stairs for every piece of an item. */
  stairs: Partial<Record<ItemId, number>>;
  /** Items the customer says need taking apart first. Labor is quoted on site. */
  demo: Partial<Record<ItemId, boolean>>;
  /** Cut the hot tub down first. Counts only with a hot tub in the truck. */
  hotTubDemo: boolean;
  /** Military and first responder discount. */
  discount: boolean;
};
export const NO_EXTRAS: Extras = { stairs: {}, demo: {}, hotTubDemo: false, discount: false };

export type Estimate = {
  /** 0 to 100. */
  fillPct: number;
  pieceCount: number;
  /** "Half Load", "Under a half load", "Minimum pickup", or null when the truck is empty. */
  loadName: string | null;
  loadLine: EstimateLine | null;
  surchargeLines: EstimateLine[];
  total: number;
  /** Top of the range. The same as `total` when the estimate is one number. */
  totalMax: number;
  /** True when the total is a starting price, not a fixed one. */
  isFrom: boolean;
  notices: { key: NoticeKey; text: string }[];
};

const SURCHARGE_LABEL: Record<SurchargeKey, { one: string; many: string }> = {
  tire: { one: "Tire", many: "Tires" },
  paint: { one: "Paint", many: "Paint" },
  piano: { one: "Piano", many: "Pianos" },
  mattress: { one: "Mattress, box spring or couch with mattress", many: "Mattresses, box springs or couches with mattresses" },
  hotTub: { one: "Hot tub", many: "Hot tub" },
  freon: { one: "Freon recycling (fridge, freezer or AC)", many: "Freon recycling (fridges, freezers or AC units)" },
};

export function fillOf(pieces: readonly LoadPiece[]): number {
  return pieces.reduce((sum, piece) => sum + sizePctOf(piece.itemId) * piece.units, 0);
}

export function countsOf(pieces: readonly LoadPiece[]): Partial<Record<ItemId, number>> {
  const counts: Partial<Record<ItemId, number>> = {};
  for (const piece of pieces) counts[piece.itemId] = (counts[piece.itemId] ?? 0) + 1;
  return counts;
}

// Sums of sizes such as 0.3 pick up float dust; this keeps 100% exactly 100%.
export const round1 = (value: number) => Math.round(value * 10) / 10;

/** For the middle of a sentence: "Couch" becomes "couch", while "TV" and "AC unit" keep their capitals. */
export const lowerFirst = (text: string) => text.replace(/^[A-Z](?=[a-z])/, (letter) => letter.toLowerCase());

/**
 * The whole percent to show. It rounds up, so one small thing
 * never reads as 0%. Only a truck that is really full shows 100.
 */
export function shownPct(fillPct: number): number {
  if (fillPct > 99 && fillPct < 100) return 99;
  return Math.ceil(fillPct);
}

function loadLabel(fill: number): string {
  if (fill <= MINIMUM_FILL) return "Minimum pickup";
  const exact = PRICING.find((size) => Math.abs(fill * 100 - size.at) < 2);
  if (exact) return exact.name;
  const next = PRICING.find((size) => fill * 100 < size.at) ?? PRICING[PRICING.length - 1];
  return `Under a ${next.name.toLowerCase()}`;
}

export function estimate(pieces: readonly LoadPiece[], extras: Extras = NO_EXTRAS): Estimate {
  const fillPct = Math.min(100, round1(fillOf(pieces)));
  const empty = pieces.length === 0;

  let loadLine: EstimateLine | null = null;
  let loadName: string | null = null;
  let isFrom = false;
  if (!empty) {
    const fill = Math.min(1, fillOf(pieces) / 100);
    loadName = loadLabel(fill);
    isFrom = fill <= MINIMUM_FILL;
    loadLine = { key: "load", label: loadName, detail: isFrom ? "Small loads start here" : undefined, amount: priceForFill(fill) };
  }

  const surchargeLines: EstimateLine[] = [];
  for (const rule of SURCHARGES) {
    const qty = pieces
      .filter((piece) => ITEM_BY_ID[piece.itemId].surcharge === rule.key)
      .reduce((sum, piece) => sum + piece.units, 0);
    if (qty === 0) continue;
    const label = SURCHARGE_LABEL[rule.key];
    const unit = rule.unit === "each" ? "" : ` ${rule.unit}${qty === 1 ? "" : "s"}`;
    surchargeLines.push({
      key: rule.key,
      label: qty === 1 ? label.one : label.many,
      detail: `${qty}${unit} × $${rule.amount}`,
      amount: qty * rule.amount,
    });
  }

  const counts = countsOf(pieces);
  let flights = 0;
  for (const itemId of Object.keys(counts) as ItemId[]) flights += (counts[itemId] ?? 0) * (extras.stairs[itemId] ?? 0);
  if (flights > 0) {
    surchargeLines.push({
      key: "stairs",
      label: "Stairs",
      detail: `${flights} ${flights === 1 ? "flight" : "flights"} × $${STAIRS_PER_FLIGHT}`,
      amount: flights * STAIRS_PER_FLIGHT,
    });
  }
  if (extras.hotTubDemo && counts.hotTub) {
    surchargeLines.push({ key: "demo", label: HOT_TUB_DEMO.label, detail: HOT_TUB_DEMO.note, amount: HOT_TUB_DEMO.min, amountMax: HOT_TUB_DEMO.max });
  }

  let total = (loadLine?.amount ?? 0) + surchargeLines.reduce((sum, line) => sum + line.amount, 0);
  let totalMax = (loadLine?.amount ?? 0) + surchargeLines.reduce((sum, line) => sum + (line.amountMax ?? line.amount), 0);
  if (extras.discount && !empty) {
    const full = { total, totalMax };
    total = Math.round(total * (1 - DISCOUNT));
    totalMax = Math.round(totalMax * (1 - DISCOUNT));
    surchargeLines.push({
      key: "discount",
      label: "10% military and first responder discount",
      amount: total - full.total,
      amountMax: totalMax - full.totalMax,
    });
  }

  const noticeKeys = new Set<NoticeKey>();
  for (const piece of pieces) {
    const notice = ITEM_BY_ID[piece.itemId].notice;
    if (notice) noticeKeys.add(notice);
  }

  return {
    fillPct,
    pieceCount: pieces.length,
    loadName,
    loadLine,
    surchargeLines,
    total,
    totalMax,
    isFrom,
    notices: [...noticeKeys].map((key) => ({ key, text: NOTICES[key] })),
  };
}

export const OVER_ONE_LOAD = "That's more than one load. We'll quote the rest on site.";

export type AddCheck = { ok: true } | { ok: false; reason: "full" | "pieces" | "itemMax"; message: string };

/** Whether one more of this item fits. `units` matters only for the hot tub. */
export function canAdd(pieces: readonly LoadPiece[], itemId: ItemId, units?: number): AddCheck {
  const item = ITEM_BY_ID[itemId];
  const addUnits = units ?? item.units?.default ?? 1;
  const have = pieces.filter((piece) => piece.itemId === itemId).length;
  if (have >= item.max) {
    return { ok: false, reason: "itemMax", message: `That's the most ${lowerFirst(item.plural)} this tool can show. Call or text us for more.` };
  }
  if (pieces.length >= MAX_PIECES) {
    return { ok: false, reason: "pieces", message: "That's a lot of pieces. We'll count the rest on site." };
  }
  if (round1(fillOf(pieces) + sizePctOf(itemId) * addUnits) > 100) {
    return { ok: false, reason: "full", message: OVER_ONE_LOAD };
  }
  return { ok: true };
}

export const dollars = (amount: number) => `${amount < 0 ? "\u2212" : ""}$${Math.abs(Math.round(amount)).toLocaleString("en-US")}`;

/** "$500", or "$500\u2013$700" for a range. */
export const amountText = (low: number, high: number = low) =>
  Math.round(low) === Math.round(high) ? dollars(low) : `${dollars(low)}${low < 0 ? " to " : "\u2013"}${dollars(high)}`;

/** Shown under every estimate. */
export const SMALL_PRINT =
  "Your final price is confirmed on site before any work begins. It can change with weight, materials, access, or special disposal.";
