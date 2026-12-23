import { useActiveRestaurant } from "@/features/restaurants/hooks/use-active-restaurant";
import {
  canManageRestaurant,
  getMyRole,
} from "@/features/restaurants/permissions";

/** true / false / undefined ("don't know yet"), exactly like canManageRestaurant. */
export function useCanManageMenu() {
  const { activeRestaurant } = useActiveRestaurant();
  return activeRestaurant
    ? canManageRestaurant(getMyRole(activeRestaurant))
    : undefined;
}
