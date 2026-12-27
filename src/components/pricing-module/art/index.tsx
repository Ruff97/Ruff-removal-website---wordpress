import type { ReactElement } from "react";
import { ITEM_BY_ID, type ItemId } from "@/lib/pricing-module/items";
import { HOUSEHOLD_ART } from "./household";
import { OUTDOOR_ART } from "./outdoor";
import { RUFF_ART } from "./ruff";
import type { CutProps } from "./cut";

/** A drawing fills the box from (0, 0) to (item.w, item.h) and returns SVG shapes. */
export type ArtMap = Partial<Record<ItemId, (props: CutProps) => ReactElement>>;

const ART: ArtMap = { ...HOUSEHOLD_ART, ...OUTDOOR_ART, ...RUFF_ART };

/** The item's shapes, for use inside another SVG. Draws from (0, 0) to (w, h). `cut` is how wide the cut lines are. */
export function ItemGlyph({ id, cut = 5 }: { id: ItemId; cut?: number }) {
  const item = ITEM_BY_ID[id];
  const Art = ART[id];
  if (Art) return <Art cut={cut} />;
  return item.shape === "circle" ? (
    <circle cx={item.w / 2} cy={item.h / 2} r={item.w / 2 - 2} fill="#c9d2dc" stroke="#1b1b1b" strokeWidth={3} />
  ) : (
    <rect x={1.5} y={1.5} width={item.w - 3} height={item.h - 3} rx={6} fill="#c9d2dc" stroke="#1b1b1b" strokeWidth={3} />
  );
}

/** The item as a small standalone picture, for buttons and lists. `floor` stands it on the bottom edge. Decorative. */
export function ItemIcon({ id, className, floor = false }: { id: ItemId; className?: string; floor?: boolean }) {
  const item = ITEM_BY_ID[id];
  // The same cut on every button, whatever the item's own size.
  const cut = 2 / Math.min(100 / item.w, 56 / item.h);
  return (
    <svg viewBox={`0 0 ${item.w} ${item.h}`} className={className} preserveAspectRatio={floor ? "xMidYMax meet" : undefined} overflow="visible" aria-hidden="true" focusable="false">
      <ItemGlyph id={id} cut={cut} />
    </svg>
  );
}
