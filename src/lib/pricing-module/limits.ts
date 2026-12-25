/** Longest text each field of the estimate request accepts, in characters. */
export const QUOTE_LIMITS = {
  name: 100,
  phone: 40,
  email: 200,
  location: 200,
  details: 4000,
} as const;
