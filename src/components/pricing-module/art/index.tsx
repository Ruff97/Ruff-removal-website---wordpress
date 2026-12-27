import Image from "next/image";
import { ITEM_BY_ID, type ItemId } from "@/lib/pricing-module/items";

/**
 * Each item is a photo with its background cut away, saved at the item's own w to h
 * shape. The truck/ copies have a thin dark edge, so pale things such as a fridge
 * still show through the side panel.
 */
const PHOTOS = "/images/pricing/items";

/** An item's own photo, or a borrowed one. A name with a dot is a full file name. */
const photoFile = (photo: string | undefined, id: string) => (photo?.includes(".") ? photo : `${photo ?? id}.webp`);

/** The item's photo, for use inside the truck's SVG. Fills the box from (0, 0) to (w, h). */
export function ItemGlyph({ id }: { id: ItemId }) {
  const item = ITEM_BY_ID[id];
  return <image href={`${PHOTOS}/truck/${photoFile(item.photo, id)}`} width={item.w} height={item.h} preserveAspectRatio="none" />;
}

/** The item as a small standalone picture, for buttons and lists. `floor` stands it on the bottom edge. Decorative. */
export function ItemIcon({ id, className = "", floor = false }: { id: ItemId; className?: string; floor?: boolean }) {
  const item = ITEM_BY_ID[id];
  return (
    <Image
      src={`${PHOTOS}/${photoFile(item.photo, id)}`}
      alt=""
      width={item.w}
      height={item.h}
      unoptimized
      draggable={false}
      className={`object-contain ${floor ? "object-bottom" : ""} ${className}`}
    />
  );
}
