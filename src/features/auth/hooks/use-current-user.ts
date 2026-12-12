import { useMe } from "./use-me";

/**
 * The logged-in user, for components rendered inside the AuthGuard.
 * It reads the same cached useMe query, so it never sends an extra request.
 */
export function useCurrentUser() {
  const { data: user } = useMe();
  return user;
}
