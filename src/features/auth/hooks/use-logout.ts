import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";
import { useActiveRestaurantStore } from "@/features/restaurants/store/active-restaurant.store";

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.logout,
    // Wipe every cached query (including "me"): the next user must never see this user's data.
    onSuccess: () => {
      queryClient.clear();
      useActiveRestaurantStore.getState().clearActiveRestaurant();
    },
  });
}
