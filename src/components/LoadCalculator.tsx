"use client";

import { useId, useMemo, useState } from "react";
import { ADDONS, ESTIMATOR_ITEMS, LOAD_SIZES, MINIMUM_PRICE, SITE } from "@/lib/site";

function money(value: number) {
  return `$${Math.round(value)}`;
}

type Counts = Record<string, number>;

// Price for a given fraction of the 12-ft bed: the $125 minimum for small
// pickups, otherwise the next load size up. Past a full load, each extra
// truck is priced the same way.
function priceForFill(fill: number) {
  if (fill <= 0) return 0;
  const fullLoads = Math.floor(fill);
  const rest = fill - fullLoads;
  const full = LOAD_SIZES[LOAD_SIZES.length - 1].min;
  let restPrice = 0;
  if (rest > 0.0001) {
    if (rest <= 0.1 && fullLoads === 0) restPrice = MINIMUM_PRICE;
    else restPrice = (LOAD_SIZES.find((size) => rest <= size.fill + 0.0001) ?? LOAD_SIZES[LOAD_SIZES.length - 1]).min;
  }
  return fullLoads * full + restPrice;
}

function loadLabel(fill: number) {
  if (fill <= 0) return "Empty";
  if (fill <= 0.1) return "Small pickup";
  if (fill > 1) return `${Math.ceil(fill)} truckloads`;
  return (LOAD_SIZES.find((size) => fill <= size.fill + 0.0001) ?? LOAD_SIZES[LOAD_SIZES.length - 1]).name;
}

export function LoadCalculator() {
  const [counts, setCounts] = useState<Counts>({});
  const [addons, setAddons] = useState<string[]>([]);
  const [veteran, setVeteran] = useState(false);

  const picked = ESTIMATOR_ITEMS.filter((item) => (counts[item.id] ?? 0) > 0);

  const estimate = useMemo(() => {
    let fill = 0;
    let fees = 0;
    for (const item of ESTIMATOR_ITEMS) {
      const count = counts[item.id] ?? 0;
      fill += count * item.space;
      fees += count * item.fee;
    }
    const extraMin = ADDONS.filter((addon) => addons.includes(addon.id)).reduce((sum, addon) => sum + addon.min, 0);
    const extraMax = ADDONS.filter((addon) => addons.includes(addon.id)).reduce((sum, addon) => sum + addon.max, 0);
    const base = priceForFill(fill);
    const factor = veteran ? 0.9 : 1;
    return {
      fill,
      fees,
      min: fill > 0 ? (base + fees + extraMin) * factor : 0,
      max: fill > 0 ? (base + fees + extraMax) * factor : 0,
    };
  }, [counts, addons, veteran]);

  function change(id: string, delta: number) {
    setCounts((current) => ({ ...current, [id]: Math.max(0, (current[id] ?? 0) + delta) }));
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
            12-ft dump truck estimator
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
          <DumpBed fill={estimate.fill} label={loadLabel(estimate.fill)} />

          <p className="mt-5 text-sm font-bold uppercase tracking-wide text-charcoal">
            What are we hauling?
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ESTIMATOR_ITEMS.map((item) => {
              const count = counts[item.id] ?? 0;
              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-between gap-2 border-2 px-2 py-2 ${
                    count > 0 ? "border-orange bg-sand" : "border-charcoal/20 bg-paper"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => change(item.id, 1)}
                    className="flex min-h-11 flex-1 items-center gap-2 text-left"
                    aria-label={`Add ${item.label}`}
                  >
                    <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                    <span>
                      <span className="block text-xs font-bold leading-tight text-charcoal">{item.label}</span>
                      {item.fee > 0 ? (
                        <span className="block text-[11px] text-ink/70">+{money(item.fee)} fee</span>
                      ) : null}
                    </span>
                  </button>
                  {count > 0 ? (
                    <span className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => change(item.id, -1)}
                        className="h-8 w-8 border-2 border-charcoal bg-paper font-bold text-charcoal"
                        aria-label={`Remove one ${item.label}`}
                      >
                        −
                      </button>
                      <span className="w-5 text-center text-sm font-bold" aria-live="polite">{count}</span>
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
          {picked.length > 0 ? (
            <button
              type="button"
              onClick={() => setCounts({})}
              className="mt-3 text-xs font-bold uppercase tracking-wide text-rust underline"
            >
              Empty the truck
            </button>
          ) : null}
          <p className="mt-3 text-xs text-ink/70">
            Concrete, dirt and other heavy material take up more room by weight,
            so they fill the truck twice as fast.
          </p>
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
          ) : estimate.fees > 0 ? (
            <p className="mt-1 text-sm text-ink/75">Includes {money(estimate.fees)} in item fees</p>
          ) : null}
          {veteran ? (
            <p className="mt-1 text-sm font-semibold text-rust">
              10% veteran / active-duty discount applied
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
                        {addon.note}
                        {addon.min === addon.max
                          ? ` · +${money(addon.min)}`
                          : ` · +${money(addon.min)}–${money(addon.max)}`}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <label className="mt-4 flex cursor-pointer items-start gap-3 border-2 border-charcoal bg-sand px-3 py-3">
            <input
              type="checkbox"
              className="mt-1"
              checked={veteran}
              onChange={(event) => setVeteran(event.target.checked)}
            />
            <span>
              <span className="block text-sm font-bold text-charcoal">
                10% Veteran / Active-Duty Military Discount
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

function DumpBed({ fill, label }: { fill: number; label: string }) {
  const clipId = useId().replace(/:/g, "");
  const shown = Math.min(fill, 1);
  const fillWidth = 268 * shown;
  return (
    <div className="border-2 border-charcoal bg-paper p-3">
      <svg
        viewBox="0 0 420 180"
        className="h-auto w-full"
        role="img"
        aria-label={`Dump truck bed: ${label}`}
      >
        <rect x="18" y="128" width="70" height="28" rx="4" fill="#141413" />
        <rect x="28" y="78" width="62" height="52" fill="#1e1d1a" />
        <rect x="36" y="86" width="28" height="22" fill="#d8c892" />
        <circle cx="42" cy="158" r="14" fill="#141413" />
        <circle cx="42" cy="158" r="6" fill="#8c431c" />
        <circle cx="318" cy="158" r="16" fill="#141413" />
        <circle cx="318" cy="158" r="7" fill="#8c431c" />
        <rect x="96" y="118" width="292" height="18" fill="#141413" />
        <path d="M104 46h268l16 72H96z" fill="#e3d7ad" stroke="#141413" strokeWidth="4" />
        <clipPath id={clipId}>
          <path d="M108 50h258l14 64H102z" />
        </clipPath>
        <rect
          x="102"
          y="50"
          width={fillWidth}
          height="64"
          fill="#8c431c"
          clipPath={`url(#${clipId})`}
          style={{ transition: "width 400ms ease-out" }}
        />
        <path d="M104 46h268l16 72H96z" fill="none" stroke="#141413" strokeWidth="4" />
        <text x="118" y="42" fill="#141413" fontSize="12" fontWeight="700">
          12-FT DUMP BED
        </text>
        {[0.25, 0.5, 0.75, 1].map((mark) => (
          <g key={mark}>
            <line
              x1={102 + 268 * mark}
              y1="52"
              x2={102 + 268 * mark}
              y2="112"
              stroke="#141413"
              strokeDasharray="3 3"
              opacity="0.45"
            />
            <text x={102 + 268 * mark - 4} y="128" fontSize="9" fill="#141413" textAnchor="end" opacity="0.6">
              {({ 0.25: "1/4", 0.5: "1/2", 0.75: "3/4", 1: "FULL" } as Record<number, string>)[mark]}
            </text>
          </g>
        ))}
        {fill > 1 ? (
          <text x="236" y="88" fill="#f4ecd6" fontSize="18" fontWeight="800" textAnchor="middle">
            {Math.ceil(fill)} TRUCKLOADS
          </text>
        ) : null}
      </svg>
    </div>
  );
}
