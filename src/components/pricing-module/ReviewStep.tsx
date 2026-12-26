"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { amountText, shownPct, SMALL_PRINT, type Estimate } from "@/lib/pricing-module/estimate";
import { ITEM_BY_ID, type LoadPiece } from "@/lib/pricing-module/items";
import { loadLinesOf, sendEstimate, SENDS_EMAIL, type LoadLine, type SendResult } from "@/lib/pricing-module/send";
import { SITE } from "@/lib/site";
import { ItemIcon } from "./art";
import { BUTTON_PRIMARY, DISPLAY, DIVIDER, ERROR_TEXT, EYEBROW, LINK, STEP_CARD, SUBHEAD, TILE_ON } from "./brand";
import { StepActions, StepHeading } from "./DetailsStep";
import { cityLineOf, type AddressValue, type ContactValue, type StepNumber } from "./types";

export type ReviewStepProps = {
  pieces: readonly LoadPiece[];
  estimate: Estimate;
  address: AddressValue;
  contact: ContactValue;
  onBack: () => void;
  onEdit: (step: StepNumber) => void;
  onDone: () => void;
};

function loadLineText(line: LoadLine): string {
  const units = ITEM_BY_ID[line.itemId].units;
  const words = `${line.count} ${line.count === 1 ? line.name : line.plural}`;
  return units ? `${words}, ${line.units} ${line.units === 1 ? units.label : units.plural}` : words;
}

function Total({ estimate, className }: { estimate: Estimate; className?: string }) {
  return (
    <p className={className}>
      {estimate.isFrom ? <span className="mr-2 align-middle font-sans text-base font-semibold normal-case tracking-normal text-ink/80">From</span> : null}
      <span className="align-middle">{amountText(estimate.total, estimate.totalMax)}</span>
    </p>
  );
}

function Block({ title, editWhat, onEdit, children }: { title: string; editWhat: string; onEdit: () => void; children: ReactNode }) {
  return (
    <section className={`border-t-2 py-4 first:border-t-0 first:pt-0 ${DIVIDER}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className={SUBHEAD}>{title}</h3>
        <button type="button" onClick={onEdit} className={`-mx-2 -my-3 px-3 py-3 text-sm ${LINK}`}>
          Edit<span className="sr-only"> {editWhat}</span>
        </button>
      </div>
      <div className="mt-2">{children}</div>
    </section>
  );
}

function Ready({ estimate, sent, email, onDone }: { estimate: Estimate; sent: boolean; email: string; onDone: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  return (
    <section className={`${STEP_CARD} text-center`}>
      <svg viewBox="0 0 48 48" className="mx-auto size-12 text-rust" aria-hidden="true">
        <rect width="48" height="48" fill="currentColor" />
        <path d="m14 24.5 7 7 13.5-14.5" fill="none" stroke="#f5efe4" strokeWidth={4.5} strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
      <h2 ref={heading} tabIndex={-1} className={`mt-4 text-2xl focus:outline-none sm:text-3xl ${DISPLAY}`}>
        Your estimate is ready
      </h2>
      <div className={`mx-auto mt-5 max-w-sm px-5 py-5 ${TILE_ON}`}>
        <p className={SUBHEAD}>Ballpark estimate</p>
        <Total estimate={estimate} className={`mt-1 text-5xl ${DISPLAY}`} />
        {estimate.loadName ? <p className="mt-1 text-ink/85">{estimate.loadName}</p> : null}
      </div>
      {sent ? <p className="mx-auto mt-4 max-w-md text-sm text-ink/75">We emailed it to {email}.</p> : null}
      <p className={`mx-auto max-w-md text-sm text-ink/75 ${sent ? "mt-3" : "mt-4"}`}>{SMALL_PRINT}</p>
      <p className="mx-auto mt-4 max-w-md text-ink">
        Ready to book?{" "}
        <a href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
          Book online
        </a>
        , or <a href={`tel:${SITE.phoneTel}`} className={LINK}>call</a> or{" "}
        <a href={`sms:${SITE.phoneSms}`} className={LINK}>text</a> <span className="whitespace-nowrap">{SITE.phoneDisplay}</span>.
      </p>
      <button type="button" onClick={onDone} className={`mt-6 ${BUTTON_PRIMARY}`}>
        Start a new estimate
      </button>
    </section>
  );
}

export function ReviewStep({ pieces, estimate, address, contact, onBack, onEdit, onDone }: ReviewStepProps) {
  const estimateTitleId = useId();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SendResult | null>(null);

  const lines = loadLinesOf(pieces);
  const empty = lines.length === 0;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy || empty) return;
    setBusy(true);
    setResult(null);
    let outcome: SendResult;
    try {
      outcome = await sendEstimate({ load: lines, estimate, address, contact });
    } catch {
      outcome = { ok: false, message: "Something went wrong on our side." };
    }
    setResult(outcome);
    setBusy(false);
  };

  if (result?.ok) return <Ready estimate={estimate} sent={result.sent} email={contact.email.trim()} onDone={onDone} />;

  const cityLine = cityLineOf(address);
  const streetLine = [address.line1.trim(), address.unit.trim()].filter(Boolean).join(", ");
  const priceLines = [...(estimate.loadLine ? [estimate.loadLine] : []), ...estimate.surchargeLines];

  return (
    <form onSubmit={submit} noValidate className={STEP_CARD}>
      <StepHeading title="Check your estimate">{SENDS_EMAIL ? "Have a last look, then send it to your email." : "Have a last look."}</StepHeading>

      <div className="mt-5 grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_22rem] @3xl:gap-8">
        <div>
          <Block title="Your load" editWhat="your load" onEdit={() => onEdit(1)}>
            {empty ? (
              <p className="text-ink/75">The truck is empty. Add something to get an estimate.</p>
            ) : (
              <ul className="grid gap-x-6 gap-y-2 @md:grid-cols-2">
                {lines.map((line) => (
                  <li key={line.itemId} className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-charcoal/15 bg-white p-1">
                      <ItemIcon id={line.itemId} className="max-h-full max-w-full" />
                    </span>
                    <span className="min-w-0 leading-snug text-ink">{loadLineText(line)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Block>

          <Block title="Pickup address" editWhat="pickup address" onEdit={() => onEdit(2)}>
            {streetLine || cityLine ? (
              <p className="break-words leading-snug text-ink">
                <span className="block">{streetLine}</span>
                <span className="block">{cityLine}</span>
              </p>
            ) : (
              <p className="text-ink/75">No address yet.</p>
            )}
          </Block>

          <Block title="Your details" editWhat="your details" onEdit={() => onEdit(3)}>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 leading-snug text-ink">
              <dt className="text-ink/70">Name</dt>
              <dd className="break-words">{contact.name.trim()}</dd>
              <dt className="text-ink/70">Phone</dt>
              <dd className="break-words">{contact.phone.trim()}</dd>
              <dt className="text-ink/70">Email</dt>
              <dd className="break-all">{contact.email.trim()}</dd>
              {contact.notes.trim() ? (
                <>
                  <dt className="text-ink/70">Notes</dt>
                  <dd className="whitespace-pre-line break-words">{contact.notes.trim()}</dd>
                </>
              ) : null}
            </dl>
          </Block>
        </div>

        <section aria-labelledby={estimateTitleId} className="self-start rounded-2xl bg-cream p-4 sm:p-5">
          <h3 id={estimateTitleId} className={EYEBROW}>
            Ballpark estimate
          </h3>
          {empty ? (
            <p className="mt-1 text-ink/75">Add something to the truck to see a price.</p>
          ) : (
            <>
              <Total estimate={estimate} className={`mt-1 text-5xl ${DISPLAY}`} />
              <p className="mt-1 text-sm text-ink/75">About {shownPct(estimate.fillPct)}% of the truck</p>
            </>
          )}

          {priceLines.length > 0 ? (
            <ul className={`mt-4 border-t-2 ${DIVIDER}`}>
              {priceLines.map((line) => (
                <li key={line.key} className={`flex items-baseline justify-between gap-4 border-b-2 py-2.5 ${DIVIDER}`}>
                  <span className="min-w-0 leading-snug">
                    <span className="block text-ink">{line.label}</span>
                    {line.detail ? <span className="block text-sm text-ink/70">{line.detail}</span> : null}
                  </span>
                  <span className="shrink-0 font-bold tabular-nums text-charcoal">{amountText(line.amount, line.amountMax)}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {estimate.notices.length > 0 ? (
            <ul className="mt-3 space-y-1.5 text-sm text-ink/85">
              {estimate.notices.map((notice) => (
                <li key={notice.key} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-rust" />
                  <span>{notice.text}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <p className="mt-3 text-sm text-ink/75">{SMALL_PRINT}</p>
        </section>
      </div>

      <p role="alert" className={`text-sm leading-5 ${ERROR_TEXT} ${result && !result.ok ? "mt-4 rounded-xl border-2 border-red-800 bg-white px-3 py-2 font-semibold" : ""}`}>
        {result && !result.ok ? (
          <>
            {result.message} Please try again, or call or text {SITE.phoneDisplay}.
          </>
        ) : null}
      </p>

      <StepActions
        onBack={onBack}
        nextLabel={busy ? "Getting it ready" : SENDS_EMAIL ? "Send my estimate" : "See my estimate"}
        busy={busy}
        showArrow={false}
        blockedReason={empty ? "Add something to the truck first." : undefined}
      />
    </form>
  );
}
