export const MAX_PRICE_PAISA = 100_000_000;

/** "450", "450.5", "450.50". Up to 7 rupee digits, up to 2 paisa digits. No minus sign. */
export const RUPEE_PATTERN = /^\d{1,7}(\.\d{1,2})?$/;

/** "450.5" -> 45050. Call it only on text that matched RUPEE_PATTERN (Zod makes sure). */
export function rupeesToPaisa(rupees: string): number {
  const [whole, fraction = ""] = rupees.trim().split(".");
  // "5" -> "50", "05" -> "05": the paisa part is always 2 digits.
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

/** 45050 -> "450.50", 45000 -> "450". Used to fill a price box when editing. */
export function paisaToRupeeInput(paisa: number): string {
  const whole = Math.trunc(paisa / 100);
  const rest = paisa % 100;
  return rest === 0
    ? String(whole)
    : `${whole}.${String(rest).padStart(2, "0")}`;
}

const rupeeFormatter = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 12500000 -> "Rs 1,25,000.00". Dividing is fine here: it is display only, nothing is saved. */
export function formatPaisa(paisa: number): string {
  return `Rs ${rupeeFormatter.format(paisa / 100)}`;
}
