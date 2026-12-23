import { useQuery } from "@tanstack/react-query";

import { menuApi } from "../api/menu.api";
import { menuKeys } from "../api/menu.keys";

/** One item, for the edit page. */
export function useItem(itemId: string) {
  return useQuery({
    queryKey: menuKeys.item(itemId),
    queryFn: async ({ signal }) => {
      const response = await menuApi.getItem(itemId, signal);
      return response.data;
    },
  });
}
