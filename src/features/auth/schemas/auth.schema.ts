import { z } from "zod";

// Small reusable pieces, so the same rule is never written twice.
// trim() first, then check the format (so " ram@mail.com " still passes).
const emailField = z
  .string()
  .trim()
  .pipe(z.email({ error: "Enter a valid email address" }));

const passwordField = z
  .string()
  .min(8, { error: "Password must be at least 8 characters" });

// One schema per request DTO on the backend.
export const registerSchema = z.object({
  name: z.string().trim().min(1, { error: "Name is required" }),
  email: emailField,
  password: passwordField,
});

export const verifySchema = z.object({
  email: emailField,
  otp: z.string().regex(/^\d{5}$/, { error: "Enter the 5-digit code" }),
});

export const loginSchema = z.object({
  email: emailField,
  // On login we only check it's not empty: the server decides if it's right.
  password: z.string().min(1, { error: "Password is required" }),
});

// Types come FROM the schemas, so they can never drift apart.
export type RegisterInput = z.infer<typeof registerSchema>;
export type VerifyInput = z.infer<typeof verifySchema>;
export type LoginInput = z.infer<typeof loginSchema>;
