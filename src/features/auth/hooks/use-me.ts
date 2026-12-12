import { useQuery } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";
import { authKeys } from "../api/auth.keys";

/** "Who am I?" The single source of truth for being logged in. */
export function useMe() {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: async ({ signal }) => {
      const response = await authApi.me(signal);
      return response.data;
    },
    staleTime: 5 * 60 * 1000,
  });
}
