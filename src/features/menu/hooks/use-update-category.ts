import { useMutation, useQueryClient } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";
import type { CategoryFormInput } from "../schemas/category.schema";
import type { Category } from "../types";

type UpdateCategoryVariables = {
  restaurantId: string; // not sent to the API: we need it to find the cached list
  categoryId: string;
  input: Partial<CategoryFormInput>;
};

/**
 * OPTIMISTIC UPDATE, in 3 moves:
 *   onMutate -> change the cache NOW (the switch flips instantly) and keep a copy of the old list
 *   onError  -> the server said no: put the old list back (rollback)
 *   onSettled-> success or not, refetch so the cache matches the server exactly
 */
export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ categoryId, input }: UpdateCategoryVariables) =>
      menuApi.updateCategory(categoryId, input),

    onMutate: async ({ restaurantId, categoryId, input }) => {
      const queryKey = menuKeys.categories(restaurantId);

      // A refetch already on the way could land AFTER our change and undo it. Cancel it.
      await queryClient.cancelQueries({ queryKey });

      const previous = queryClient.getQueryData<Category[]>(queryKey);

      queryClient.setQueryData<Category[]>(queryKey, (old) =>
        old
          ?.map((category) =>
            category.id === categoryId ? { ...category, ...input } : category,
          )
          // A new sortOrder may move the row, so keep the list in server order.
          .sort((a, b) => a.sortOrder - b.sortOrder),
      );

      // Whatever we return here reaches onError as its 3rd argument.
      return { previous };
    },

    onError: (_error, { restaurantId }, snapshot) => {
      if (snapshot?.previous) {
        queryClient.setQueryData(
          menuKeys.categories(restaurantId),
          snapshot.previous,
        );
      }
    },

    onSettled: (_response, _error, { restaurantId }) =>
      queryClient.invalidateQueries({
        queryKey: menuKeys.categories(restaurantId),
      }),
  });
}
