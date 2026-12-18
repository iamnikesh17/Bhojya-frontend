/** What the API sends back. These are SERVER shapes: prices are paisa (integers). */

export type Category = {
  id: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
};

export type ModifierOption = {
  id: string;
  name: string;
  priceDelta: number; // paisa
};

export type ModifierGroup = {
  id: string;
  name: string;
  required: boolean;
  minSelect: number;
  maxSelect: number;
  options: ModifierOption[];
};

export type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number; // paisa
  isAvailable: boolean;
  imageUrl: string | null;
  imagePublicId: string | null;
  categoryId: string;
  modifierGroups: ModifierGroup[] | null;
};

/** The item list's filters. They also go in the query key, so each combination is cached separately. */
export type ItemFilters = {
  page: number;
  take: number;
  query: string; // "" = no search
  isAvailable?: boolean; // undefined = "all"
};

export const ITEMS_PAGE_SIZE = 20; // backend default; max is 100
