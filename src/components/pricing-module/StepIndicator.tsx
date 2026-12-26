"use client";

import { FOCUS_RING } from "@/components/pricing-module/brand";
import { STEP_LABELS, type StepNumber } from "@/components/pricing-module/types";

export type StepIndicatorProps = {
  step: StepNumber;
  maxReached: StepNumber;
  onStep: (step: StepNumber) => void;
};

const STEPS = (Object.keys(STEP_LABELS) as unknown as string[]).map((key) => Number(key) as StepNumber);

export function StepIndicator({ step, maxReached, onStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Progress" className="@container">
      <ol className="flex items-center @2xs:gap-1 @md:gap-1.5 @2xl:gap-2">
        {STEPS.map((number, index) => {
          const current = number === step;
          const reached = number <= maxReached;
          const done = number < step;
          // Tight on a phone, where only the current step shows its label. The button's ::before widens the tap area to 44px.
          const pad = current ? "pl-0.5 pr-1.5 @md:pl-1.5 @md:pr-3" : "px-0.5 @md:px-1.5 @2xl:pr-3";
          const body = (
            <>
              <span
                aria-hidden="true"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold tabular-nums ${
                  current
                    ? "border-orange-hot bg-orange-hot text-white"
                    : done
                      ? "border-charcoal bg-charcoal text-sand"
                      : reached
                        ? "border-charcoal/40 bg-white text-charcoal"
                        : "border-charcoal/20 bg-white text-ink/75"
                }`}
              >
                {done ? (
                  <svg viewBox="0 0 16 16" className="h-4 w-4" focusable="false">
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" strokeLinejoin="miter" />
                  </svg>
                ) : (
                  number
                )}
              </span>
              <span className="sr-only">
                Step {number} of {STEPS.length}:
              </span>
              <span
                className={`whitespace-nowrap text-xs @2xs:text-sm ${current ? "font-bold text-charcoal" : `sr-only @2xl:not-sr-only ${reached ? "font-semibold text-charcoal" : "font-medium text-ink/75"}`}`}
              >
                {STEP_LABELS[number]}
              </span>
              {done ? <span className="sr-only">, done</span> : null}
            </>
          );
          return (
            <li key={number} className={`flex items-center @2xs:gap-1 @md:gap-1.5 @2xl:gap-2 ${index < STEPS.length - 1 ? "flex-auto" : ""}`}>
              {reached ? (
                <button
                  type="button"
                  aria-current={current ? "step" : undefined}
                  onClick={() => onStep(number)}
                  className={`relative flex min-h-11 shrink-0 items-center gap-1.5 before:absolute before:-inset-x-1 before:inset-y-0 @2xs:gap-2 ${pad} transition-[background-color] hover:bg-sand ${FOCUS_RING} motion-reduce:transition-none`}
                >
                  {body}
                </button>
              ) : (
                <span aria-current={current ? "step" : undefined} className={`flex min-h-11 shrink-0 items-center gap-1.5 @2xs:gap-2 ${pad}`}>
                  {body}
                </span>
              )}
              {index < STEPS.length - 1 ? (
                <span aria-hidden="true" className={`h-0.5 min-w-0 flex-1 ${number < maxReached ? "bg-charcoal" : "bg-charcoal/25"}`} />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
