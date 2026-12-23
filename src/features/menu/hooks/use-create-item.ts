import { useMutation, useQueryClient } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";
import type { ItemFormInput } from "../schemas/item.schema";

type CreateItemVariables = {
  categoryId: string;
  form: ItemFormInput;
};

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ categoryId, form }: CreateItemVariables) =>
      menuApi.createItem(categoryId, form),
    onSuccess: (response, { categoryId }) => {
      // We already HAVE the new item: seed its cache so opening its edit page is instant.
      queryClient.setQueryData(menuKeys.item(response.data.id), response.data);
      // Every page/filter of this category's list may now be different.
      return queryClient.invalidateQueries({
        queryKey: menuKeys.itemLists(categoryId),
      });
    },
  });
}
