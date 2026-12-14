import z from "zod";
import { MEMBER_ROLES } from "../types";

export const addMemberSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
  role: z.enum(MEMBER_ROLES, "Pick a role"),
});

export type AddMemberInput = z.infer<typeof addMemberSchema>;
