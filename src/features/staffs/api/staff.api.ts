import { api } from "@/lib/api/client";
import { AddMemberInput } from "../schemas/add-member.schema";
import { Membership } from "../types";

export const staffApi = {
  addMember: (restaurantId: string, input: AddMemberInput) =>
    api.post<Membership>(`/restaurants/${restaurantId}/members`, input),
};
