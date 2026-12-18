import type { MemberRole } from "@/features/staffs/types";

import type { Restaurant } from "./types";

/** Roles that may CHANGE a restaurant's data (staff, menu, ...). Mirrors the backend. */
const MANAGER_ROLES: readonly MemberRole[] = ["owner", "manager"];

/** The ONE place that knows where "my role" comes from. */
export function getMyRole(restaurant: Restaurant): MemberRole | undefined {
  return restaurant.myRole;
}

/**
 * true      -> allowed: show the controls
 * false     -> not allowed: hide them
 * undefined -> we don't know: show them and let the backend decide (ERR-0106 toast)
 */
export function canManageRestaurant(
  role: MemberRole | undefined,
): boolean | undefined {
  if (role === undefined) return undefined;
  return MANAGER_ROLES.includes(role);
}
