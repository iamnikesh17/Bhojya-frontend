import { api } from "@/lib/api/client";
import type {
  LoginInput,
  RegisterInput,
  VerifyInput,
} from "../schemas/auth.schema";
import type { AuthUser, User, VerifyResult } from "../types";

/** Every auth endpoint, in one place. Plain async functions: no React here. */
export const authApi = {
  register: (input: RegisterInput) =>
    api.post<AuthUser>("/auth/register", input),

  verify: (input: VerifyInput) => api.post<VerifyResult>("/auth/verify", input),

  login: (input: LoginInput) => api.post<AuthUser>("/auth/login", input),

  logout: () => api.post("/auth/logout"),

  me: (signal?: AbortSignal) => api.get<User>("/auth/me", { signal }),
};
