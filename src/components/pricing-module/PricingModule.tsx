"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { canAdd, estimate, fillOf, NO_EXTRAS, round1, type Extras } from "@/lib/pricing-module/estimate";
import { ITEM_BY_ID, type ItemId, type LoadPiece } from "@/lib/pricing-module/items";
import { DISPLAY, NOTE } from "./brand";
import { DetailsStep } from "./DetailsStep";
import { EstimatePanel, EstimateStrip } from "./EstimatePanel";
import { ItemPicker } from "./ItemPicker";
import { LocationStep } from "./LocationStep";
import { ReviewStep } from "./ReviewStep";
import { Scene, type SceneHandle } from "./Scene";
import type { ScenePhase } from "./sceneController";
import { StepIndicator } from "./StepIndicator";
import { EMPTY_ADDRESS, EMPTY_CONTACT, type AddressValue, type ContactValue, type StepNumber } from "./types";

/**
 * What the customer has entered, kept for as long as this page stays loaded.
 * A look at another page of the site and back then finds the load and the
 * typed details still there. A fresh page load starts empty.
 */
const kept: {
  load: readonly LoadPiece[];
  extras: Extras;
  address: AddressValue;
  contact: ContactValue;
  lastUid: number;
} = { load: [], extras: NO_EXTRAS, address: EMPTY_ADDRESS, contact: EMPTY_CONTACT, lastUid: 0 };

/*
 * The truck stays pinned under the site header (88px) while items are picked:
 * on phones and tablets at least 700px tall, on wider screens at least 640px
 * tall. PICKER_CLEAR is the room a focused picker button keeps above itself so
 * the keyboard never lands underneath the pinned block; it allows for the
 * page's own scroll padding of 6rem. The pinned block is white like the backdrop,
 * out to the page's 1rem side padding, so items scrolling under it stay hidden.
 */
const PINNED =
  "z-20 -mx-4 space-y-2 bg-white px-4 pb-2 lg:mx-0 lg:-mt-4 lg:space-y-0 lg:px-0 lg:pt-4 [@media(min-height:700px)]:max-lg:sticky [@media(min-height:700px)]:max-lg:top-[88px] lg:[@media(min-height:640px)]:sticky lg:[@media(min-height:640px)]:top-[88px]";
const PICKER_CLEAR =
  "[@media(min-height:700px)]:max-sm:[&_button]:scroll-mt-[calc(62.5vw+4.75rem)] [@media(min-height:700px)]:sm:max-lg:[&_button]:scroll-mt-[calc(50vw+4.75rem)] lg:[@media(min-height:640px)]:[&_button]:scroll-mt-[calc(var(--pm-scene)+1.75rem)]";

/**
 * The pricing module, made to sit on a white section: a truck you load with what you need hauled, a live
 * ballpark price, then location, contact details and a review. Nothing is
 * sent anywhere yet.
 */
export function PricingModule({ inFirstView = false }: { inFirstView?: boolean }) {
  const [step, setStep] = useState<StepNumber>(1);
  const [maxReached, setMaxReached] = useState<StepNumber>(1);
  const [pieces, setPieces] = useState<readonly LoadPiece[]>(() => kept.load);
  const [extras, setExtras] = useState<Extras>(() => kept.extras);
  const [phase, setPhase] = useState<ScenePhase>("loading");
  const [address, setAddress] = useState<AddressValue>(() => kept.address);
  const [contact, setContact] = useState<ContactValue>(() => kept.contact);
  const sceneRef = useRef<SceneHandle>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pickerRef = useRef<HTMLDivElement>(null);

  const current = useMemo(() => estimate(pieces, extras), [pieces, extras]);
  const ready = phase === "ready";
  // During the arrival the picker is live: the first tap skips to the parked truck.
  const pickingOff = phase === "loading" || phase === "dumping";

  useEffect(() => {
    // Back on the page with a load already picked: no need to sit through the arrival again.
    if (kept.load.length > 0) sceneRef.current?.skipIntro();
  }, []);

  useEffect(() => {
    kept.load = pieces;
    kept.extras = extras;
    kept.address = address;
    kept.contact = contact;
  }, [pieces, extras, address, contact]);

  const addItem = useCallback(
    (itemId: ItemId) => {
      if (pickingOff) return;
      if (!ready) sceneRef.current?.skipIntro();
      kept.lastUid += 1;
      const uid = `piece-${kept.lastUid}`;
      const units = ITEM_BY_ID[itemId].units?.default ?? 1;
      // An item that was taken out and comes back starts without its old stairs.
      if (!pieces.some((piece) => piece.itemId === itemId)) setExtras((now) => ({ ...now, stairs: { ...now.stairs, [itemId]: 0 } }));
      setPieces((load) => (canAdd(load, itemId).ok ? [...load, { uid, itemId, units }] : load));
    },
    [pickingOff, ready, pieces],
  );

  const removeOne = useCallback((itemId: ItemId) => {
    setPieces((load) => {
      const index = load.findLastIndex((piece) => piece.itemId === itemId);
      return index < 0 ? load : load.filter((_, at) => at !== index);
    });
  }, []);

  const removeAll = useCallback((itemId: ItemId) => {
    setPieces((load) => load.filter((piece) => piece.itemId !== itemId));
  }, []);

  const removePiece = useCallback((uid: string) => {
    setPieces((load) => load.filter((piece) => piece.uid !== uid));
  }, []);

  const setUnits = useCallback((uid: string, units: number) => {
    setPieces((load) => {
      const piece = load.find((entry) => entry.uid === uid);
      const range = piece ? ITEM_BY_ID[piece.itemId].units : undefined;
      if (!piece || !range) return load;
      const wanted = Math.min(range.max, Math.max(range.min, Math.round(units)));
      const next = load.map((entry) => (entry.uid === uid ? { ...entry, units: wanted } : entry));
      // A bigger tub must still fit in one load.
      return wanted > piece.units && round1(fillOf(next)) > 100 ? load : next;
    });
  }, []);

  const goTo = useCallback((next: StepNumber) => {
    setStep(next);
    setMaxReached((reached) => (next > reached ? next : reached));
    // Steps 2 to 4 give focus to their own heading as they appear. Step 1 uses the module's.
    if (next === 1) titleRef.current?.focus();
  }, []);

  // Changing an earlier answer closes the later steps in the step list again, so "Next" re-checks what was typed.
  const changeAddress = useCallback((value: AddressValue) => {
    setAddress(value);
    setMaxReached((reached) => (reached > 2 ? 2 : reached));
  }, []);
  const changeContact = useCallback((value: ContactValue) => {
    setContact(value);
    setMaxReached((reached) => (reached > 3 ? 3 : reached));
  }, []);

  const startOver = useCallback(() => sceneRef.current?.dump(), []);
  const emptyLoad = useCallback(() => {
    setPieces([]);
    setExtras(NO_EXTRAS);
  }, []);
  const focusPicker = useCallback(() => {
    pickerRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.focus();
  }, []);

  const startNew = useCallback(() => {
    setStep(1);
    setMaxReached(1);
    setAddress(EMPTY_ADDRESS);
    setContact(EMPTY_CONTACT);
    sceneRef.current?.dump();
    titleRef.current?.focus();
  }, []);

  return (
    <section aria-labelledby="pricing-module-title">
      <h2
        ref={titleRef}
        tabIndex={-1}
        id="pricing-module-title"
        className={`${DISPLAY} text-center text-4xl focus:outline-none sm:text-5xl lg:text-6xl`}
      >
        Load the truck. See your <span className="text-rust">price.</span>
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-balance text-center text-base leading-7 text-ink/70 sm:text-lg">
        We price by how much of the truck your load fills. Tap your items and watch the number.
      </p>
      {/* The step list sizes itself to its own width, so it needs a full row. */}
      <div className="mx-auto mt-5 max-w-4xl">
        <StepIndicator step={step} maxReached={maxReached} onStep={goTo} />
      </div>

      {/* On wide screens the scene's height follows the window, so the truck and the first items fit on screen together. */}
      {/* Stretch the left column to the estimate panel so the truck can stay pinned while a long load list is on screen. */}
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_23.5rem] lg:items-stretch lg:[--pm-scene:clamp(280px,50vh,540px)]">
        <div className="min-w-0 space-y-4">
          {/* The truck (and on phones the running total) stays in view while the customer picks items. */}
          <div className={step === 1 ? PINNED : "space-y-2"}>
            <Scene
              ref={sceneRef}
              inFirstView={inFirstView}
              pieces={pieces}
              onPhase={setPhase}
              onDumped={emptyLoad}
              onRemovePiece={step === 1 && ready ? removePiece : undefined}
              onSkipFocus={focusPicker}
              onStartOver={step === 1 ? startOver : undefined}
              className={`max-lg:-mx-4 lg:h-[var(--pm-scene)] ${step === 1 ? "max-sm:aspect-[8/5]" : "max-sm:aspect-[16/9]"} sm:max-lg:aspect-[2/1]`}
            />
            <div className={step === 1 ? "lg:hidden" : undefined}>
              <EstimateStrip estimate={current} />
            </div>
          </div>
          {step === 1 ? (
            <>
              <p className={NOTE}>
                {pieces.length > 0
                  ? "Tap an item in the truck to take it out."
                  : "Tap an item below and watch it drop into the truck."}
              </p>
              <div ref={pickerRef} className={PICKER_CLEAR}>
                <ItemPicker pieces={pieces} onAdd={addItem} disabled={pickingOff} />
              </div>
            </>
          ) : null}
        </div>

        {/* Above the truck, so a truck that rolls forward to dump passes behind the card. */}
        <div className="relative z-[21] min-w-0 lg:sticky lg:top-[104px]">
          {step === 1 ? (
            <EstimatePanel
              pieces={pieces}
              estimate={current}
              extras={extras}
              onExtras={setExtras}
              onAdd={addItem}
              onRemoveOne={removeOne}
              onRemoveAll={removeAll}
              onSetUnits={setUnits}
              onContinue={() => goTo(2)}
              busy={pickingOff}
            />
          ) : null}
          {step === 2 ? (
            <LocationStep value={address} onChange={changeAddress} onBack={() => goTo(1)} onNext={() => goTo(3)} />
          ) : null}
          {step === 3 ? (
            <DetailsStep value={contact} onChange={changeContact} onBack={() => goTo(2)} onNext={() => goTo(4)} />
          ) : null}
          {step === 4 ? (
            <ReviewStep
              pieces={pieces}
              estimate={current}
              address={address}
              contact={contact}
              onBack={() => goTo(3)}
              onEdit={goTo}
              onDone={startNew}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
