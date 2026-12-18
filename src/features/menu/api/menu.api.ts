import { api } from "@/lib/api/client";

import type { CategoryFormInput } from "../schemas/category.schema";
import type { ItemFormInput } from "../schemas/item.schema";
import type { Category, ItemFilters, MenuItem } from "../types";
import { type ItemBody, toItemBody } from "./menu.mappers";

/** Filters -> "take=20&page=1&query=momo&isAvailable=true". Empty filters are left out. */
function toItemSearchParams(filters: ItemFilters) {
  const params = new URLSearchParams({
    take: String(filters.take),
    page: String(filters.page),
  });
  if (filters.query !== "") params.set("query", filters.query);
  if (filters.isAvailable !== undefined)
    params.set("isAvailable", String(filters.isAvailable));
  return params.toString();
}

/**
 * Every menu endpoint, in one place. Plain async functions: no React here.
 * Like restaurantsApi, each returns the whole envelope { message, data };
 * the hooks pick `.data` (and `.pagination` for lists).
 */
export const menuApi = {
  // ---- categories ----
  listCategories: (restaurantId: string, signal?: AbortSignal) =>
    api.get<Category[]>(`/restaurants/${restaurantId}/categories`, { signal }),

  createCategory: (restaurantId: string, input: CategoryFormInput) =>
    api.post<Category>(`/restaurants/${restaurantId}/categories`, input),

  // Partial: rename sends { name }, the toggle sends { isActive }.
  updateCategory: (categoryId: string, input: Partial<CategoryFormInput>) =>
    api.patch<Category>(`/categories/${categoryId}`, input),

  deleteCategory: (categoryId: string) =>
    api.delete<void>(`/categories/${categoryId}`),

  // ---- items ----
  listItems: (categoryId: string, filters: ItemFilters, signal?: AbortSignal) =>
    api.getPage<MenuItem>(
      `/categories/${categoryId}/items?${toItemSearchParams(filters)}`,
      { signal },
    ),

  getItem: (itemId: string, signal?: AbortSignal) =>
    api.get<MenuItem>(`/items/${itemId}`, { signal }),

  createItem: (categoryId: string, form: ItemFormInput) =>
    api.post<MenuItem>(`/categories/${categoryId}/items`, toItemBody(form)),

  // Partial body: the image widget PATCHes only { imageUrl, imagePublicId }.
  updateItem: (itemId: string, body: Partial<ItemBody>) =>
    api.patch<MenuItem>(`/items/${itemId}`, body),

  deleteItem: (itemId: string) => api.delete<void>(`/items/${itemId}`),
};
