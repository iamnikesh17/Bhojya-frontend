import { useMutation, useQueryClient } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";

type DeleteItemVariables = {
  itemId: string;
  categoryId: string; // only to refresh the right list
};

export function useDeleteItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ itemId }: DeleteItemVariables) => menuApi.deleteItem(itemId),
    onSuccess: (_response, { itemId, categoryId }) => {
      queryClient.removeQueries({ queryKey: menuKeys.item(itemId) });
      return queryClient.invalidateQueries({
        queryKey: menuKeys.itemLists(categoryId),
      });
    },
  });
}
