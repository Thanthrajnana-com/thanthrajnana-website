/** Shown when the mobile number is missing something. */
export const MOBILE_HELP =
  "Enter a valid 10-digit mobile number. If it is not an Indian number, start with + and the country code.";

/**
 * Whether the API will accept this as a mobile number: ten digits starting with 6 to 9 (with or
 * without +91 or 0), or a number from another country with + and its country code. The rule is
 * the one in the API's `app/core/phone.py`; keep the two the same.
 */
export function isMobileNumber(typed: string): boolean {
  const number = typed.replace(/[\s().-]/g, "");
  return /^(?:\+?91|0)?[6-9][0-9]{9}$/.test(number) || /^\+(?!91)[1-9][0-9]{7,14}$/.test(number);
}
