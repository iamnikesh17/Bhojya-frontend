import { useQuery } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";
import type { ItemFilters } from "../types";

/** take=1: we don't want the items, only pagination.total. The smallest possible request. */
const COUNT_FILTERS: ItemFilters = { page: 0, take: 1, query: "" }; // page 0 = the first page

/**
 * "How many items does this category have?" for the delete warning.
 * `enabled` = only ask while the dialog is open, not for every category on the page.
 */
export function useCategoryItemCount(categoryId: string, enabled: boolean) {
  return useQuery({
    queryKey: menuKeys.itemList(categoryId, COUNT_FILTERS),
    queryFn: ({ signal }) =>
      menuApi.listItems(categoryId, COUNT_FILTERS, signal),
    // The cache keeps the WHOLE page (same shape as the item list in step 3);
    // `select` hands this component just the number it needs.
    select: (page) => page.pagination.total,
    enabled,
  });
}
