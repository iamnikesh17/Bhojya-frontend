"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useActiveRestaurant } from "@/features/restaurants/hooks/use-active-restaurant";
import {
  canManageRestaurant,
  getMyRole,
} from "@/features/restaurants/permissions";
import type { Restaurant } from "@/features/restaurants/types";
import { getErrorMessage } from "@/lib/api/api-error";

import { useCategories } from "../hooks/use-categories";
import { useMenuSearchParams } from "../hooks/use-menu-search-params";
import { CategoryList } from "./category-list";
import { ItemPanel } from "./item-panel";

/** Step 1: make sure we HAVE a restaurant. Same three states as StaffPanel. */
export function MenuWorkspace() {
  const { activeRestaurant, isPending, error } = useActiveRestaurant();

  if (isPending)
    return <p className="text-sm text-muted-foreground">Loading…</p>;
  if (error)
    return (
      <p className="text-sm text-muted-foreground">{getErrorMessage(error)}</p>
    );

  if (!activeRestaurant) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <p className="font-medium">No restaurant selected</p>
        <p className="mb-4 text-sm text-muted-foreground">
          Create a restaurant first, then build its menu.
        </p>
        <Button asChild variant="outline">
          <Link href={ROUTES.restaurants}>Go to restaurants</Link>
        </Button>
      </div>
    );
  }

  // key = restaurant id: switching restaurant gives a brand-new board (no leftover state).
  return <MenuBoard key={activeRestaurant.id} restaurant={activeRestaurant} />;
}

/** Step 2: with a restaurant in hand, load its categories and pick the selected one. */
function MenuBoard({ restaurant }: { restaurant: Restaurant }) {
  const categoriesQuery = useCategories(restaurant.id);
  const { categoryId, setCategoryId } = useMenuSearchParams();
  const canManage = canManageRestaurant(getMyRole(restaurant));

  if (categoriesQuery.isPending)
    return <p className="text-sm text-muted-foreground">Loading menu…</p>;
  if (categoriesQuery.isError) {
    return (
      <p className="text-sm text-muted-foreground">
        {getErrorMessage(categoriesQuery.error)}
      </p>
    );
  }

  const categories = categoriesQuery.data;

  // DERIVED, like useActiveRestaurant: the URL id may be missing, deleted, or from
  // another restaurant. Then fall back to the first category. Never stored anywhere.
  const selectedCategory =
    categories.find((category) => category.id === categoryId) ??
    categories[0] ??
    null;

  return (
    <div className="grid gap-6 md:grid-cols-[260px_1fr]">
      <CategoryList
        restaurantId={restaurant.id}
        categories={categories}
        selectedCategoryId={selectedCategory?.id ?? null}
        onSelect={setCategoryId}
        canManage={canManage}
      />

      {selectedCategory ? (
        // key = category id: a new category gets a fresh panel (the search box empties too).
        <ItemPanel
          key={selectedCategory.id}
          category={selectedCategory}
          canManage={canManage}
        />
      ) : (
        <section className="rounded-lg border p-6">
          <p className="text-sm text-muted-foreground">
            Pick or create a category to see its items.
          </p>
        </section>
      )}
    </div>
  );
}
