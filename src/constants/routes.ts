export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  verify: "/verify",
  dashboard: "/dashboard",
  restaurants: "/restaurants",
  staff: "/staff",
  menu: "/menu",
  menuItemNew: "/menu/items/new",
  // A FUNCTION, because the URL has a dynamic part (the item id).
  // Usage: ROUTES.menuItemEdit(item.id) -> "/menu/items/abc123/edit"
  menuItemEdit: (itemId: string) => `/menu/items/${itemId}/edit`,
} as const;
