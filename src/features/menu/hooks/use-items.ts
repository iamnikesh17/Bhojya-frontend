import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";
import type { ItemFilters } from "../types";

/** One page of a category's items. Returns BOTH rows and the pagination block. */
export function useItems(categoryId: string, filters: ItemFilters) {
  return useQuery({
    // The filters are IN the key: page 1 and page 2 are two cache entries.
    // Going back to page 1 is instant, because it is already cached.
    queryKey: menuKeys.itemList(categoryId, filters),
    queryFn: async ({ signal }) => {
      const response = await menuApi.listItems(categoryId, filters, signal);
      return { items: response.data, pagination: response.pagination };
    },
    // While page 2 loads, keep showing page 1 instead of flashing "Loading…".
    // `isPlaceholderData` tells the UI it is looking at the old page.
    placeholderData: keepPreviousData,
  });
}
