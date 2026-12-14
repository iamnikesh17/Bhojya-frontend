import { useQuery } from "@tanstack/react-query";
import { restaurantKeys } from "../api/restaurants.keys";
import { restaurantsApi } from "../api/restaurants.api";

export function useRestaurants() {
  return useQuery({
    queryKey: restaurantKeys.list(),
    queryFn: async ({ signal }) => {
      const response = await restaurantsApi.list(signal);
      return response.data;
    },
  });
}
