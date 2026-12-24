"use client";

import { useId, useMemo, useState } from "react";
import { ADDONS, LOAD_SIZES, SITE } from "@/lib/site";

function money(value: number) {
  return `$${Math.round(value)}`;
}

export function LoadCalculator() {
  const [loadIndex, setLoadIndex] = useState(1);
  const [addons, setAddons] = useState<string[]>([]);
  const [veteran, setVeteran] = useState(false);

  const load = LOAD_SIZES[loadIndex];

  const estimate = useMemo(() => {
    const extraMin = ADDONS.filter((addon) => addons.includes(addon.id)).reduce(
      (sum, addon) => sum + addon.min,
      0,
    );
    const extraMax = ADDONS.filter((addon) => addons.includes(addon.id)).reduce(
      (sum, addon) => sum + addon.max,
      0,
    );
    // Heavy material (concrete, dirt) fills the truck by weight, so each
    // volume is priced as double its size: 1/4 bed = 1/2 load, 1/2 bed = full.
    let base: { min: number; max: number } = load;
    if (addons.includes("heavy")) {
      const doubled = LOAD_SIZES.find((size) => size.fill === load.fill * 2);
      if (!doubled) return null;
      base = doubled;
    }
    const min = base.min + extraMin;
    const max = base.max + extraMax;
    if (!veteran) return { min, max };
    return { min: min * 0.9, max: max * 0.9 };
  }, [addons, load, veteran]);

  function toggleAddon(id: string) {
    setAddons((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <section id="estimate" className="border-2 border-charcoal bg-khaki p-4 shadow-[8px_8px_0_#141413] sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-rust">
            12-ft dump truck estimator
          </p>
          <h2 className="mt-1 font-display text-3xl text-charcoal sm:text-4xl">
            Fill the bed. See a ballpark.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-ink/80">
          Somewhere between sizes? We&apos;ll price it fairly on-site. You
          always get your exact price before any work begins.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="order-2 lg:order-1">
          <DumpBed fill={load.fill} label={load.name} />
          <div className="hidden lg:block">
            <LoadControls
              loadIndex={loadIndex}
              loadName={load.name}
              onChange={setLoadIndex}
            />
          </div>
          <p className="mt-3 text-sm text-ink/75">
            {load.blurb} {load.time}.
          </p>
        </div>

        <div className="order-1 border-2 border-charcoal bg-cream p-4 lg:order-2">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-rust">
            Live estimate range
          </p>
          <p className="mt-2 font-display text-5xl text-charcoal">
            {!estimate
              ? "Call us"
              : estimate.min === estimate.max
                ? money(estimate.min)
                : `${money(estimate.min)}–${money(estimate.max)}`}
          </p>
          {!estimate ? (
            <p className="mt-1 text-sm font-semibold text-rust">
              More than a half bed of concrete or dirt is over a full load by
              weight. Call for a quote.
            </p>
          ) : null}
          {veteran ? (
            <p className="mt-1 text-sm font-semibold text-rust">
              10% veteran / active-duty discount applied
            </p>
          ) : null}
          <div className="lg:hidden">
            <LoadControls
              loadIndex={loadIndex}
              loadName={load.name}
              onChange={setLoadIndex}
            />
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-bold uppercase tracking-wide text-charcoal">
              Add-ons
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
                        {addon.max === 0
                          ? ""
                          : addon.min === addon.max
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

          <div className="mt-5 flex flex-col gap-2">
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-orange px-4 py-3 text-center text-sm font-bold uppercase tracking-wide"
            >
              Book This Load Online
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

function LoadControls({
  loadIndex,
  loadName,
  onChange,
}: {
  loadIndex: number;
  loadName: string;
  onChange: (index: number) => void;
}) {
  return (
    <>
      <label className="mt-5 block text-sm font-bold uppercase tracking-wide text-charcoal">
        Load size: {loadName}
        <input
          type="range"
          min={0}
          max={LOAD_SIZES.length - 1}
          step={1}
          value={loadIndex}
          onChange={(event) => onChange(Number(event.target.value))}
          className="mt-3 w-full"
          aria-valuetext={loadName}
        />
      </label>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {LOAD_SIZES.map((size, index) => (
          <button
            key={size.id}
            type="button"
            onClick={() => onChange(index)}
            aria-pressed={loadIndex === index}
            className={`min-h-14 border-2 border-charcoal px-2 py-3 text-left text-xs font-bold uppercase tracking-wide ${
              loadIndex === index ? "bg-charcoal text-sand" : "bg-paper text-charcoal"
            }`}
          >
            <span className="block">{size.short} load</span>
            <span className="mt-1 block font-display text-lg normal-case tracking-normal">
              {size.price}
            </span>
          </button>
        ))}
      </div>
    </>
  );
}

function DumpBed({ fill, label }: { fill: number; label: string }) {
  const clipId = useId().replace(/:/g, "");
  const fillWidth = 268 * fill;
  return (
    <div className="border-2 border-charcoal bg-paper p-3">
      <svg
        viewBox="0 0 420 180"
        className="h-auto w-full"
        role="img"
        aria-label={`Dump truck bed filled to a ${label}`}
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
        />
        <path d="M104 46h268l16 72H96z" fill="none" stroke="#141413" strokeWidth="4" />
        <text x="118" y="42" fill="#141413" fontSize="12" fontWeight="700">
          12-FT DUMP BED
        </text>
        {[0.25, 0.5, 0.75, 1].map((mark) => (
          <line
            key={mark}
            x1={102 + 268 * mark}
            y1="52"
            x2={102 + 268 * mark}
            y2="112"
            stroke="#141413"
            strokeDasharray="3 3"
            opacity="0.45"
          />
        ))}
      </svg>
    </div>
  );
}
