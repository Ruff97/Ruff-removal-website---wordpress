"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import {
  isPlacesConfigured,
  isPlacesKeySet,
  loadPlaces,
  newPlacesSession,
  resolvePlace,
  suggestAddresses,
  type AddressSuggestion,
  type PlacesSession,
} from "@/lib/pricing-module/places";
import { QUOTE_LIMITS } from "@/lib/pricing-module/limits";
import { CITIES, SITE } from "@/lib/site";
import { DIVIDER, ERROR_TEXT, FIELD, FIELD_NOTE, FINE_PRINT, FOCUS_RING, LABEL, LINK, STEP_CARD, TILE_ON } from "./brand";
import { StepActions, StepHeading } from "./DetailsStep";
import { cityLineOf, EMPTY_ADDRESS, type AddressValue } from "./types";

export type LocationStepProps = {
  value: AddressValue;
  onChange: (value: AddressValue) => void;
  onBack: () => void;
  onNext: () => void;
};

const DEBOUNCE_MS = 250;
/** Shorter text than this is not worth a request. */
const MIN_QUERY = 3;
const ZIP_SHAPE = /^\d{5}(-\d{4})?$/;
/** Room kept above the search box when the page scrolls to show the list: sticky header and label. */
const TOP_ROOM_PX = 127;

/** LINK is rust, which is too light on sand. */
const LINK_ON_SAND = `font-semibold text-charcoal underline underline-offset-2 hover:decoration-2 ${FOCUS_RING}`;

const neverChanges = () => () => {};

/**
 * The city's name as we list it, when we serve it. Other states have cities
 * with the same names, and the state field starts out as WA, so the state has
 * to be WA and a full ZIP has to be a western Washington one (98...).
 */
function servedCityName(address: AddressValue): string | undefined {
  const wanted = address.city.trim().toLowerCase();
  const zip = address.zip.trim();
  if (!wanted || address.state.trim().toUpperCase() !== "WA") return undefined;
  if (ZIP_SHAPE.test(zip) && !zip.startsWith("98")) return undefined;
  return CITIES.find((entry) => entry.name.toLowerCase() === wanted)?.name;
}

function listInWords(parts: readonly string[]): string {
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

function Pin({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinejoin="round" aria-hidden="true">
      <path d="M10 18s5.5-5.1 5.5-9.4a5.5 5.5 0 1 0-11 0C4.5 12.9 10 18 10 18Z" />
      <circle cx="10" cy="8.5" r="2" />
    </svg>
  );
}

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <rect width="20" height="20" fill="currentColor" />
      <path d="m5.8 10.3 2.8 2.8 5.6-6" fill="none" stroke="#f5efe4" strokeWidth={2.2} strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

/** The suggestion's street line, with the typed parts in bold. */
function withMatches(text: string, matches: AddressSuggestion["mainMatches"]): ReactNode[] {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const [start, end] of matches) {
    if (start < at || end > text.length || end <= start) continue;
    if (start > at) parts.push(text.slice(at, start));
    parts.push(<strong key={start} className="font-bold">{text.slice(start, end)}</strong>);
    at = end;
  }
  if (at < text.length) parts.push(text.slice(at));
  return parts;
}

function GoogleCredit({ className }: { className?: string }) {
  return (
    <span className={className}>
      Powered by <span translate="no">Google</span>
    </span>
  );
}

export function LocationStep({ value, onChange, onBack, onNext }: LocationStepProps) {
  const id = useId();
  const listId = `${id}-list`;
  const optionId = (index: number) => `${id}-option-${index}`;

  // The key is fixed at build time, so the server and the first browser render agree.
  const configured = useSyncExternalStore(neverChanges, isPlacesConfigured, isPlacesKeySet);
  const [lookupFailed, setLookupFailed] = useState(false);
  // Searching never leaves a city or ZIP without a pick, so a saved address like that
  // was typed by hand. Coming back to this step shows those fields again.
  const [byHand, setByHand] = useState(() => !value.placeId && Boolean(value.city.trim() || value.zip.trim()));
  /** True while the one search box is in use. False shows the plain fields. */
  const searching = configured && !lookupFailed && !byHand;
  const picked = searching && Boolean(value.placeId);

  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [stage, setStage] = useState<"idle" | "waiting" | "listed" | "resolving">("idle");
  const [showProblems, setShowProblems] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const pickedRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  /** Goes up with every request and pick, so late answers can be told apart and dropped. */
  const requestNo = useRef(0);
  const session = useRef<PlacesSession | null>(null);
  const focusAfter = useRef<"picked" | "input" | null>(null);

  useEffect(() => {
    if (!configured) return;
    let mounted = true;
    loadPlaces().catch(() => {
      if (mounted) setLookupFailed(true);
    });
    return () => {
      mounted = false;
    };
  }, [configured]);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      requestNo.current += 1;
    },
    [],
  );

  useEffect(() => {
    const target = focusAfter.current;
    focusAfter.current = null;
    if (target === "picked") pickedRef.current?.focus();
    if (target === "input") {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [picked]);

  const closeList = () => {
    setListOpen(false);
    setActive(-1);
  };

  const stopLookup = () => {
    window.clearTimeout(timer.current);
    requestNo.current += 1;
    setSuggestions([]);
    setStage("idle");
    closeList();
  };

  const giveUpOnLookup = () => {
    stopLookup();
    setLookupFailed(true);
  };

  const queueLookup = (text: string) => {
    window.clearTimeout(timer.current);
    const mine = (requestNo.current += 1);
    const query = text.trim();
    if (query.length < MIN_QUERY) {
      setSuggestions([]);
      setStage("idle");
      closeList();
      return;
    }
    setStage("waiting");
    timer.current = window.setTimeout(async () => {
      try {
        session.current ??= newPlacesSession();
        const found = await suggestAddresses(query, session.current);
        if (mine !== requestNo.current) return;
        setSuggestions(found);
        setActive(-1);
        setListOpen(found.length > 0);
        setStage("listed");
      } catch {
        if (mine === requestNo.current) giveUpOnLookup();
      }
    }, DEBOUNCE_MS);
  };

  const pick = async (suggestion: AddressSuggestion) => {
    window.clearTimeout(timer.current);
    const mine = (requestNo.current += 1);
    closeList();
    setStage("resolving");
    const typed = { ...value, line1: suggestion.main, placeId: undefined, formatted: undefined };
    onChange(typed);
    try {
      const address = await resolvePlace(suggestion);
      if (mine !== requestNo.current) return;
      session.current = null;
      setSuggestions([]);
      setStage("idle");
      setShowProblems(false);
      focusAfter.current = "picked";
      onChange({ ...typed, ...address, unit: address.unit || typed.unit });
    } catch {
      if (mine === requestNo.current) giveUpOnLookup();
    }
  };

  const edit = (patch: Partial<AddressValue>) => onChange({ ...value, ...patch, placeId: undefined, formatted: undefined });

  const onStreetChange = (text: string) => {
    if (!searching) {
      edit({ line1: text });
      return;
    }
    // City and ZIP only come from a pick, so typing again clears them.
    edit({ line1: text, city: "", state: EMPTY_ADDRESS.state, zip: "" });
    setShowProblems(false);
    queueLookup(text);
  };

  const onStreetKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!searching) return;
    const count = suggestions.length;
    const open = listOpen && count > 0;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (count === 0) return;
      event.preventDefault();
      const down = event.key === "ArrowDown";
      if (!open) {
        setListOpen(true);
        setActive(down ? 0 : count - 1);
      } else if (down) {
        setActive(active >= count - 1 ? 0 : active + 1);
      } else {
        setActive(active <= 0 ? count - 1 : active - 1);
      }
    } else if (event.key === "Enter") {
      if (open) {
        // With nothing highlighted, Enter points at the first address. A second Enter picks it.
        event.preventDefault();
        if (active >= 0) void pick(suggestions[active]);
        else setActive(0);
      }
    } else if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        closeList();
      }
    }
  };

  const changeAddress = () => {
    focusAfter.current = "input";
    setSuggestions([]);
    setStage("idle");
    onChange({ ...value, city: "", state: EMPTY_ADDRESS.state, zip: "", placeId: undefined, formatted: undefined });
  };

  const typeByHand = () => {
    stopLookup();
    setShowProblems(false);
    setByHand(true);
    inputRef.current?.focus();
  };

  const searchInstead = () => {
    setShowProblems(false);
    setByHand(false);
    inputRef.current?.focus();
    inputRef.current?.select();
  };

  /* ---- What is missing, in words. ---- */

  const street = value.line1.trim();
  const city = value.city.trim();
  const zipOk = ZIP_SHAPE.test(value.zip.trim());
  const stateOk = /^[A-Za-z]{2}$/.test(value.state.trim());
  const missing = [street ? "" : "street address", city ? "" : "city", stateOk ? "" : "state", zipOk ? "" : "5 digit ZIP"].filter(Boolean);
  const ready = searching ? picked : missing.length === 0;

  let blockedReason: string | undefined;
  if (!ready) {
    if (!searching) blockedReason = `Add your ${listInWords(missing)}.`;
    else if (stage === "resolving") blockedReason = "Getting your address.";
    else if (street) blockedReason = "Pick your address from the list.";
    else blockedReason = "Type your address, then pick it from the list.";
  }

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (ready) {
      onNext();
      return;
    }
    if (stage === "resolving") return;
    setShowProblems(true);
    const firstBad = searching || !street ? "line1" : !city ? "city" : !stateOk ? "state" : "zip";
    document.getElementById(`${id}-${firstBad}`)?.focus();
  };

  const listShown = searching && !picked && listOpen && suggestions.length > 0;
  const listLength = suggestions.length;

  // On a phone the list can open under the keyboard or the page's bottom bar. Scroll just enough to show it.
  useEffect(() => {
    const popup = popupRef.current;
    const input = inputRef.current;
    if (!listShown || !popup || !input) return;
    const viewHeight = window.visualViewport?.height ?? window.innerHeight;
    const bottomBar = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
    const hidden = popup.getBoundingClientRect().bottom + 12 - (viewHeight - bottomBar);
    const room = input.getBoundingClientRect().top - TOP_ROOM_PX;
    const by = Math.min(hidden, room);
    if (by > 0) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({ top: by, behavior: calm ? "auto" : "smooth" });
    }
  }, [listShown, listLength]);
  const noMatch = searching && !picked && stage === "listed" && suggestions.length === 0;

  const streetProblem = showProblems
    ? searching
      ? picked
        ? undefined
        : street
          ? "Pick your address from the list."
          : "Enter your street address."
      : street
        ? undefined
        : "Enter your street address."
    : undefined;
  const cityProblem = showProblems && !searching && !city ? "Enter your city." : undefined;
  const stateProblem = showProblems && !searching && !stateOk ? "Enter 2 letters." : undefined;
  const zipProblem = showProblems && !searching && !zipOk ? "Enter 5 digits." : undefined;

  const served = servedCityName(value);
  const cityKnown = city !== "" && (picked || served !== undefined || (!searching && ready));
  const cityLine = cityLineOf(value);

  let announcement = "";
  if (picked) announcement = `Address selected: ${[value.line1, cityLine].filter(Boolean).join(", ")}.`;
  else if (stage === "resolving") announcement = "Getting your address.";
  else if (listShown) announcement = `${suggestions.length} ${suggestions.length === 1 ? "address" : "addresses"} found. Use the up and down arrow keys to choose.`;
  else if (noMatch) announcement = "No matching address found.";

  const unitField = (
    <div>
      <label htmlFor={`${id}-unit`} className={LABEL}>
        Apt, suite or unit <span className="font-normal text-ink/70">(optional)</span>
      </label>
      <input
        id={`${id}-unit`}
        type="text"
        value={value.unit}
        maxLength={20}
        autoComplete="address-line2"
        className={FIELD}
        onChange={(event) => onChange({ ...value, unit: event.target.value })}
      />
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className={STEP_CARD}>
      <StepHeading title="Where is the pickup?">
        {searching ? "Start typing and pick your address from the list." : "Tell us where to bring the truck."}
      </StepHeading>

      <div className="mt-5">
        {picked ? (
          <>
            <p id={`${id}-picked-label`} className={LABEL}>Street address</p>
            <div
              ref={pickedRef}
              tabIndex={-1}
              role="group"
              aria-labelledby={`${id}-picked-label`}
              className={`mt-1 flex items-start gap-2.5 p-3 focus:outline-2 focus:outline-offset-2 focus:outline-rust ${TILE_ON}`}
            >
              <Check className="mt-0.5 size-5 shrink-0 text-rust" />
              <p className="min-w-0 flex-1 break-words leading-snug">
                <span className="block font-bold text-charcoal">{value.line1}</span>
                <span className="block text-ink/85">{cityLine}</span>
              </p>
              <button type="button" onClick={changeAddress} className={`-mx-3 -my-3 shrink-0 px-3 py-3 text-sm ${LINK_ON_SAND}`}>
                Change<span className="sr-only"> address</span>
              </button>
            </div>
            <p className={`${FIELD_NOTE} text-right text-xs text-ink/70`}>
              <GoogleCredit />
            </p>
            <div className="mt-1">{unitField}</div>
          </>
        ) : (
          <>
            <label htmlFor={`${id}-line1`} className={LABEL}>Street address</label>
            <div className="relative">
              <input
                ref={inputRef}
                id={`${id}-line1`}
                type="text"
                value={value.line1}
                maxLength={QUOTE_LIMITS.location}
                required
                readOnly={stage === "resolving"}
                autoComplete={searching ? "off" : "address-line1"}
                autoCorrect="off"
                spellCheck={false}
                placeholder={searching ? "House number and street" : undefined}
                role={searching ? "combobox" : undefined}
                aria-autocomplete={searching ? "list" : undefined}
                aria-expanded={searching ? listShown : undefined}
                aria-controls={listShown ? listId : undefined}
                aria-activedescendant={listShown && active >= 0 ? optionId(active) : undefined}
                aria-invalid={streetProblem ? true : undefined}
                aria-describedby={`${id}-line1-note`}
                className={`${FIELD} placeholder:text-ink/70!`}
                onChange={(event) => onStreetChange(event.target.value)}
                onKeyDown={onStreetKeyDown}
                onFocus={() => {
                  if (searching && suggestions.length > 0) setListOpen(true);
                }}
                onBlur={closeList}
              />
              {listShown ? (
                <div ref={popupRef} className="absolute inset-x-0 top-full z-30 mt-1 overflow-hidden rounded-xl border border-charcoal/20 bg-white shadow-xl">
                  <ul id={listId} role="listbox" aria-label="Address suggestions">
                    {suggestions.map((suggestion, index) => (
                      <li
                        key={suggestion.placeId}
                        id={optionId(index)}
                        role="option"
                        aria-selected={index === active}
                        className={`flex cursor-pointer items-start gap-2.5 border-t-2 px-3 py-2.5 text-ink first:border-t-0 aria-selected:bg-sand ${DIVIDER}`}
                        onMouseDown={(event) => event.preventDefault()}
                        onMouseMove={() => {
                          if (active !== index) setActive(index);
                        }}
                        onClick={() => void pick(suggestion)}
                      >
                        <Pin className={`mt-0.5 size-5 shrink-0 ${index === active ? "text-rust" : "text-ink/60"}`} />
                        <span className="min-w-0 break-words leading-snug">
                          <span className="block">{withMatches(suggestion.main, suggestion.mainMatches)}</span>
                          {suggestion.secondary ? <span className="block text-sm text-ink/80">{suggestion.secondary}</span> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className={`border-t-2 px-3 py-1.5 text-right ${DIVIDER} ${FINE_PRINT}`}>
                    <GoogleCredit />
                  </p>
                </div>
              ) : null}
            </div>
            <div className={`${FIELD_NOTE} flex items-start justify-between gap-3`}>
              <p id={`${id}-line1-note`} className={streetProblem ? ERROR_TEXT : "text-ink/70"}>
                {streetProblem ?? (noMatch ? "We can't find that address." : stage === "resolving" ? "Getting your address." : "")}
              </p>
              {searching ? <GoogleCredit className="shrink-0 pt-0.5 text-xs text-ink/70" /> : null}
            </div>
            {/* Always there while searching: the list can be full of near misses. */}
            {searching ? (
              <p className="text-sm">
                <button type="button" onClick={typeByHand} className={`-my-3 py-3 ${LINK}`}>
                  Type it in by hand
                </button>
              </p>
            ) : null}

            {!searching ? (
              <div className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 @lg:grid-cols-[minmax(0,1fr)_5.5rem_8rem]">
                <div className="col-span-2 mb-3 @lg:col-span-3">{unitField}</div>
                <div className="col-span-2 @lg:col-span-1">
                  <label htmlFor={`${id}-city`} className={LABEL}>City</label>
                  <input
                    id={`${id}-city`}
                    type="text"
                    value={value.city}
                    maxLength={80}
                    required
                    autoComplete="address-level2"
                    aria-invalid={cityProblem ? true : undefined}
                    aria-describedby={`${id}-city-note`}
                    className={FIELD}
                    onChange={(event) => edit({ city: event.target.value })}
                  />
                  <p id={`${id}-city-note`} className={`${FIELD_NOTE} ${ERROR_TEXT}`}>{cityProblem}</p>
                </div>
                <div>
                  <label htmlFor={`${id}-state`} className={LABEL}>State</label>
                  <input
                    id={`${id}-state`}
                    type="text"
                    value={value.state}
                    maxLength={2}
                    required
                    autoComplete="address-level1"
                    autoCapitalize="characters"
                    aria-invalid={stateProblem ? true : undefined}
                    aria-describedby={`${id}-state-note`}
                    className={FIELD}
                    onChange={(event) => edit({ state: event.target.value.toUpperCase() })}
                  />
                  <p id={`${id}-state-note`} className={`${FIELD_NOTE} ${ERROR_TEXT}`}>{stateProblem}</p>
                </div>
                <div>
                  <label htmlFor={`${id}-zip`} className={LABEL}>ZIP</label>
                  <input
                    id={`${id}-zip`}
                    type="text"
                    inputMode="numeric"
                    value={value.zip}
                    maxLength={10}
                    required
                    autoComplete="postal-code"
                    aria-invalid={zipProblem ? true : undefined}
                    aria-describedby={`${id}-zip-note`}
                    className={FIELD}
                    onChange={(event) => edit({ zip: event.target.value })}
                  />
                  <p id={`${id}-zip-note`} className={`${FIELD_NOTE} ${ERROR_TEXT}`}>{zipProblem}</p>
                </div>
                {byHand && configured && !lookupFailed ? (
                  <p className="col-span-2 text-sm @lg:col-span-3">
                    <button type="button" onClick={searchInstead} className={`-my-3 py-3 ${LINK}`}>
                      Search for the address instead
                    </button>
                  </p>
                ) : null}
              </div>
            ) : null}
          </>
        )}
      </div>

      {/* The plain fields keep room for this line, since it appears while typing. */}
      <div className={`text-ink ${searching ? (cityKnown ? "mt-3" : "hidden") : "mt-1 min-h-12 @lg:min-h-8"}`}>
        {cityKnown ? (
          served ? (
            <p className={`flex min-h-8 w-fit items-center gap-2 py-0.5 pl-2 pr-3 font-semibold leading-5 text-charcoal ${TILE_ON}`}>
              <Pin className="size-5 shrink-0" />
              Good news, we serve {served}.
            </p>
          ) : (
            <p>
              We may not cover your area. <a href={`tel:${SITE.phoneTel}`} className={LINK}>Call</a> or{" "}
              <a href={`sms:${SITE.phoneSms}`} className={LINK}>text</a> us to check.
            </p>
          )
        ) : null}
      </div>

      <p role="status" className="sr-only">{announcement}</p>

      <StepActions onBack={onBack} blockedReason={blockedReason ?? ""} />
    </form>
  );
}
