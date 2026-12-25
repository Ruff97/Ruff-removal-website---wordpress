import { MINIMUM_PICKUP, PRICING, SURCHARGES } from "./pricing";
import { ITEM_BY_ID, MAX_PIECES, NOTICES, type ItemId, type LoadPiece, type NoticeKey, type SurchargeKey } from "./items";

/**
 * At or under this much of the bed, the load line shows the minimum pickup
 * price as a "from" price. PLACEHOLDER: the owners have not set this cutoff.
 */
export const MINIMUM_PICKUP_MAX_FILL = 10;

export type EstimateLine = { key: string; label: string; detail?: string; amount: number };

export type Estimate = {
  /** 0 to 100. */
  fillPct: number;
  pieceCount: number;
  /** Name of the load tier, "Minimum pickup", or null when the truck is empty. */
  loadName: string | null;
  loadLine: EstimateLine | null;
  surchargeLines: EstimateLine[];
  total: number;
  /** True when the total is a starting price, not a fixed one. */
  isFrom: boolean;
  notices: { key: NoticeKey; text: string }[];
};

const SURCHARGE_LABEL: Record<SurchargeKey, { one: string; many: string }> = {
  freon: { one: "Freon removal", many: "Freon removal" },
  tire: { one: "Tire", many: "Tires" },
  paint: { one: "Paint", many: "Paint" },
  piano: { one: "Piano", many: "Pianos" },
  mattress: { one: "Mattress, box spring or futon", many: "Mattresses, box springs or futons" },
  hotTub: { one: "Hot tub", many: "Hot tub" },
};

export function fillOf(pieces: readonly LoadPiece[]): number {
  return pieces.reduce((sum, piece) => sum + ITEM_BY_ID[piece.itemId].sizePct * piece.units, 0);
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
 * The whole percent to show. It rounds up, because the price steps up as soon
 * as the load is over a line: 25.3% is charged as more than a quarter, so it
 * must not read as 25%. Only a truck that is really full shows 100.
 */
export function shownPct(fillPct: number): number {
  if (fillPct > 99 && fillPct < 100) return 99;
  return Math.ceil(fillPct);
}

export function estimate(pieces: readonly LoadPiece[]): Estimate {
  const fillPct = Math.min(100, round1(fillOf(pieces)));
  const empty = pieces.length === 0;

  let loadLine: EstimateLine | null = null;
  let loadName: string | null = null;
  let isFrom = false;
  if (!empty) {
    if (fillPct <= MINIMUM_PICKUP_MAX_FILL) {
      loadName = "Minimum pickup";
      loadLine = { key: "load", label: "Minimum pickup", detail: "Small loads start here", amount: MINIMUM_PICKUP };
      isFrom = true;
    } else {
      const tier = PRICING.find((entry) => fillPct <= entry.maxFill) ?? PRICING[PRICING.length - 1];
      loadName = tier.name;
      loadLine = { key: "load", label: tier.name, amount: tier.amount };
    }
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
    total: (loadLine?.amount ?? 0) + surchargeLines.reduce((sum, line) => sum + line.amount, 0),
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
  if (round1(fillOf(pieces) + item.sizePct * addUnits) > 100) {
    return { ok: false, reason: "full", message: OVER_ONE_LOAD };
  }
  return { ok: true };
}

export const dollars = (amount: number) => `$${amount.toLocaleString("en-US")}`;

/** Shown under every estimate. */
export const SMALL_PRINT =
  "Your final price is confirmed on site before any work begins. It can change with weight, materials, access, or special disposal.";
