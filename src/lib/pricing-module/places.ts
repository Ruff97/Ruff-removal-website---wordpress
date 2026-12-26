/**
 * Address lookup with Google Places API (New), through the Maps JavaScript API.
 *
 * Everything that touches `google.maps` lives in this file. It uses
 * AutocompleteSuggestion and Place, not the legacy Autocomplete widget or
 * AutocompleteService. No React in here.
 *
 * Setup: set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to a browser key that has
 * "Maps JavaScript API" and "Places API (New)" enabled, and restrict the key
 * to the site's domains. Without a key the location step shows plain fields.
 */

import type { AddressValue } from "@/components/pricing-module/types";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

/** Suggestions lean toward this point. Bothell, WA. */
const BIAS_CENTER = { lat: 47.76, lng: -122.205 } as const;
const BIAS_RADIUS_M = 50_000;
/** Address-level results only: no cities, businesses or bare street names. */
const ADDRESS_TYPES = ["street_address", "premise", "subpremise"];
const LOAD_TIMEOUT_MS = 10_000;

/* ---- The parts of google.maps this file touches, typed by hand. ---- */

type GSessionToken = object;
type GStringRange = { startOffset: number; endOffset: number };
type GFormattableText = { text: string; matches?: GStringRange[] | null };
type GAddressComponent = { longText?: string | null; shortText?: string | null; types: string[] };
type GPlace = {
  id?: string;
  formattedAddress?: string | null;
  addressComponents?: GAddressComponent[] | null;
  fetchFields(request: { fields: string[] }): Promise<{ place: GPlace }>;
};
type GPlacePrediction = {
  placeId: string;
  text: GFormattableText;
  mainText?: GFormattableText | null;
  secondaryText?: GFormattableText | null;
  /** The Place keeps the session token, so fetchFields closes the session. */
  toPlace(): GPlace;
};
type GAutocompleteRequest = {
  input: string;
  sessionToken?: GSessionToken;
  includedRegionCodes?: string[];
  includedPrimaryTypes?: string[];
  locationBias?: { center: { lat: number; lng: number }; radius: number };
  language?: string;
  region?: string;
};
type GPlacesLibrary = {
  AutocompleteSuggestion: {
    fetchAutocompleteSuggestions(
      request: GAutocompleteRequest,
    ): Promise<{ suggestions: { placePrediction?: GPlacePrediction | null }[] }>;
  };
  AutocompleteSessionToken: new () => GSessionToken;
};
type GMaps = { importLibrary?: (name: string, ...rest: unknown[]) => Promise<unknown>; __ib__?: () => void };
type MapsWindow = { google?: { maps?: GMaps }; gm_authFailure?: () => void };

/* ---- What the rest of the site sees. ---- */

/** One typing session. Google bills a session's lookups and its final pick together. */
export type PlacesSession = { token: unknown };

export type AddressSuggestion = {
  placeId: string;
  /** The whole suggestion on one line. */
  text: string;
  /** Usually the street address. */
  main: string;
  /** Usually city, state and country. */
  secondary: string;
  /** Parts of `main` that match what was typed, as [start, end) offsets. */
  mainMatches: readonly (readonly [number, number])[];
  /** Google's own object. Only resolvePlace reads it. */
  prediction: unknown;
};

export type ResolvedAddress = Required<Pick<AddressValue, "line1" | "unit" | "city" | "state" | "zip" | "placeId" | "formatted">>;

export class PlacesError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "PlacesError";
  }
}

const mapsWindow = (): MapsWindow | null => (typeof window === "undefined" ? null : (window as unknown as MapsWindow));

/** True when a key was set at build time. The same on the server and in the browser. */
export function isPlacesKeySet(): boolean {
  return API_KEY !== "";
}

/**
 * True when address lookup can be tried: a key is set, or the Maps JavaScript
 * API bootstrap is already on the page (another script loaded it, or a test did).
 */
export function isPlacesConfigured(): boolean {
  return isPlacesKeySet() || typeof mapsWindow()?.google?.maps?.importLibrary === "function";
}

let authFailed = false;
let authHookSet = false;
let scriptLoad: Promise<void> | null = null;
let library: Promise<GPlacesLibrary> | null = null;

/**
 * Google's dynamic library import bootstrap, written out in full. It defines
 * google.maps.importLibrary. The first call adds one script tag; once that
 * loads, Google swaps in the real importLibrary and the call is passed on.
 * https://developers.google.com/maps/documentation/javascript/load-maps-js-api
 */
function installBootstrap(win: MapsWindow, key: string): void {
  const google = (win.google ??= {});
  const maps = (google.maps ??= {});
  if (maps.importLibrary) return;

  const wanted = new Set<string>();
  const loadScript = () =>
    (scriptLoad ??= new Promise<void>((resolve, reject) => {
      const fail = (reason: string) => {
        scriptLoad = null;
        reject(new PlacesError(reason));
      };
      const params = new URLSearchParams({
        libraries: [...wanted].join(","),
        key,
        v: "weekly",
        callback: "google.maps.__ib__",
      });
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
      script.async = true;
      script.nonce = document.querySelector<HTMLScriptElement>("script[nonce]")?.nonce ?? "";
      script.onerror = () => fail("The Google Maps JavaScript API could not load.");
      const timer = window.setTimeout(() => fail("The Google Maps JavaScript API took too long to load."), LOAD_TIMEOUT_MS);
      maps.__ib__ = () => {
        window.clearTimeout(timer);
        resolve();
      };
      document.head.append(script);
    }));

  const bootstrap: NonNullable<GMaps["importLibrary"]> = (name, ...rest) => {
    wanted.add(name);
    return loadScript().then(() => {
      const real = maps.importLibrary;
      if (!real || real === bootstrap) throw new PlacesError("The Google Maps JavaScript API did not start.");
      return real(name, ...rest);
    });
  };
  maps.importLibrary = bootstrap;
}

/**
 * Loads the places library once. Rejects when there is no key, the script
 * cannot load, or Google refuses the key. A later call tries again.
 */
export function loadPlaces(): Promise<void> {
  return placesLibrary().then(() => undefined);
}

function placesLibrary(): Promise<GPlacesLibrary> {
  if (library) return library;
  const win = mapsWindow();
  if (!win) return Promise.reject(new PlacesError("Address lookup only runs in the browser."));
  if (!isPlacesConfigured()) return Promise.reject(new PlacesError("No Google Maps API key is set."));

  // Google calls this global when it refuses the key.
  if (!authHookSet) {
    authHookSet = true;
    const earlier = win.gm_authFailure;
    win.gm_authFailure = () => {
      authFailed = true;
      earlier?.();
    };
  }

  if (API_KEY) installBootstrap(win, API_KEY);
  const importLibrary = win.google?.maps?.importLibrary;
  if (!importLibrary) return Promise.reject(new PlacesError("The Google Maps JavaScript API is not on the page."));

  const attempt = importLibrary("places").then((loaded) => {
    const places = loaded as Partial<GPlacesLibrary> | null;
    if (!places?.AutocompleteSuggestion?.fetchAutocompleteSuggestions || !places.AutocompleteSessionToken) {
      throw new PlacesError("This version of the places library has no AutocompleteSuggestion.");
    }
    return places as GPlacesLibrary;
  });
  library = attempt;
  attempt.catch(() => {
    if (library === attempt) library = null;
  });
  return attempt;
}

/** Start one per typing session, and a new one after each pick. */
export function newPlacesSession(): PlacesSession {
  return { token: null };
}

/** Up to five address suggestions for what the customer has typed so far. */
export async function suggestAddresses(input: string, session: PlacesSession): Promise<AddressSuggestion[]> {
  const places = await placesLibrary();
  if (authFailed) throw new PlacesError("Google refused the Maps API key.");
  const sessionToken = (session.token ??= new places.AutocompleteSessionToken()) as GSessionToken;

  let found: { placePrediction?: GPlacePrediction | null }[];
  try {
    const response = await places.AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input,
      sessionToken,
      includedRegionCodes: ["us"],
      includedPrimaryTypes: ADDRESS_TYPES,
      locationBias: { center: { ...BIAS_CENTER }, radius: BIAS_RADIUS_M },
      language: "en-US",
      region: "us",
    });
    found = response.suggestions ?? [];
  } catch (cause) {
    throw new PlacesError("Google could not suggest addresses.", { cause });
  }

  const suggestions: AddressSuggestion[] = [];
  for (const { placePrediction } of found) {
    if (!placePrediction) continue;
    const main = placePrediction.mainText ?? placePrediction.text;
    suggestions.push({
      placeId: placePrediction.placeId,
      text: placePrediction.text.text,
      main: main.text,
      secondary: placePrediction.secondaryText?.text ?? "",
      mainMatches: (main.matches ?? []).map((range) => [range.startOffset, range.endOffset] as const),
      prediction: placePrediction,
    });
  }
  return suggestions;
}

/** Fetches the picked suggestion's address parts. This ends the typing session. */
export async function resolvePlace(suggestion: AddressSuggestion): Promise<ResolvedAddress> {
  let place: GPlace;
  try {
    place = (suggestion.prediction as GPlacePrediction).toPlace();
    await place.fetchFields({ fields: ["addressComponents", "formattedAddress"] });
  } catch (cause) {
    throw new PlacesError("Google could not return that address.", { cause });
  }
  return addressFromComponents(place.addressComponents ?? [], {
    placeId: suggestion.placeId,
    formatted: place.formattedAddress ?? suggestion.text,
    fallbackLine1: suggestion.main,
  });
}

type ComponentLike = { longText?: string | null; shortText?: string | null; types: readonly string[] };

const CITY_TYPES = ["locality", "postal_town", "sublocality_level_1", "sublocality", "administrative_area_level_3", "neighborhood"];

/** Turns Google's address components into the fields the form keeps. */
export function addressFromComponents(
  components: readonly ComponentLike[],
  known: { placeId: string; formatted: string; fallbackLine1: string },
): ResolvedAddress {
  const find = (type: string) => components.find((component) => component.types.includes(type));
  const long = (type: string) => find(type)?.longText ?? "";
  const short = (type: string) => find(type)?.shortText ?? find(type)?.longText ?? "";

  const street = [long("street_number"), short("route")].filter(Boolean).join(" ");
  const cityType = CITY_TYPES.find((type) => long(type) !== "");
  return {
    line1: street || known.fallbackLine1,
    unit: long("subpremise"),
    city: cityType ? long(cityType) : "",
    state: short("administrative_area_level_1"),
    zip: long("postal_code"),
    placeId: known.placeId,
    formatted: known.formatted,
  };
}
