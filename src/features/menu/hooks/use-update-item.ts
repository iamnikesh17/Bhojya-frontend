import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { ItemBody } from "../api/menu.mappers";
import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";

type UpdateItemVariables = {
  itemId: string;
  body: Partial<ItemBody>;
};

export function useUpdateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ itemId, body }: UpdateItemVariables) =>
      menuApi.updateItem(itemId, body),
    onSuccess: (response) => {
      const item = response.data;
      // The PATCH response IS the fresh item (with new modifier ids). Use it, don't refetch.
      queryClient.setQueryData(menuKeys.item(item.id), item);
      return queryClient.invalidateQueries({
        queryKey: menuKeys.itemLists(item.categoryId),
      });
    },
  });
}
