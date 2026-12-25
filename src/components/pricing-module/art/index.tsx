import type { ReactElement } from "react";
import { ITEM_BY_ID, type ItemId } from "@/lib/pricing-module/items";
import { HOUSEHOLD_ART } from "./household";
import { OUTDOOR_ART } from "./outdoor";

/** A drawing fills the box from (0, 0) to (item.w, item.h) and returns SVG shapes. */
export type ArtMap = Partial<Record<ItemId, () => ReactElement>>;

const ART: ArtMap = { ...HOUSEHOLD_ART, ...OUTDOOR_ART };

/** The item's shapes, for use inside another SVG. Draws from (0, 0) to (w, h). */
export function ItemGlyph({ id }: { id: ItemId }) {
  const item = ITEM_BY_ID[id];
  const Art = ART[id];
  if (Art) return <Art />;
  return item.shape === "circle" ? (
    <circle cx={item.w / 2} cy={item.h / 2} r={item.w / 2 - 2} fill="#c9d2dc" stroke="#1b1b1b" strokeWidth={3} />
  ) : (
    <rect x={1.5} y={1.5} width={item.w - 3} height={item.h - 3} rx={6} fill="#c9d2dc" stroke="#1b1b1b" strokeWidth={3} />
  );
}

/** The item as a small standalone picture, for buttons and lists. Decorative. */
export function ItemIcon({ id, className }: { id: ItemId; className?: string }) {
  const item = ITEM_BY_ID[id];
  return (
    <svg viewBox={`0 0 ${item.w} ${item.h}`} className={className} aria-hidden="true" focusable="false">
      <ItemGlyph id={id} />
    </svg>
  );
}
