import { useMutation, useQueryClient } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";

type DeleteCategoryVariables = {
  restaurantId: string;
  categoryId: string;
};

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ categoryId }: DeleteCategoryVariables) =>
      menuApi.deleteCategory(categoryId),
    onSuccess: (_response, { restaurantId, categoryId }) => {
      // The backend deleted the category's items too (cascade), so their cached pages are
      // garbage now. REMOVE them (don't refetch: there's nothing left to fetch).
      queryClient.removeQueries({ queryKey: menuKeys.itemLists(categoryId) });
      return queryClient.invalidateQueries({
        queryKey: menuKeys.categories(restaurantId),
      });
    },
  });
}
