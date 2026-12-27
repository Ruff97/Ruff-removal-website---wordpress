"use client";

import { useId, useState, type KeyboardEvent, type UIEvent } from "react";
import { ItemIcon } from "@/components/pricing-module/art";
import { DISPLAY, FOCUS_RING, PANEL, TILE, TILE_ON } from "@/components/pricing-module/brand";
import { canAdd, countsOf, dollars } from "@/lib/pricing-module/estimate";
import { CATEGORIES, ITEMS, type CategoryId, type ItemDef, type ItemId, type LoadPiece } from "@/lib/pricing-module/items";
import { SURCHARGES } from "@/lib/pricing-module/pricing";

export type ItemPickerProps = {
  pieces: readonly LoadPiece[];
  onAdd: (itemId: ItemId) => void;
  disabled?: boolean;
};

/** "+$75", "+$3 a gallon", "+$100 a seat". Empty when the item has no added fee. */
function priceHint(item: ItemDef): string {
  const rule = SURCHARGES.find((entry) => entry.key === item.surcharge);
  if (!rule) return "";
  return `+${dollars(rule.amount)}${rule.unit === "each" ? "" : ` a ${rule.unit}`}`;
}

/**
 * How much of the picture area a drawing may use, 0.5 to 1. Big things fill
 * the area, small things stay small, but nothing shrinks to a dot.
 */
function pictureShare(item: ItemDef): number {
  const share = Math.sqrt(Math.sqrt(item.w * item.h) / 170);
  return Math.min(1, Math.max(0.8, share));
}

export function ItemPicker({ pieces, onAdd, disabled = false }: ItemPickerProps) {
  const uid = useId();
  const headingId = `${uid}-heading`;
  const tabId = (id: CategoryId) => `${uid}-tab-${id}`;
  const panelId = (id: CategoryId) => `${uid}-panel-${id}`;

  const [active, setActive] = useState<CategoryId>(CATEGORIES[0].id);
  // The last add that was turned away. `nonce` makes a repeat tap read out again.
  // The last item tapped. `nonce` plays its hop again on a repeat tap.
  const [tapped, setTapped] = useState<{ id: ItemId; nonce: number } | null>(null);
  const [blocked, setBlocked] = useState<{ id: ItemId; nonce: number } | null>(null);

  // Which edges of the tab row have more tabs out of sight. The right edge is assumed until the first scroll.
  const [fade, setFade] = useState({ left: false, right: true });

  const counts = countsOf(pieces);

  // The message goes away by itself once that item fits again (after a removal or a dump).
  const blockedCheck = blocked && !disabled ? canAdd(pieces, blocked.id) : null;
  const message = blocked && blockedCheck && !blockedCheck.ok ? blockedCheck.message + (blocked.nonce % 2 ? "\u00a0" : "") : "";

  function selectTab(id: CategoryId) {
    if (id === active) return;
    setActive(id);
    setBlocked(null);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = CATEGORIES.length - 1;
    let next: number;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    selectTab(CATEGORIES[next].id);
    const tab = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next];
    tab?.focus();
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function onTabsScroll(event: UIEvent<HTMLDivElement>) {
    const row = event.currentTarget;
    const left = row.scrollLeft > 2;
    const right = row.scrollLeft + row.clientWidth < row.scrollWidth - 2;
    setFade((previous) => (previous.left === left && previous.right === right ? previous : { left, right }));
  }

  const tabsMask = `linear-gradient(to right, ${fade.left ? "transparent, #000 2rem" : "#000 0"}, ${
    fade.right ? "#000 calc(100% - 2rem), transparent" : "#000 100%"
  })`;

  function onItem(id: ItemId) {
    setTapped((last) => ({ id, nonce: (last?.nonce ?? 0) + 1 }));
    if (disabled) return;
    const check = canAdd(pieces, id);
    if (check.ok) {
      setBlocked(null);
      onAdd(id);
    } else {
      setBlocked((previous) => ({ id, nonce: (previous?.nonce ?? 0) + 1 }));
    }
  }

  return (
    <section aria-labelledby={headingId} className={`@container ${PANEL} p-4 sm:p-5`}>
      <h2 id={headingId} className={`${DISPLAY} text-xl sm:text-2xl`}>
        Tap what you need hauled
      </h2>

      {/* The padding gives focus rings room inside the scroller. The mask fades an edge that has more tabs. */}
      <div
        role="tablist"
        aria-labelledby={headingId}
        onScroll={onTabsScroll}
        style={{ maskImage: tabsMask, WebkitMaskImage: tabsMask }}
        className="-mx-1 mt-3 flex scroll-px-10 gap-2 overflow-x-auto p-1 pr-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {CATEGORIES.map((category, index) => {
          const selected = category.id === active;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={tabId(category.id)}
              aria-selected={selected}
              aria-controls={panelId(category.id)}
              tabIndex={selected ? 0 : -1}
              onClick={(event) => {
                selectTab(category.id);
                event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={`h-11 shrink-0 whitespace-nowrap rounded-full border-2 px-4 text-sm font-bold transition-[background-color,color,border-color] motion-reduce:transition-none ${FOCUS_RING} ${
                selected ? "border-charcoal bg-charcoal text-white" : "border-charcoal/15 bg-white text-charcoal hover:border-charcoal"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/*
        Every panel stays mounted. On a narrow picker the others collapse to no
        height; on a wide one they keep their place (hidden) so the card does
        not change height from tab to tab.
      */}
      <div className="mt-3 grid">
        {CATEGORIES.map((category) => {
          const selected = category.id === active;
          return (
            <div
              key={category.id}
              role="tabpanel"
              id={panelId(category.id)}
              aria-labelledby={tabId(category.id)}
              className={`col-start-1 row-start-1 min-w-0 ${selected ? "" : "invisible h-0 overflow-hidden @2xl:h-auto @2xl:overflow-visible"}`}
            >
              <ul className="grid grid-cols-3 gap-1.5 @[16rem]:gap-2 @md:grid-cols-4 @2xl:grid-cols-5 @4xl:grid-cols-6 @6xl:grid-cols-8">
                {ITEMS.filter((item) => item.category === category.id).map((item) => {
                  const count = counts[item.id] ?? 0;
                  const full = !canAdd(pieces, item.id).ok;
                  const muted = disabled || full;
                  const hint = priceHint(item);
                  const share = `${Math.round(pictureShare(item) * 100)}%`;
                  return (
                    <li key={item.id} className="flex">
                      <button
                        type="button"
                        aria-disabled={muted || undefined}
                        onClick={() => onItem(item.id)}
                        className={`relative flex min-h-[6.75rem] w-full flex-col items-center px-1.5 pb-2 pt-2 text-center transition-[transform,background-color,border-color] duration-150 motion-reduce:transition-none ${FOCUS_RING} ${
                          muted
                            ? `cursor-not-allowed rounded-xl border-2 text-ink/75 ${count > 0 ? "border-rust/50 bg-cream/60" : "border-charcoal/10 bg-charcoal/[0.03]"}`
                            : `${count > 0 ? TILE_ON : TILE} text-charcoal active:scale-95 active:bg-cream motion-reduce:active:scale-100`
                        }`}
                      >
                        <span
                          className={`flex h-14 w-full items-end justify-center transition-[opacity,filter] duration-300 motion-reduce:transition-none ${
                            full ? "opacity-45 grayscale" : disabled ? "opacity-50" : ""
                          }`}
                        >
                          <span
                            key={tapped?.id === item.id ? tapped.nonce : 0}
                            className={`flex items-end justify-center ${count > 0 ? "[--cut:var(--cream)]" : ""} ${tapped?.id === item.id ? "art-hop" : ""}`}
                            style={{ width: share, height: share }}
                          >
                            <ItemIcon id={item.id} floor className="h-full w-full" />
                          </span>
                        </span>
                        <span className="mt-1.5 text-xs font-semibold @[16rem]:text-[0.8125rem] leading-tight">{item.name}</span>
                        {hint ? (
                          <span className={`mt-0.5 text-xs font-semibold leading-tight ${muted || count > 0 ? "" : "text-rust"}`}>{hint}</span>
                        ) : null}
                        {count > 0 ? (
                          <>
                            <span
                              aria-hidden="true"
                              className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-white bg-orange-hot px-1 text-xs font-bold tabular-nums text-white"
                            >
                              {count}
                            </span>
                            <span className="sr-only">({count} in the truck)</span>
                          </>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      <p
        role="status"
        className={`mt-3 flex min-h-14 items-center text-sm @md:min-h-10 font-medium leading-5 text-charcoal ${
          message ? "rounded-xl border-2 border-rust bg-cream px-3 py-1.5" : ""
        }`}
      >
        {message}
      </p>
    </section>
  );
}
