import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    // Wipe every cached query (including "me"): the next user must never see this user's data.
    onSuccess: () => queryClient.clear(),
  });
}
