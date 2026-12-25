/**
 * Sending the finished estimate. For now this is a stub: it makes no network
 * request and reports `sent: false`.
 */

import type { AddressValue, ContactValue } from "@/components/pricing-module/types";
import { countsOf, type Estimate } from "./estimate";
import { ITEM_BY_ID, type ItemId, type LoadPiece } from "./items";

/**
 * False while sendEstimate sends nothing. The steps read it so they only
 * promise an email when one will go out. Set it to true when sending is real.
 */
export const SENDS_EMAIL = false;

/** One row of the load: how many of an item, and their units added up (hot tub seats). */
export type LoadLine = { itemId: ItemId; name: string; plural: string; count: number; units: number };

export type EstimatePayload = {
  load: LoadLine[];
  estimate: Estimate;
  address: AddressValue;
  contact: ContactValue;
};

export type SendResult =
  /** `sent` is false while email sending is not switched on. */
  | { ok: true; sent: boolean }
  | { ok: false; message: string };

/** The load as grouped rows, in the order each item was first added, like "In the truck" on step 1. */
export function loadLinesOf(pieces: readonly LoadPiece[]): LoadLine[] {
  const lines: LoadLine[] = [];
  for (const itemId of Object.keys(countsOf(pieces)) as ItemId[]) {
    const item = ITEM_BY_ID[itemId];
    const mine = pieces.filter((piece) => piece.itemId === itemId);
    lines.push({
      itemId,
      name: item.name,
      plural: item.plural,
      count: mine.length,
      units: mine.reduce((sum, piece) => sum + piece.units, 0),
    });
  }
  return lines;
}

const PAUSE_MS = 600;

export async function sendEstimate(payload: EstimatePayload): Promise<SendResult> {
  // TODO: send the email here. Post `payload` to a server action or route that
  // checks it again, emails the customer and the owners, and return
  // { ok: true, sent: true }, or { ok: false, message } when it fails. Then
  // set SENDS_EMAIL above to true.
  void payload;
  await new Promise((resolve) => setTimeout(resolve, PAUSE_MS));
  return { ok: true, sent: false };
}
