/**
 * The site's look, written once for the pricing module: square corners,
 * charcoal rules, tan paper, and rust for the action that matters.
 * Each value is a complete Tailwind class string.
 */

/* ---- Focus ---- */
export const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust";
/** For controls that sit on charcoal. */
export const FOCUS_RING_ON_DARK = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sand";

/* ---- Type ---- */
/** The small rust line above a heading. Too light for sand: use it on cream, paper or khaki. */
export const EYEBROW = "text-xs font-bold uppercase tracking-[0.16em] text-rust";
/** Oswald, upper case. Add a size. */
export const DISPLAY = "font-display leading-tight text-charcoal";
/** A small bold label over a group, as in "IN THE TRUCK". */
export const SUBHEAD = "text-sm font-bold uppercase tracking-wide text-charcoal";
export const NOTE = "text-sm leading-6 text-ink/75";
export const FINE_PRINT = "text-xs leading-5 text-ink/70";
export const ERROR_TEXT = "text-red-800";

/* ---- Surfaces ---- */
/** The module's own outer card, like the site's "wrap card". */
export const CARD_RAISED = "border-2 border-charcoal bg-khaki shadow-[6px_6px_0_#141413]";
/** A card inside it. */
export const PANEL = "border-2 border-charcoal bg-cream";
/** A quiet tile, such as an item that can be tapped. */
export const TILE = "border-2 border-charcoal/20 bg-paper hover:border-rust";
/** A row or tile that is chosen or filled. */
export const TILE_ON = "border-2 border-rust bg-sand";
export const DIVIDER = "border-charcoal/20";

/* ---- Controls ---- */
const BUTTON_BASE = "inline-flex min-h-12 items-center justify-center gap-2 px-5 py-3 text-sm font-bold uppercase tracking-wide";
/** The one main action on a screen. */
export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-orange-hot text-white hover:bg-rust aria-disabled:cursor-not-allowed aria-disabled:bg-ink/25 aria-disabled:text-ink/70 aria-disabled:hover:bg-ink/25 ${FOCUS_RING}`;
/** Back, cancel and other second choices. */
export const BUTTON_QUIET = `${BUTTON_BASE} border-2 border-charcoal bg-paper text-charcoal hover:bg-sand ${FOCUS_RING}`;
/** A strong second choice, such as "Call". */
export const BUTTON_DARK = `${BUTTON_BASE} border-2 border-charcoal bg-charcoal text-sand hover:bg-ink ${FOCUS_RING}`;
export const LINK = `font-semibold text-rust underline underline-offset-2 hover:text-charcoal ${FOCUS_RING}`;
/** The square minus and plus buttons. 44px so a thumb can hit them. */
export const STEPPER_BUTTON = `inline-flex h-11 w-11 items-center justify-center border-2 border-charcoal bg-paper font-bold text-charcoal hover:bg-sand aria-disabled:cursor-not-allowed aria-disabled:border-charcoal/30 aria-disabled:text-ink/40 aria-disabled:hover:bg-paper ${FOCUS_RING}`;

/* ---- Forms ---- */
export const LABEL = "block text-sm font-bold text-charcoal";
export const FIELD =
  "mt-1 block w-full border-2 border-charcoal bg-paper px-3 py-2.5 text-base text-ink placeholder:text-ink/45 focus:outline-2 focus:outline-offset-2 focus:outline-rust aria-invalid:border-red-800";
/** The line under a field. It keeps its height so errors do not push the page around. */
export const FIELD_NOTE = "mt-1 min-h-5 text-sm leading-5";
/** The card that holds the location, details and review steps. */
export const STEP_CARD = `@container ${PANEL} p-5 sm:p-8`;
