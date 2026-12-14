import { useMutation, useQueryClient } from "@tanstack/react-query";

import { restaurantKeys } from "@/features/restaurants/api/restaurants.keys";
import { ERROR_CODES, isApiError } from "@/lib/api/api-error";

import { staffApi } from "../api/staff.api";
import type { AddMemberInput } from "../schemas/add-member.schema";

type AddMemberVariables = {
  restaurantId: string;
  input: AddMemberInput;
};

export function useAddMember() {
  const queryClient = useQueryClient();

  return useMutation({
    // mutate() takes ONE argument, so we wrap the two values in an object.
    mutationFn: ({ restaurantId, input }: AddMemberVariables) =>
      staffApi.addMember(restaurantId, input),

    // CACHE work belongs in the hook; UI work (toasts, field errors) belongs in the component.
    onError: (error) => {
      // ERR-0004: we're not a member any more, so our cached restaurant list is wrong.
      if (isApiError(error) && error.code === ERROR_CODES.ACCESS_DENIED) {
        return queryClient.invalidateQueries({ queryKey: restaurantKeys.all });
      }
    },
  });
}
