"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { SENDS_EMAIL } from "@/lib/pricing-module/send";
import { QUOTE_LIMITS } from "@/lib/pricing-module/limits";
import { BUTTON_PRIMARY, BUTTON_QUIET, DISPLAY, DIVIDER, ERROR_TEXT, FIELD, FIELD_NOTE, LABEL, STEP_CARD } from "./brand";
import type { ContactValue } from "./types";

/* ---- Shared by the location, details and review steps. ---- */

/** The step's title. It takes focus when the step appears, so the next Tab lands in the step. */
export function StepHeading({ title, children }: { title: string; children?: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);
  return (
    <header>
      <h2 ref={ref} tabIndex={-1} className={`${DISPLAY} text-2xl focus:outline-none sm:text-3xl`}>
        {title}
      </h2>
      {children ? <p className="mt-2 text-ink/75">{children}</p> : null}
    </header>
  );
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "M13 8H3M7 4 3 8l4 4" : "M3 8h10M9 4l4 4-4 4"} />
    </svg>
  );
}

/**
 * Back on the left, the main action on the right, in every step. The main
 * action submits the form around it. When `blockedReason` has words the button
 * stays focusable and the reason is shown beside it. Pass "" to keep room for
 * a reason that comes and goes, so the buttons do not move on a phone.
 */
export function StepActions({
  onBack,
  nextLabel = "Next",
  blockedReason,
  busy = false,
  showArrow = true,
}: {
  onBack: () => void;
  nextLabel?: string;
  blockedReason?: string;
  busy?: boolean;
  showArrow?: boolean;
}) {
  const reasonId = useId();
  return (
    <div className={`mt-6 flex flex-wrap items-center justify-between gap-x-1.5 gap-y-2 border-t-2 pt-5 @lg:gap-x-4 ${DIVIDER}`}>
      {blockedReason === undefined ? null : (
        <p id={reasonId} className="order-1 min-h-5 w-full text-sm leading-5 text-ink/75 @lg:order-2 @lg:w-auto @lg:flex-1 @lg:text-right">
          {blockedReason}
        </p>
      )}
      <button type="button" onClick={onBack} className={`order-2 @lg:order-1 ${BUTTON_QUIET}`}>
        <Arrow back />
        Back
      </button>
      <button
        type="submit"
        aria-disabled={blockedReason || busy ? true : undefined}
        aria-describedby={blockedReason ? reasonId : undefined}
        className={`order-3 ml-auto ${BUTTON_PRIMARY}`}
      >
        {nextLabel}
        {showArrow ? <Arrow /> : null}
      </button>
    </div>
  );
}

/* ---- Step 3: contact details. ---- */

export type DetailsStepProps = {
  value: ContactValue;
  onChange: (value: ContactValue) => void;
  onBack: () => void;
  onNext: () => void;
};

type FieldName = "name" | "phone" | "email";
const FIELDS: readonly FieldName[] = ["name", "phone", "email"];

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS = /^[\d\s().+\-]+$/;

/** Accepts (425) 555-0123, 425-555-0123, 425.555.0123, 4255550123, and the same with +1 or 1 in front. */
function isUsPhone(text: string): boolean {
  if (!PHONE_CHARS.test(text)) return false;
  let digits = text.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  return /^[2-9]\d{9}$/.test(digits);
}

function problemWith(field: FieldName, value: ContactValue): string | undefined {
  const text = value[field].trim();
  switch (field) {
    case "name":
      return text ? undefined : "Enter your name.";
    case "phone":
      if (!text) return "Enter your phone number.";
      return isUsPhone(text) ? undefined : "Enter a 10 digit phone number, like (425) 555-0123.";
    case "email":
      if (!text) return "Enter your email.";
      return EMAIL_SHAPE.test(text) ? undefined : "Enter an email address, like name@example.com.";
  }
}

type Problems = Partial<Record<FieldName, string>>;

export function DetailsStep({ value, onChange, onBack, onNext }: DetailsStepProps) {
  const id = useId();
  const [tried, setTried] = useState(false);
  const [problems, setProblems] = useState<Problems>({});

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found: Problems = {};
    for (const field of FIELDS) found[field] = problemWith(field, value);
    setTried(true);
    setProblems(found);
    const firstBad = FIELDS.find((field) => found[field]);
    if (firstBad) document.getElementById(`${id}-${firstBad}`)?.focus();
    else onNext();
  };

  const control = (field: FieldName) => ({
    id: `${id}-${field}`,
    value: value[field],
    maxLength: QUOTE_LIMITS[field],
    required: true,
    "aria-invalid": problems[field] ? (true as const) : undefined,
    "aria-describedby": `${id}-${field}-note`,
    className: FIELD,
    onChange: (event: { target: { value: string } }) => {
      const next = { ...value, [field]: event.target.value };
      onChange(next);
      // An error goes away as soon as the field is right. New errors wait for blur.
      if (problems[field] && !problemWith(field, next)) setProblems({ ...problems, [field]: undefined });
    },
    onBlur: () => {
      if (tried) setProblems({ ...problems, [field]: problemWith(field, value) });
    },
  });

  const note = (field: FieldName, hint?: string) => (
    <p id={`${id}-${field}-note`} className={`${FIELD_NOTE} ${problems[field] ? ERROR_TEXT : "text-ink/70"}`}>
      {problems[field] ?? hint}
    </p>
  );

  return (
    <form onSubmit={submit} noValidate className={STEP_CARD}>
      <StepHeading title="How can we reach you?">
        {SENDS_EMAIL ? "We only use these to send your estimate and set up your pickup." : "We only use these for your estimate."}
      </StepHeading>

      <div className="mt-5 grid gap-x-4 gap-y-2 @lg:grid-cols-2">
        <div className="@lg:col-span-2">
          <label htmlFor={`${id}-name`} className={LABEL}>Name</label>
          <input {...control("name")} type="text" autoComplete="name" />
          {note("name")}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={LABEL}>Phone</label>
          <input {...control("phone")} type="tel" inputMode="tel" autoComplete="tel" />
          {note("phone")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={LABEL}>Email</label>
          <input {...control("email")} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} />
          {note("email", SENDS_EMAIL ? "Your estimate goes here." : undefined)}
        </div>
        <div className="@lg:col-span-2">
          <label htmlFor={`${id}-notes`} className={LABEL}>
            Anything we should know? <span className="font-normal text-ink/70">(optional)</span>
          </label>
          <textarea
            id={`${id}-notes`}
            value={value.notes}
            maxLength={QUOTE_LIMITS.details}
            rows={3}
            placeholder="Stairs, gate codes, heavy items"
            className={`${FIELD} placeholder:text-ink/70!`}
            onChange={(event) => onChange({ ...value, notes: event.target.value })}
          />
        </div>
      </div>

      <StepActions onBack={onBack} />
    </form>
  );
}
