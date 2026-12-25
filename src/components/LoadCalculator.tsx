"use client";

import { useId, useMemo, useState } from "react";
import {
  ADDONS,
  ESTIMATOR_ITEMS,
  LOAD_SIZES,
  MINIMUM_PRICE,
  SITE,
  TRUCK_CUBIC_FEET,
  type EstimatorItem,
} from "@/lib/site";

const STAIRS_PER_FLIGHT = 20; // per item, per flight of stairs

function money(value: number) {
  return `$${Math.round(value)}`;
}

type Line = { key: number; itemId: string; optionId?: string; count: number; stairs: number }; // flights of stairs

function itemFor(id: string) {
  return ESTIMATOR_ITEMS.find((item) => item.id === id) as EstimatorItem;
}

function lineSize(line: Line) {
  const item = itemFor(line.itemId);
  const option = item.options?.find((o) => o.id === line.optionId);
  return { cuft: option?.cuft ?? item.cuft, fee: option?.fee ?? item.fee };
}

// Price for a share of the 12x8x4 bed. Up to about one couch's worth it is
// the minimum. Between the load sizes the price slides smoothly from one to
// the next, so a partly-full truck isn't charged the next size up. Past a
// full load, each extra truck is priced the same way. Rounded to $5.
const MINIMUM_FILL = 0.14;
function priceForFill(fill: number): number {
  if (fill <= 0) return 0;
  if (fill > 1) {
    const full = LOAD_SIZES[LOAD_SIZES.length - 1].min;
    return Math.floor(fill) * full + (fill % 1 > 0.0001 ? priceForFill(fill % 1) : 0);
  }
  const points: [number, number][] = [
    [MINIMUM_FILL, MINIMUM_PRICE],
    ...LOAD_SIZES.map((size): [number, number] => [size.fill, size.min]),
  ];
  if (fill <= MINIMUM_FILL) return MINIMUM_PRICE;
  for (let i = 1; i < points.length; i++) {
    const [f0, p0] = points[i - 1];
    const [f1, p1] = points[i];
    if (fill <= f1) return Math.round((p0 + ((fill - f0) / (f1 - f0)) * (p1 - p0)) / 5) * 5;
  }
  return LOAD_SIZES[LOAD_SIZES.length - 1].min;
}

function loadLabel(fill: number) {
  if (fill <= 0) return "Empty";
  if (fill <= MINIMUM_FILL) return "Minimum pickup";
  if (fill > 1) return `${Math.ceil(fill)} truckloads`;
  const exact = LOAD_SIZES.find((size) => Math.abs(fill - size.fill) < 0.02);
  if (exact) return exact.name;
  const next = LOAD_SIZES.find((size) => fill < size.fill) ?? LOAD_SIZES[LOAD_SIZES.length - 1];
  return `Under a ${next.name.toLowerCase()}`;
}

export function LoadCalculator() {
  const [lines, setLines] = useState<Line[]>([]);
  const [dumping, setDumping] = useState(false);
  // Tip the bed, let the load slide out, then clear the list.
  function dumpTruck() {
    setDumping(true);
    window.setTimeout(() => {
      setLines([]);
      setDumping(false);
    }, 1700);
  }
  const [nextKey, setNextKey] = useState(1);
  const [addons, setAddons] = useState<string[]>([]);
  const [veteran, setVeteran] = useState(false);

  const estimate = useMemo(() => {
    let fill = 0;
    let fees = 0;
    for (const line of lines) {
      const size = lineSize(line);
      fill += (line.count * size.cuft) / TRUCK_CUBIC_FEET;
      fees += line.count * size.fee;
    }
    const stairs = lines.reduce((sum, line) => sum + line.count * line.stairs * STAIRS_PER_FLIGHT, 0);
    const chosen = ADDONS.filter((addon) => addons.includes(addon.id));
    const extraMin = stairs + chosen.reduce((sum, a) => sum + a.min, 0);
    const extraMax = stairs + chosen.reduce((sum, a) => sum + a.max, 0);
    const base = priceForFill(fill);
    const factor = veteran ? 0.9 : 1;
    return {
      fill,
      fees,
      stairs,
      min: fill > 0 ? (base + fees + extraMin) * factor : 0,
      max: fill > 0 ? (base + fees + extraMax) * factor : 0,
    };
  }, [lines, addons, veteran]);

  function add(item: EstimatorItem) {
    // Items with a kind (couch type, mattress size) get their own line, so
    // someone can add a sectional and a loveseat. Others just count up.
    const existing = item.options ? undefined : lines.find((line) => line.itemId === item.id);
    if (existing) {
      update(existing.key, { count: existing.count + 1 });
      return;
    }
    setLines([...lines, { key: nextKey, itemId: item.id, optionId: item.options?.[0].id, count: 1, stairs: 0 }]);
    setNextKey(nextKey + 1);
  }

  function update(key: number, patch: Partial<Line>) {
    setLines((current) =>
      current
        .map((line) => (line.key === key ? { ...line, ...patch } : line))
        .filter((line) => line.count > 0),
    );
  }

  function toggleAddon(id: string) {
    setAddons((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const empty = estimate.fill <= 0;

  return (
    <section id="estimate" className="border-2 border-charcoal bg-khaki p-4 shadow-[8px_8px_0_#141413] sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-rust">
            12 × 8 × 4 ft dump truck estimator
          </p>
          <h2 className="mt-1 font-display text-3xl text-charcoal sm:text-4xl">
            Tap your junk. Watch the truck fill.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-ink/80">
          Somewhere between sizes? We&apos;ll price it fairly on-site. You
          always get your exact price before any work begins.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="order-2 lg:order-1">
          <DumpBed fill={estimate.fill} label={loadLabel(estimate.fill)} dumping={dumping} />
          {lines.length > 0 ? (
            <button
              type="button"
              onClick={dumpTruck}
              disabled={dumping}
              className="btn-orange mt-3 w-full rounded-full px-5 py-4 font-display text-xl uppercase tracking-wide disabled:opacity-70"
            >
              {dumping ? "Dumping…" : "🚛 Dump the truck"}
            </button>
          ) : null}

          <p className="mt-5 text-sm font-bold uppercase tracking-wide text-charcoal">
            What are we hauling? Tap to add.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {ESTIMATOR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => add(item)}
                className="flex min-h-14 items-center gap-2 border-2 border-charcoal/20 bg-paper px-2 py-2 text-left hover:border-orange"
              >
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <span>
                  <span className="block text-xs font-bold leading-tight text-charcoal">{item.label}</span>
                  {item.fee > 0 ? (
                    <span className="block text-[11px] text-ink/70">+{money(item.fee)} fee</span>
                  ) : null}
                </span>
              </button>
            ))}
          </div>

          {lines.length > 0 ? (
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold uppercase tracking-wide text-charcoal">In the truck</p>
              </div>
              <ul className="mt-2 space-y-2">
                {lines.map((line) => {
                  const item = itemFor(line.itemId);
                  return (
                    <li key={line.key} className="border-2 border-orange bg-sand px-3 py-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 text-sm font-bold text-charcoal">
                          <span aria-hidden="true">{item.icon}</span>
                          {item.label}
                        </span>
                        <span className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => update(line.key, { count: line.count - 1 })}
                            className="h-8 w-8 border-2 border-charcoal bg-paper font-bold"
                            aria-label={`Remove one ${item.label}`}
                          >
                            −
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{line.count}</span>
                          <button
                            type="button"
                            onClick={() => update(line.key, { count: line.count + 1 })}
                            className="h-8 w-8 border-2 border-charcoal bg-paper font-bold"
                            aria-label={`Add one more ${item.label}`}
                          >
                            +
                          </button>
                        </span>
                      </div>
                      {item.options ? (
                        <label className="mt-2 block text-xs font-semibold text-ink/80">
                          What kind?
                          <select
                            value={line.optionId}
                            onChange={(event) => update(line.key, { optionId: event.target.value })}
                            className="mt-1 block w-full border-2 border-charcoal bg-paper px-2 py-2 text-sm"
                          >
                            {item.options.map((option) => (
                              <option key={option.id} value={option.id}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : null}
                      {item.askStairs ? (
                        <label className="mt-2 flex items-center gap-2 text-xs font-semibold text-ink/80">
                          Flights of stairs to get it out
                          <select
                            value={line.stairs}
                            onChange={(event) => update(line.key, { stairs: Number(event.target.value) })}
                            className="border-2 border-charcoal bg-paper px-2 py-1 text-xs"
                          >
                            {[0, 1, 2, 3, 4].map((n) => (
                              <option key={n} value={n}>
                                {n === 0 ? "None" : n}
                              </option>
                            ))}
                          </select>
                          <span className="text-ink/60">+$20 per flight</span>
                        </label>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}

          <p className="mt-3 text-xs text-ink/70">
            Concrete, dirt and other heavy material fill the truck twice as fast
            because of the weight.
          </p>

          {/* Phones: keep the price in view while tapping items (sits above the Call/Book bar). */}
          {!empty ? (
            <a
              href="#estimate"
              className="sticky bottom-[5.75rem] z-30 mt-4 flex items-center justify-between rounded-2xl border-2 border-charcoal bg-charcoal px-4 py-3 text-sand shadow-[4px_4px_0_#8c431c] lg:hidden"
            >
              <span className="text-xs font-bold uppercase tracking-wide text-khaki">
                {loadLabel(estimate.fill)}
              </span>
              <span className="font-display text-2xl">
                {estimate.min === estimate.max
                  ? `About ${money(estimate.min)}`
                  : `${money(estimate.min)}–${money(estimate.max)}`}
              </span>
            </a>
          ) : null}
        </div>

        <div className="order-1 border-2 border-charcoal bg-cream p-4 lg:order-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-rust">
            {empty ? "Your estimate" : loadLabel(estimate.fill)}
          </p>
          <p className="mt-2 font-display text-5xl text-charcoal">
            {empty
              ? "$0"
              : estimate.min === estimate.max
                ? `About ${money(estimate.min)}`
                : `${money(estimate.min)}–${money(estimate.max)}`}
          </p>
          {empty ? (
            <p className="mt-1 text-sm text-ink/75">Tap items to start filling the truck.</p>
          ) : (
            <p className="mt-1 text-sm text-ink/75">
              {estimate.fees > 0 ? `Includes ${money(estimate.fees)} in item fees. ` : ""}
              {estimate.stairs > 0 ? `Includes ${money(estimate.stairs)} for stairs ($20 per flight).` : ""}
            </p>
          )}
          {veteran ? (
            <p className="mt-1 text-sm font-semibold text-rust">
              10% military & first responder discount applied
            </p>
          ) : null}

          <div className="mt-4 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
            <div className="border border-charcoal/30 bg-paper px-2 py-1">
              <span className="block font-bold">Small pickup</span>from {money(MINIMUM_PRICE)}
            </div>
            {LOAD_SIZES.map((size) => (
              <div key={size.id} className="border border-charcoal/30 bg-paper px-2 py-1">
                <span className="block font-bold">{size.short} load</span>
                {size.price}
              </div>
            ))}
          </div>

          {ADDONS.length > 0 ? (
            <fieldset className="mt-5">
              <legend className="text-sm font-bold uppercase tracking-wide text-charcoal">
                Anything else?
              </legend>
              <div className="mt-3 space-y-2">
                {ADDONS.map((addon) => {
                  const checked = addons.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-start gap-3 border-2 px-3 py-2 ${
                        checked ? "border-orange bg-sand" : "border-charcoal/20 bg-paper"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="mt-1"
                        checked={checked}
                        onChange={() => toggleAddon(addon.id)}
                      />
                      <span>
                        <span className="block text-sm font-bold text-charcoal">{addon.label}</span>
                        <span className="block text-xs text-ink/70">
                          {addon.note} · +{money(addon.min)}–{money(addon.max)}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          <label className="mt-4 flex cursor-pointer items-start gap-3 border-2 border-charcoal bg-sand px-3 py-3">
            <input
              type="checkbox"
              className="mt-1"
              checked={veteran}
              onChange={(event) => setVeteran(event.target.checked)}
            />
            <span>
              <span className="block text-sm font-bold text-charcoal">
                10% Military & First Responder Discount
              </span>
              <span className="block text-xs text-ink/70">
                Thank you for your service. Mention it when you book.
              </span>
            </span>
          </label>

          <p className="mt-4 text-xs text-ink/70">
            This is a rough guess. Your final price depends on weight, materials
            and access, and you always hear it before we start.
          </p>

          <div className="mt-4 flex flex-col gap-2">
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-orange px-4 py-3 text-center text-sm font-bold uppercase tracking-wide"
            >
              Book This Load Online
            </a>
            <a
              href={`sms:${SITE.phoneTel}`}
              className="border-2 border-charcoal bg-paper px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-charcoal"
            >
              Text Us a Photo
            </a>
            <a
              href={`tel:${SITE.phoneTel}`}
              className="border-2 border-charcoal bg-charcoal px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-sand"
            >
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function DumpBed({ fill, label, dumping }: { fill: number; label: string; dumping: boolean }) {
  const clipId = useId().replace(/:/g, "");
  const shown = Math.min(fill, 1);
  const fillWidth = 262 * shown;
  const tan = "#e6d49a";
  const black = "#141413";
  const rust = "#8c431c";
  return (
    <div className="overflow-hidden border-2 border-charcoal bg-paper p-3">
      <svg viewBox="0 0 420 200" className="h-auto w-full" role="img" aria-label={`Ruff Removal dump truck: ${label}`}>
        {/* ground */}
        <rect x="0" y="186" width="420" height="4" fill={black} opacity="0.15" />

        {/* chassis + cab (stays put) */}
        <rect x="20" y="146" width="370" height="14" fill={black} />
        <path d="M22 150V92c0-8 6-14 14-14h44l16 30v42z" fill={tan} stroke={black} strokeWidth="3" />
        <path d="M38 86h36l12 22H38z" fill="#2b3a40" />
        <rect x="90" y="96" width="14" height="54" fill={black} />
        {/* cab splatter */}
        <path d="M24 140l18-22 6 4-16 22zM30 128l22-26 5 3-20 26z" fill={rust} />
        <circle cx="62" cy="132" r="3" fill={black} />
        <circle cx="70" cy="124" r="2" fill={black} />
        <circle cx="56" cy="140" r="2.4" fill={black} />
        <text x="46" y="122" fontSize="8" fontWeight="800" fill={black}>RUFF</text>

        {/* wheels */}
        {[60, 312, 350].map((x) => (
          <g key={x}>
            <circle cx={x} cy="166" r="18" fill={black} />
            <circle cx={x} cy="166" r="7" fill="#9b968a" />
          </g>
        ))}

        {/* dump bed: tips up around the rear hinge */}
        <g
          style={{
            transformOrigin: "392px 146px",
            transformBox: "view-box",
            transform: dumping ? "rotate(32deg)" : "rotate(0deg)",
            transition: "transform 700ms cubic-bezier(.5,0,.3,1)",
          }}
        >
          <rect x="110" y="44" width="282" height="102" fill={tan} stroke={black} strokeWidth="4" />
          <clipPath id={clipId}>
            <rect x="114" y="48" width="274" height="94" />
          </clipPath>
          <g clipPath={`url(#${clipId})`}>
            {/* the junk: slides out the back when dumping */}
            <g
              style={{
                transform: dumping ? "translate(320px, 40px)" : "translate(0, 0)",
                opacity: dumping ? 0 : 1,
                transition: "transform 650ms ease-in 450ms, opacity 300ms ease-in 800ms",
              }}
            >
              <rect x="114" y="48" width={fillWidth} height="94" fill={rust} opacity="0.85" style={{ transition: "width 400ms ease-out" }} />
            </g>
            {/* truck-wrap splatter on the rear of the box */}
            <path d="M300 142l70-94 14 6-66 88zM330 142l56-76 6 10-44 66zM272 142l40-52 8 4-34 48z" fill={rust} opacity="0.9" />
            <path d="M318 142l58-80 6 4-54 76z" fill={black} opacity="0.85" />
            {[
              [290, 70, 4], [304, 60, 3], [276, 90, 3.5], [262, 104, 2.5], [344, 58, 3], [258, 80, 2], [286, 112, 2.2], [360, 52, 2.5],
            ].map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill={black} />
            ))}
          </g>
          <text x="126" y="72" fontSize="20" fontWeight="900" fill={black}>RUFF</text>
          <text x="126" y="84" fontSize="7.5" fontWeight="700" fill={black}>REMOVAL CO.</text>
          {[0.25, 0.5, 0.75, 1].map((mark) => (
            <g key={mark}>
              <line x1={114 + 262 * mark} y1="92" x2={114 + 262 * mark} y2="140" stroke={black} strokeDasharray="3 3" opacity="0.4" />
              <text x={114 + 262 * mark - 3} y="138" fontSize="9" fontWeight="700" fill={black} textAnchor="end" opacity="0.7">
                {({ 0.25: "1/4", 0.5: "1/2", 0.75: "3/4", 1: "FULL" } as Record<number, string>)[mark]}
              </text>
            </g>
          ))}
          {fill > 1 ? (
            <text x="250" y="120" fill="#f4ecd6" fontSize="16" fontWeight="800" textAnchor="middle">
              {Math.ceil(fill)} TRUCKLOADS
            </text>
          ) : null}
        </g>
      </svg>
    </div>
  );
}
