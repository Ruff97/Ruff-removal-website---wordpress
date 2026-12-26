/** Shapes shared by the steps of the pricing module. */

export type StepNumber = 1 | 2 | 3 | 4;

export const STEP_LABELS: Record<StepNumber, string> = {
  1: "Load the truck",
  2: "Location",
  3: "Your details",
  4: "Review",
};

export type AddressValue = {
  line1: string;
  unit: string;
  city: string;
  state: string;
  zip: string;
  /** Set when the address was picked from Google's suggestions. */
  placeId?: string;
  /** The one-line address Google returned, when picked. */
  formatted?: string;
};

export const EMPTY_ADDRESS: AddressValue = { line1: "", unit: "", city: "", state: "WA", zip: "" };

export type ContactValue = { name: string; phone: string; email: string; notes: string };

export const EMPTY_CONTACT: ContactValue = { name: "", phone: "", email: "", notes: "" };

/** "Bothell, WA 98011", leaving out any part that is blank. */
export function cityLineOf(address: AddressValue): string {
  return [address.city.trim(), [address.state.trim(), address.zip.trim()].filter(Boolean).join(" ")].filter(Boolean).join(", ");
}
