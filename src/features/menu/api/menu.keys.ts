import type { ItemFilters } from "../types";

/**
 * Keys are built like folders: ["menu", "items", categoryId, {page: 2, ...}].
 * invalidateQueries with a SHORTER key hits everything under it,
 * so menuKeys.itemLists(categoryId) refreshes every page and filter of that category at once.
 */
export const menuKeys = {
  all: ["menu"] as const,

  categories: (restaurantId: string) =>
    [...menuKeys.all, "categories", restaurantId] as const,

  itemLists: (categoryId: string) =>
    [...menuKeys.all, "items", categoryId] as const,
  itemList: (categoryId: string, filters: ItemFilters) =>
    [...menuKeys.itemLists(categoryId), filters] as const,

  item: (itemId: string) => [...menuKeys.all, "item", itemId] as const,
};
