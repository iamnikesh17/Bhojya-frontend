import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.url(),
});

// Next.js replaces `process.env.NEXT_PUBLIC_*` at build time, so each
// variable must be written out in full here (no destructuring of process.env).
export const env = envSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});
