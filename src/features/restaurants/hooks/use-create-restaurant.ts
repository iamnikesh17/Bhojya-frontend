import { useMutation, useQueryClient } from "@tanstack/react-query";
import { restaurantsApi } from "../api/restaurants.api";
import { restaurantKeys } from "../api/restaurants.keys";

export function useCreateRestaurant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: restaurantsApi.create,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: restaurantKeys.all });
    },
  });
}
