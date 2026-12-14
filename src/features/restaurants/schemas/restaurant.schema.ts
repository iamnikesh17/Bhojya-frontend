import { z } from "zod";

/** An optional text box: empty is fine, but not too long. */
const optionalText = (max: number) =>
  z.string().trim().max(max, `Keep it under ${max} characters`);

/**
 * The FORM's shape. Every field is a string because that's what inputs give us:
 * an untouched optional box is "" (empty), not undefined.
 */
export const createRestaurantSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Restaurant name is required")
    .max(100, "Keep it under 100 characters"),
  address: optionalText(255),
  phone: optionalText(20),
  currency: z
    .string()
    .trim()
    .toUpperCase()
    .refine(
      (value) => value === "" || /^[A-Z]{3}$/.test(value),
      "Use a 3-letter code like NPR",
    ),
});

export type CreateRestaurantInput = z.infer<typeof createRestaurantSchema>;
