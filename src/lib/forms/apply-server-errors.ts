import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { ERROR_CODES, isApiError } from "@/lib/api/api-error";

/** ERR-0002 meta looks like: { email: ["email must be an email"], ... } */
type FieldErrorsMeta = Record<string, string[]>;

function isFieldErrorsMeta(meta: unknown): meta is FieldErrorsMeta {
  return (
    typeof meta === "object" &&
    meta !== null &&
    Object.values(meta).every(
      (value) =>
        Array.isArray(value) && value.every((item) => typeof item === "string"),
    )
  );
}

/**
 * Puts backend validation messages under the matching form fields.
 * Returns true if at least one field error was shown, so the caller
 * knows it doesn't need a toast as well.
 */
export function applyServerErrors<TFields extends FieldValues>(
  error: unknown,
  form: UseFormReturn<TFields>,
): boolean {
  if (!isApiError(error) || !error.is(ERROR_CODES.VALIDATION)) return false;
  if (!isFieldErrorsMeta(error.meta)) return false;

  const formFields = Object.keys(form.getValues());
  let applied = false;

  for (const [field, messages] of Object.entries(error.meta)) {
    if (formFields.includes(field) && messages.length > 0) {
      form.setError(field as Path<TFields>, {
        type: "server",
        message: messages[0],
      });
      applied = true;
    }
  }

  return applied;
}
