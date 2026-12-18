import { z } from "zod";

export const categoryFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Category name is required")
    .max(120, "Keep it under 120 characters"),
  // The input uses register("sortOrder", { valueAsNumber: true }), so an empty box gives NaN.
  sortOrder: z
    .number({ error: "Enter a number" })
    .int("Use a whole number")
    .min(0, "Use 0 or more"),
  isActive: z.boolean(),
});

export type CategoryFormInput = z.infer<typeof categoryFormSchema>;
