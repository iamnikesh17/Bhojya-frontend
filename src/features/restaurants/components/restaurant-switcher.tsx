"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ROUTES } from "@/constants/routes";

import { useActiveRestaurant } from "../hooks/use-active-restaurant";
import { useActiveRestaurantStore } from "../store/active-restaurant.store";

/** Header dropdown: pick which restaurant you're working in. */
export function RestaurantSwitcher() {
  const { activeRestaurant, restaurants, isPending, error } =
    useActiveRestaurant();
  const setActiveRestaurantId = useActiveRestaurantStore(
    (state) => state.setActiveRestaurantId,
  );

  if (isPending || error) return null; // the restaurants page shows the real loading/error UI

  if (!activeRestaurant) {
    return (
      <Button asChild variant="outline" size="sm">
        <Link href={ROUTES.restaurants}>Create a restaurant</Link>
      </Button>
    );
  }

  return (
    <Select value={activeRestaurant.id} onValueChange={setActiveRestaurantId}>
      <SelectTrigger className="w-48" aria-label="Active restaurant">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {restaurants.map((restaurant) => (
          <SelectItem key={restaurant.id} value={restaurant.id}>
            {restaurant.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
