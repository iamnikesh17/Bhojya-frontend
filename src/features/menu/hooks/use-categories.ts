import { useQuery } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";

/** A restaurant's categories, already ordered by sortOrder (the server sorts them). */
export function useCategories(restaurantId: string) {
  return useQuery({
    // restaurantId is IN the key: each restaurant's categories are cached separately,
    // so switching restaurant in the header just swaps which cache entry we read.
    queryKey: menuKeys.categories(restaurantId),
    queryFn: async ({ signal }) => {
      const response = await menuApi.listCategories(restaurantId, signal);
      return response.data;
    },
  });
}
