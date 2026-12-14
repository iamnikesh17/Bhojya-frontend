import { api } from "@/lib/api/client";

import type { CreateRestaurantInput } from "../schemas/restaurant.schema";
import type { Restaurant } from "../types";

/** "" means "the user left it empty", and the API wants such fields left OUT. */
const emptyToUndefined = (value: string) => (value === "" ? undefined : value);

/**
 * Form values -> request body. JSON.stringify drops undefined keys,
 * so an empty currency is simply not sent and the server uses "NPR".
 */
function toCreateRestaurantBody(input: CreateRestaurantInput) {
  return {
    name: input.name,
    address: emptyToUndefined(input.address),
    phone: emptyToUndefined(input.phone),
    currency: emptyToUndefined(input.currency),
  };
}

/** Every restaurant endpoint, in one place. Plain async functions: no React here. */
export const restaurantsApi = {
  list: (signal?: AbortSignal) =>
    api.get<Restaurant[]>("/restaurants", { signal }),

  create: (input: CreateRestaurantInput) =>
    api.post<Restaurant>("/restaurants", toCreateRestaurantBody(input)),
};
