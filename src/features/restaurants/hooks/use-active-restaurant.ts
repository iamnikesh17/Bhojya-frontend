import { useActiveRestaurantStore } from "../store/active-restaurant.store";
import { useRestaurants } from "./use-restaurants";

export function useActiveRestaurant() {
  const { data: restaurants = [], isPending, error } = useRestaurants();
  const activeRestaurantId = useActiveRestaurantStore(
    (state) => state.activeRestaurantId,
  );

  const activeRestaurant =
    restaurants.find((restaurant) => restaurant.id === activeRestaurantId) ??
    restaurants[0] ??
    null;

  return { activeRestaurant, restaurants, isPending, error };
}
