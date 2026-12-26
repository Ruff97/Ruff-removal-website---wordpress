/**
 * The site's look, written once for the pricing module and the home page: a
 * white backdrop with no frame, thin lines, round corners, and rust for the
 * action that matters.
 * Each value is a complete Tailwind class string.
 */

/* ---- Focus ---- */
export const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
/** For controls that sit on charcoal. */
export const FOCUS_RING_ON_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand";

/* ---- Type ---- */
/** The small rust line above a heading. Too light for sand: use it on cream, paper or khaki. */
export const EYEBROW = "text-xs font-bold uppercase tracking-[0.16em] text-rust";
/** The heavy headline face. Add a size. */
export const DISPLAY = "font-display leading-tight text-charcoal";
/** A small bold label over a group, as in "IN THE TRUCK". */
export const SUBHEAD = "text-sm font-bold uppercase tracking-wide text-charcoal";
export const NOTE = "text-sm leading-6 text-ink/75";
export const FINE_PRINT = "text-xs leading-5 text-ink/70";
export const ERROR_TEXT = "text-red-800";

/* ---- Surfaces ---- */
/** A card. */
export const PANEL = "rounded-[20px] border border-charcoal/10 bg-white shadow-[0_10px_40px_-12px_rgba(20,20,19,0.18)]";
/** A soft gray card that floats on white, for reviews, steps, questions and search boxes. */
export const SOFT_CARD = "rounded-[20px] bg-mist shadow-[0_4px_12px_-4px_rgba(20,20,19,0.2)]";
/** A quiet tile, such as an item that can be tapped. */
export const TILE = "rounded-xl border-2 border-charcoal/10 bg-white hover:border-rust";
/** A row or tile that is chosen or filled. */
export const TILE_ON = "rounded-xl border-2 border-rust bg-cream";
export const DIVIDER = "border-charcoal/10";

/* ---- Controls ---- */
const BUTTON_BASE = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-wide";
/** The one main action on a screen. */
export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-orange-hot text-white hover:bg-rust aria-disabled:cursor-not-allowed aria-disabled:bg-ink/25 aria-disabled:text-ink/70 aria-disabled:hover:bg-ink/25 ${FOCUS_RING}`;
/** Back, cancel and other second choices. */
export const BUTTON_QUIET = `${BUTTON_BASE} border-2 border-charcoal/20 bg-white text-charcoal hover:border-charcoal ${FOCUS_RING}`;
/** A strong second choice, such as "Call". */
export const BUTTON_DARK = `${BUTTON_BASE} border-2 border-charcoal bg-charcoal text-sand hover:bg-ink ${FOCUS_RING}`;
const PILL_BASE = "inline-flex min-h-12 items-center justify-center rounded-full px-6 py-2.5 text-center text-base font-bold transition-colors";
/** The same buttons in sentence case, for the rest of the page. */
export const BUTTON_PILL = `${PILL_BASE} bg-orange-hot text-white hover:bg-rust ${FOCUS_RING}`;
export const BUTTON_PILL_QUIET = `${PILL_BASE} border border-charcoal/25 bg-white text-charcoal hover:border-charcoal ${FOCUS_RING}`;
export const BUTTON_PILL_DARK = `${PILL_BASE} bg-charcoal text-white hover:bg-ink ${FOCUS_RING}`;
export const LINK = `font-semibold text-rust underline underline-offset-2 hover:text-charcoal ${FOCUS_RING}`;
/** The round minus and plus buttons. 44px so a thumb can hit them. */
export const STEPPER_BUTTON = `inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-charcoal/25 bg-white font-bold text-charcoal hover:border-charcoal aria-disabled:cursor-not-allowed aria-disabled:border-charcoal/15 aria-disabled:text-ink/40 aria-disabled:hover:border-charcoal/15 ${FOCUS_RING}`;

/* ---- Forms ---- */
export const LABEL = "block text-sm font-bold text-charcoal";
export const FIELD =
  "mt-1 block w-full rounded-xl border-2 border-charcoal/45 bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink/45 focus:outline-2 focus:outline-offset-2 focus:outline-rust aria-invalid:border-red-800";
/** The line under a field. It keeps its height so errors do not push the page around. */
export const FIELD_NOTE = "mt-1 min-h-5 text-sm leading-5";
/** The card that holds the location, details and review steps. */
export const STEP_CARD = `@container ${PANEL} p-5 sm:p-8`;
