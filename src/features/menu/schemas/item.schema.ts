import { z } from "zod";

import {
  MAX_PRICE_PAISA,
  RUPEE_PATTERN,
  formatPaisa,
  rupeesToPaisa,
} from "@/lib/money";

/** A price box: text in rupees. The api layer turns it into paisa. */
const rupeeField = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .regex(RUPEE_PATTERN, "Use a number like 450 or 450.50")
    // Zod runs every check, even after the regex fails, so skip bad text here
    // (the regex already reported it). Mirrors @Max(100_000_000) on the DTO.
    .refine(
      (value) =>
        !RUPEE_PATTERN.test(value) || rupeesToPaisa(value) <= MAX_PRICE_PAISA,
      `Max is ${formatPaisa(MAX_PRICE_PAISA)}`,
    );

const wholeNumber = z
  .number({ error: "Enter a number" })
  .int("Use a whole number");

export const modifierOptionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Option name is required")
    .max(120, "Keep it under 120 characters"),
  priceDelta: rupeeField("Extra price"),
});

/**
 * One group = one question on the order screen, like "Choose a size".
 * Base fields are checked first; the superRefine rules below need valid
 * numbers to compare, so they show up once the basic fields are fine.
 */
export const modifierGroupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Group name is required")
      .max(120, "Keep it under 120 characters"),
    required: z.boolean(),
    minSelect: wholeNumber.min(0, "Use 0 or more"),
    maxSelect: wholeNumber.min(1, "Use 1 or more"),
    options: z.array(modifierOptionSchema).min(1, "Add at least one option"),
  })
  .superRefine((group, ctx) => {
    // `path` decides WHICH field shows the message.
    if (group.minSelect > group.maxSelect) {
      ctx.addIssue({
        code: "custom",
        path: ["minSelect"],
        message: "Min can't be more than max",
      });
    }
    if (group.maxSelect > group.options.length) {
      ctx.addIssue({
        code: "custom",
        path: ["maxSelect"],
        message: `Max can't be more than the number of options (${group.options.length})`,
      });
    }
    if (group.required && group.minSelect < 1) {
      ctx.addIssue({
        code: "custom",
        path: ["minSelect"],
        message: "A required group needs a min of at least 1",
      });
    }
  });

/** The image is a PAIR, so it lives in one object: you can't have a url without a publicId. */
const uploadedImageSchema = z.object({
  url: z.string(),
  publicId: z.string(),
});

export const itemFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Item name is required")
    .max(120, "Keep it under 120 characters"),
  description: z.string().trim().max(500, "Keep it under 500 characters"),
  price: rupeeField("Price"),
  isAvailable: z.boolean(),
  image: uploadedImageSchema.nullable(), // null = no image
  modifierGroups: z.array(modifierGroupSchema),
});

export type ModifierOptionFormInput = z.infer<typeof modifierOptionSchema>;
export type ModifierGroupFormInput = z.infer<typeof modifierGroupSchema>;
export type ItemFormInput = z.infer<typeof itemFormSchema>;
