"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { ItemIcon } from "@/components/pricing-module/art";
import { TRUCK_CUBIC_FEET } from "@/lib/site";
import {
  BUTTON_PRIMARY,
  DISPLAY,
  DIVIDER,
  EYEBROW,
  FINE_PRINT,
  FOCUS_RING,
  NOTE,
  PANEL,
  STEPPER_BUTTON,
  SUBHEAD,
  TILE_ON,
} from "@/components/pricing-module/brand";
import { amountText, canAdd, countsOf, dollars, fillOf, lowerFirst, OVER_ONE_LOAD, round1, shownPct, SMALL_PRINT, type Estimate, type Extras } from "@/lib/pricing-module/estimate";
import { ITEM_BY_ID, NOT_ACCEPTED, sizePctOf, type ItemId, type LoadPiece } from "@/lib/pricing-module/items";
import { HOT_TUB_DEMO, MAX_FLIGHTS, PRICING, STAIRS_PER_FLIGHT } from "@/lib/pricing-module/pricing";

export type EstimatePanelProps = {
  pieces: readonly LoadPiece[];
  estimate: Estimate;
  extras: Extras;
  onExtras: (extras: Extras) => void;
  onAdd: (itemId: ItemId) => void;
  onRemoveOne: (itemId: ItemId) => void;
  onRemoveAll: (itemId: ItemId) => void;
  onSetUnits: (uid: string, units: number) => void;
  onContinue: () => void;
  busy?: boolean;
};

/** Colour changes on buttons fade, except for people who ask for less motion. */
const FADE = "transition-[background-color,color,border-color] motion-reduce:transition-none";

/** "From $125" for a starting price, "$500" for a fixed one, "$700–$900" for a range. */
function totalText(estimate: Estimate): string {
  return `${estimate.isFrom ? "From " : ""}${amountText(estimate.total, estimate.totalMax)}`;
}

/** Tick marks come from the load tiers: "1/4" at 25, up to "Full" at 100. */
const TICKS = PRICING.map((tier) => ({ at: tier.at, label: tier.short }));

function spokenState(estimate: Estimate): string {
  if (estimate.pieceCount === 0 || !estimate.loadName) return "The truck is empty.";
  const price = lowerFirst(totalText(estimate)).replace("\u2013", " to ");
  return `Estimate ${price}. Truck ${shownPct(estimate.fillPct)}% full, ${estimate.loadName.toLowerCase()}.`;
}

function FillBar({ estimate, className }: { estimate: Estimate; className: string }) {
  const pct = shownPct(estimate.fillPct);
  return (
    <div
      role="meter"
      aria-label="How full the truck is"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-valuetext={estimate.loadName ? `${pct}% full, ${estimate.loadName.toLowerCase()}` : "Empty"}
      className={className}
    >
      <div
        className="h-full bg-rust transition-[width] duration-500 ease-out motion-reduce:transition-none"
        style={{ width: `${estimate.fillPct}%` }}
      />
    </div>
  );
}

function FillMeter({ estimate }: { estimate: Estimate }) {
  const pct = shownPct(estimate.fillPct);
  // A minimum pickup is its own price, so no tier is marked for it.
  const currentTick = estimate.pieceCount === 0 || estimate.isFrom ? null : TICKS.find((tick) => estimate.fillPct <= tick.at)?.at;
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <p className={`${DISPLAY} shrink-0 text-2xl`}>
          <span className="tabular-nums">{pct}%</span> <span className="text-base">full</span>
        </p>
        <p className="rounded-full bg-sand px-3 py-0.5 text-xs font-bold uppercase leading-5 tracking-wide text-charcoal">{estimate.loadName ?? "Empty truck"}</p>
      </div>
      <div className="relative mt-3 overflow-hidden rounded-full bg-charcoal/10">
        <FillBar estimate={estimate} className="h-4" />
        {TICKS.filter((tick) => tick.at < 100).map((tick) => (
          <span
            key={tick.at}
            aria-hidden="true"
            className={`absolute inset-y-0 w-0.5 -translate-x-1/2 ${estimate.fillPct > tick.at ? "bg-white/70" : "bg-charcoal/40"}`}
            style={{ left: `${tick.at}%` }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="relative mx-0.5 mt-1.5 h-4 text-xs leading-4 tabular-nums">
        {TICKS.map((tick) => (
          <span
            key={tick.at}
            className={`absolute top-0 ${tick.at >= 100 ? "right-0" : "-translate-x-1/2"} ${
              tick.at === currentTick ? "font-bold text-charcoal" : "font-medium text-ink/70"
            }`}
            style={tick.at >= 100 ? undefined : { left: `${tick.at}%` }}
          >
            {tick.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function MinusIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" focusable="false">
      <path d="M3 8h10" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" focusable="false">
      <path d="M3 8h10M8 3v10" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function StepButton({ label, blocked, onPress, children }: { label: string; blocked: boolean; onPress: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-disabled={blocked || undefined}
      onClick={onPress}
      className={`${STEPPER_BUTTON} shrink-0 active:bg-sand aria-disabled:active:bg-white ${FADE}`}
    >
      {children}
    </button>
  );
}

function CheckRow({ checked, disabled, onChange, title, note }: { checked: boolean; disabled: boolean; onChange: (checked: boolean) => void; title: string; note: string }) {
  return (
    <label className={`flex cursor-pointer items-start gap-3 px-3 py-2.5 ${checked ? TILE_ON : "rounded-xl border-2 border-charcoal/10 bg-white"}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={(event) => onChange(event.target.checked)} className={`mt-0.5 size-5 shrink-0 accent-rust ${FOCUS_RING}`} />
      <span>
        <span className="block text-sm font-bold leading-5 text-charcoal">{title}</span>
        <span className="block text-[0.8125rem] leading-5 text-ink/80">{note}</span>
      </span>
    </label>
  );
}

/** One row of "In the truck": a group of like pieces, or one piece counted in units. */
type Row = { key: string; itemId: ItemId; count: number; piece?: LoadPiece };

/** Rows in the order each item was first added. The review step lists the load the same way (loadLinesOf). */
function rowsOf(pieces: readonly LoadPiece[]): Row[] {
  const counts = countsOf(pieces);
  const rows: Row[] = [];
  for (const itemId of Object.keys(counts) as ItemId[]) {
    if (ITEM_BY_ID[itemId].units) {
      for (const piece of pieces) if (piece.itemId === itemId) rows.push({ key: piece.uid, itemId, count: 1, piece });
    } else {
      rows.push({ key: itemId, itemId, count: counts[itemId] ?? 0 });
    }
  }
  return rows;
}

export function EstimatePanel({
  pieces,
  estimate,
  extras,
  onExtras,
  onAdd,
  onRemoveOne,
  onRemoveAll,
  onSetUnits,
  onContinue,
  busy = false,
}: EstimatePanelProps) {
  const headingId = useId();
  const empty = pieces.length === 0;
  const rows = rowsOf(pieces);

  // Nothing is read out until the load first changes.
  const spoken = spokenState(estimate);
  const [firstSpoken] = useState(spoken);
  const [changed, setChanged] = useState(false);
  if (!changed && spoken !== firstSpoken) setChanged(true);

  // The last "more" press that was turned away, shown under its row.
  const [blocked, setBlocked] = useState<{ row: string; message: string; nonce: number } | null>(null);
  // Pile sizes the customer typed, in feet, by piece.
  const [dims, setDims] = useState<Record<string, { l: number; w: number; h: number }>>({});
  const blockedRow = busy ? null : rows.find((row) => row.key === blocked?.row);
  const blockedMessage = blocked && blockedRow && moreCheck(blockedRow) ? blocked.message : "";

  const listHeading = useRef<HTMLHeadingElement>(null);
  const emptyHeading = useRef<HTMLParagraphElement>(null);

  /** Why this row can't take one more, or "" when it can. */
  function moreCheck(row: Row): string {
    const item = ITEM_BY_ID[row.itemId];
    if (item.units && row.piece) {
      if (row.piece.units >= item.units.max) return `That's the biggest ${lowerFirst(item.name)} this tool can show. Call or text us for more.`;
      return round1(fillOf(pieces) + sizePctOf(row.itemId)) > 100 ? OVER_ONE_LOAD : "";
    }
    const check = canAdd(pieces, row.itemId);
    return check.ok ? "" : check.message;
  }

  function block(row: Row, message: string) {
    setBlocked((previous) => ({ row: row.key, message, nonce: (previous?.nonce ?? 0) + 1 }));
  }

  /** After a row goes away, keep keyboard focus inside the panel. */
  function focusAfterRemoval() {
    requestAnimationFrame(() => (listHeading.current ?? emptyHeading.current)?.focus());
  }

  function more(row: Row) {
    if (busy) return;
    const reason = moreCheck(row);
    if (reason) return block(row, reason);
    setBlocked(null);
    if (row.piece) onSetUnits(row.piece.uid, row.piece.units + 1);
    else onAdd(row.itemId);
  }

  function fewer(row: Row) {
    if (busy) return;
    const units = ITEM_BY_ID[row.itemId].units;
    if (units && row.piece) {
      if (row.piece.units <= units.min) return;
      setBlocked(null);
      onSetUnits(row.piece.uid, row.piece.units - 1);
      return;
    }
    setBlocked(null);
    onRemoveOne(row.itemId);
    if (row.count <= 1) focusAfterRemoval();
  }

  function removeAll(row: Row) {
    if (busy) return;
    setBlocked(null);
    onRemoveAll(row.itemId);
    focusAfterRemoval();
  }

  const actionsOff = empty || busy;

  return (
    <section aria-labelledby={headingId} className={`@container ${PANEL} p-4 text-ink sm:p-5`}>
      <style>{POP_CSS}</style>

      <FillMeter estimate={estimate} />

      <div className={`mt-5 border-t-2 ${DIVIDER} pt-4`}>
        <h2 id={headingId} className={EYEBROW}>
          Ballpark estimate
        </h2>
        {empty ? (
          <div className="mt-1">
            <p ref={emptyHeading} tabIndex={-1} className={`${DISPLAY} text-2xl ${FOCUS_RING}`}>
              Tap an item to load the truck
            </p>
            <p className={`mt-1 ${NOTE}`}>Your estimate builds as you add things.</p>
          </div>
        ) : (
          <p key={totalText(estimate)} className={`pm-total-pop mt-1 ${DISPLAY} ${estimate.totalMax > estimate.total ? "text-4xl" : "text-5xl"} tabular-nums`}>
            {estimate.isFrom ? <span className="mr-2 text-2xl">From</span> : null}
            {amountText(estimate.total, estimate.totalMax)}
          </p>
        )}
      </div>

      {estimate.loadLine ? (
        <dl className="mt-4 text-[0.9375rem] leading-snug">
          {[estimate.loadLine, ...estimate.surchargeLines].map((line) => (
            <div key={line.key} className="flex items-baseline justify-between gap-4 py-1.5">
              <dt className="min-w-0">
                {line.label}
                {line.detail ? <span className="block text-[0.8125rem] text-ink/70">{line.detail}</span> : null}
              </dt>
              <dd className="shrink-0 text-right font-semibold tabular-nums">{amountText(line.amount, line.amountMax)}</dd>
            </div>
          ))}
          <div className="mt-1.5 flex items-baseline justify-between gap-4 border-t-2 border-charcoal pt-3 text-base font-bold text-charcoal">
            <dt>Estimate</dt>
            <dd className="shrink-0 text-right tabular-nums">{totalText(estimate)}</dd>
          </div>
        </dl>
      ) : null}

      {empty ? null : (
        <div className={`mt-5 border-t-2 ${DIVIDER} pt-4`}>
          <h3 ref={listHeading} tabIndex={-1} className={`inline-block ${SUBHEAD} ${FOCUS_RING}`}>
            In the truck
          </h3>
          <ul className="mt-2 space-y-2">
            {rows.map((row) => {
              const item = ITEM_BY_ID[row.itemId];
              const units = item.units && row.piece ? item.units : null;
              const seats = row.piece?.units ?? 0;
              const moreOff = busy || moreCheck(row) !== "";
              const fewerOff = busy || (units ? seats <= units.min : false);
              const thing = lowerFirst(item.name);
              const title = row.count > 1 ? item.plural : item.name;
              return (
                <li key={row.key} className={`${TILE_ON} p-2`}>
                  {/* On the narrowest phones the buttons drop under the name, so the name has room to stay in whole words. */}
                  <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-x-2 gap-y-2.5 @[17rem]:grid-cols-[2.25rem_minmax(0,1fr)_auto] @[20rem]:grid-cols-[2.75rem_minmax(0,1fr)_auto] @[20rem]:gap-x-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-1 @[20rem]:h-11 @[20rem]:w-11">
                      <ItemIcon id={row.itemId} className="h-full w-full" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.9375rem] font-bold leading-tight text-charcoal [overflow-wrap:anywhere]">{title}</p>
                      <button
                        type="button"
                        aria-disabled={busy || undefined}
                        onClick={() => removeAll(row)}
                        className={`relative -ml-1 mt-0.5 px-1 py-1 text-[0.8125rem] font-medium leading-4 underline underline-offset-2 after:absolute after:inset-x-0 after:-inset-y-2.5 after:content-[''] ${FOCUS_RING} ${
                          busy ? "cursor-not-allowed text-ink/45" : "text-ink/85 hover:text-charcoal hover:decoration-2"
                        }`}
                      >
                        Remove<span className="sr-only"> all {lowerFirst(item.plural)}</span>
                      </button>
                    </div>
                    <div
                      role="group"
                      aria-label={units ? `${item.name} ${units.plural}` : `How many ${lowerFirst(item.plural)}`}
                      className={`${item.measure ? "hidden" : "col-start-2 flex items-center @[17rem]:col-start-auto"}`}
                    >
                      <StepButton label={units ? `One ${units.label} fewer on the ${thing}` : `Remove one ${thing}`} blocked={fewerOff} onPress={() => fewer(row)}>
                        <MinusIcon />
                      </StepButton>
                      <span className="min-w-7 whitespace-nowrap px-1.5 text-center text-sm font-bold tabular-nums text-charcoal">
                        {units ? `${seats} ${seats === 1 ? units.label : units.plural}` : row.count}
                      </span>
                      <StepButton label={units ? `One ${units.label} more on the ${thing}` : `Add one ${thing}`} blocked={moreOff} onPress={() => more(row)}>
                        <PlusIcon />
                      </StepButton>
                    </div>
                  </div>
                  {item.stairs ? (
                    <label className="mt-2 flex items-center justify-between gap-2 border-t-2 border-charcoal/15 pt-2 text-[0.8125rem] font-medium leading-4 text-charcoal">
                      <span>
                        Flights of stairs <span className="whitespace-nowrap">(+{dollars(STAIRS_PER_FLIGHT)} each{row.count > 1 ? ", per item" : ""})</span>
                        <span className="sr-only"> for the {row.count > 1 ? lowerFirst(item.plural) : thing}</span>
                      </span>
                      <select
                        value={extras.stairs[row.itemId] ?? 0}
                        disabled={busy}
                        onChange={(event) => onExtras({ ...extras, stairs: { ...extras.stairs, [row.itemId]: Number(event.target.value) } })}
                        className={`h-11 shrink-0 rounded-lg border-2 border-charcoal/45 bg-white px-2 text-base font-bold ${FOCUS_RING}`}
                      >
                        {Array.from({ length: MAX_FLIGHTS + 1 }, (_, flights) => (
                          <option key={flights} value={flights}>
                            {flights === 0 ? "None" : flights}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                  {item.measure && row.piece
                    ? (() => {
                        const piece = row.piece;
                        const size = dims[piece.uid] ?? item.measure;
                        const setSide = (side: "l" | "w" | "h", value: number) => {
                          const next = { ...size, [side]: Math.max(0, value) };
                          setDims((all) => ({ ...all, [piece.uid]: next }));
                          const cuft = Math.round(next.l * next.w * next.h);
                          if (cuft > 0) onSetUnits(piece.uid, cuft);
                        };
                        const sides = [
                          ["l", "Length"],
                          ["w", "Width"],
                          ["h", "Height"],
                        ] as const;
                        return (
                          <div className="mt-2 border-t-2 border-charcoal/15 pt-2">
                            <p className="text-[0.8125rem] font-medium leading-4 text-charcoal">Measure the pile, in feet</p>
                            <div className="mt-1.5 grid grid-cols-3 gap-2">
                              {sides.map(([side, label]) => (
                                <label key={side} className="text-xs font-semibold text-ink/80">
                                  {label}
                                  <input
                                    type="number"
                                    inputMode="decimal"
                                    min={0}
                                    max={40}
                                    step={0.5}
                                    value={size[side]}
                                    disabled={busy}
                                    onChange={(event) => setSide(side, Number(event.target.value))}
                                    className={`mt-0.5 h-11 w-full rounded-lg border-2 border-charcoal/45 bg-white px-2 text-base font-bold text-charcoal ${FOCUS_RING}`}
                                  />
                                </label>
                              ))}
                            </div>
                            <p className="mt-1.5 text-xs text-ink/80">
                              About {piece.units} cu ft, {round1(((piece.units * item.cuft) / TRUCK_CUBIC_FEET) * 100)}% of the truck{item.cuft > 1 ? ", counted double for weight" : ""}. Our truck bed is 12 × 8 × 4.5 ft.
                            </p>
                          </div>
                        );
                      })()
                    : null}
                  {item.demo ? (
                    <div className="mt-2 border-t-2 border-charcoal/15 pt-2">
                      <label className="flex items-center justify-between gap-2 text-[0.8125rem] font-medium leading-4 text-charcoal">
                        <span>
                          Needs demo?
                          <span className="sr-only"> for the {row.count > 1 ? lowerFirst(item.plural) : thing}</span>
                        </span>
                        <select
                          value={extras.demo?.[row.itemId] ? "yes" : "no"}
                          disabled={busy}
                          onChange={(event) =>
                            onExtras({ ...extras, demo: { ...(extras.demo ?? {}), [row.itemId]: event.target.value === "yes" } })
                          }
                          className={`h-11 shrink-0 rounded-lg border-2 border-charcoal/45 bg-white px-2 text-base font-bold ${FOCUS_RING}`}
                        >
                          <option value="no">No</option>
                          <option value="yes">Yes</option>
                        </select>
                      </label>
                      {extras.demo?.[row.itemId] ? (
                        <p className="mt-2 border-l-4 border-rust bg-white px-3 py-2 text-sm font-semibold leading-5 text-charcoal">
                          Demolition adds labor fees. We&apos;ll quote them on site before any work begins.
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                  {blockedMessage && blocked?.row === row.key ? (
                    <p className="mt-2 border-l-4 border-rust bg-white px-3 py-2 text-sm font-semibold leading-5 text-charcoal">{blockedMessage}</p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {empty ? null : (
        <div className="mt-4 space-y-2">
          {pieces.some((piece) => piece.itemId === "hotTub") ? (
            <CheckRow
              checked={extras.hotTubDemo}
              disabled={busy}
              onChange={(hotTubDemo) => onExtras({ ...extras, hotTubDemo })}
              title={HOT_TUB_DEMO.label}
              note={`${HOT_TUB_DEMO.note}, +${amountText(HOT_TUB_DEMO.min, HOT_TUB_DEMO.max)}`}
            />
          ) : null}
          <CheckRow
            checked={extras.discount}
            disabled={busy}
            onChange={(discount) => onExtras({ ...extras, discount })}
            title="10% military and first responder discount"
            note="Thank you for your service. Mention it when you book."
          />
        </div>
      )}

      {estimate.notices.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {estimate.notices.map((notice) => (
            <li key={notice.key} className="flex gap-2.5 rounded-xl bg-cream px-3 py-2.5 text-sm leading-5">
              <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-rust" aria-hidden="true" focusable="false">
                <rect width="20" height="20" fill="currentColor" />
                <path d="M10 8.5V15M10 4.5V7" stroke="var(--color-paper)" strokeWidth="2.5" />
              </svg>
              <span>{notice.text}</span>
            </li>
          ))}
        </ul>
      ) : null}

      <p className={`mt-4 ${FINE_PRINT}`}>{SMALL_PRINT}</p>

      <details className={`group mt-3 border-t-2 ${DIVIDER} pt-1`}>
        <summary className={`flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 ${SUBHEAD} [&::-webkit-details-marker]:hidden ${FOCUS_RING}`}>
          What we can&apos;t take
          <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-rust transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" focusable="false">
            <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </summary>
        <ul className="list-[square] space-y-1 pb-2 pl-5 text-sm leading-5 text-ink/80 marker:text-rust">
          {NOT_ACCEPTED.map((thing) => (
            <li key={thing}>{thing}</li>
          ))}
        </ul>
      </details>

      <div className={`mt-3 flex border-t-2 ${DIVIDER} pt-4`}>
        <button
          type="button"
          aria-disabled={actionsOff || undefined}
          onClick={() => {
            if (!actionsOff) onContinue();
          }}
          className={`${BUTTON_PRIMARY} flex-1 ${FADE}`}
        >
          Next: your location
        </button>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {blockedMessage ? blockedMessage + ((blocked?.nonce ?? 0) % 2 ? "\u00a0" : "") : changed ? spoken : ""}
      </p>
    </section>
  );
}

/** A small settle when the total changes. Off for people who ask for less motion. */
const POP_CSS = `
@keyframes pm-total-pop { from { opacity: 0.3; transform: translateY(0.3rem); } to { opacity: 1; transform: none; } }
.pm-total-pop { animation: pm-total-pop 240ms cubic-bezier(0.2, 0.8, 0.2, 1); }
@media (prefers-reduced-motion: reduce) { .pm-total-pop { animation: none; } }
`;

/** One row for phones: fill bar along the top, then how full, which load, and the total. */
export function EstimateStrip({ estimate }: { estimate: Estimate }) {
  const empty = estimate.pieceCount === 0;
  return (
    <div className="@container relative flex h-14 items-center justify-between gap-3 overflow-hidden rounded-xl bg-charcoal px-3 pt-2 text-sand">
      <FillBar estimate={estimate} className="absolute inset-x-0 top-0 h-2 bg-khaki" />
      {empty ? (
        <>
          <p className="shrink-0 text-xs font-bold uppercase tracking-wide">Empty truck</p>
          <p className="text-right text-sm leading-tight text-khaki">Tap an item to load it</p>
        </>
      ) : (
        <>
          {/* On narrow phones the load name sits under the percent, where there is room for all of it. */}
          <p className="min-w-0 text-xs font-bold uppercase leading-tight tracking-wide">
            <span className="whitespace-nowrap text-sm leading-tight tabular-nums">{shownPct(estimate.fillPct)}% full</span>{" "}
            <span className="block text-khaki @[20rem]:ml-1 @[20rem]:inline @[20rem]:border-l-2 @[20rem]:border-sand/40 @[20rem]:pl-2">
              {estimate.loadName}
            </span>
          </p>
          <p className="shrink-0 font-display text-2xl leading-none tabular-nums">
            {estimate.isFrom ? <span className="mr-1.5 text-base text-khaki">From</span> : null}
            {amountText(estimate.total, estimate.totalMax)}
          </p>
        </>
      )}
    </div>
  );
}
