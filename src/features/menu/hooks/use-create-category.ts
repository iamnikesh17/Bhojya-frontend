import { useMutation, useQueryClient } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";
import type { CategoryFormInput } from "../schemas/category.schema";

type CreateCategoryVariables = {
  restaurantId: string;
  input: CategoryFormInput;
};

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ restaurantId, input }: CreateCategoryVariables) =>
      menuApi.createCategory(restaurantId, input),
    onSuccess: (_response, { restaurantId }) =>
      queryClient.invalidateQueries({
        queryKey: menuKeys.categories(restaurantId),
      }),
  });
}
