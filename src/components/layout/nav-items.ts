import {
  LayoutDashboardIcon,
  type LucideIcon,
  StoreIcon,
  UsersIcon,
  UtensilsCrossedIcon,
} from "lucide-react";

import { ROUTES } from "@/constants/routes";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

/**
 * The sidebar is DATA, not JSX. A new page = one new line here.
 * Groups become the small labelled sections in the sidebar.
 */
export const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { title: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboardIcon },
      { title: "Menu", href: ROUTES.menu, icon: UtensilsCrossedIcon },
      { title: "Staff", href: ROUTES.staff, icon: UsersIcon },
    ],
  },
  {
    label: "Manage",
    items: [
      { title: "Restaurants", href: ROUTES.restaurants, icon: StoreIcon },
    ],
  },
];

/** "/menu/items/new" still lights up "Menu". Exact match OR a sub-page. */
export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
