import type { Restaurant } from "@/features/restaurants/types";

import type { MemberRole } from "./types";

/** Which roles may manage staff. Mirrors the backend rule. */
const STAFF_MANAGER_ROLES: readonly MemberRole[] = ["owner", "manager"];

/**
 * The ONE place that knows where "my role" comes from.
 * Today the backend doesn't send it, so this returns undefined.
 * When the backend adds `myRole`, it starts returning a real role and
 * every gated screen becomes exact, with no other change.
 */
export function getMyRole(restaurant: Restaurant): MemberRole | undefined {
  return restaurant.myRole;
}

/**
 * Three answers, not two:
 *   true      -> allowed: show the controls
 *   false     -> not allowed: hide them and explain why
 *   undefined -> we don't know: show them and let the backend decide (ERR-0106 toast)
 * Never hide a feature based on a role we can't see.
 */
export function canManageStaff(
  role: MemberRole | undefined,
): boolean | undefined {
  if (role === undefined) return undefined;
  return STAFF_MANAGER_ROLES.includes(role);
}
