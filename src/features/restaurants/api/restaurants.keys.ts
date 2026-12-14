/** Query keys for the restaurants feature. Same idea as authKeys. */
export const restaurantKeys = {
  all: ["restaurants"] as const,
  list: () => [...restaurantKeys.all, "list"] as const,
};
