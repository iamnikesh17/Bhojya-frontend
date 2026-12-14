"use client";

import { CheckIcon, MapPinIcon, PhoneIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getErrorMessage } from "@/lib/api/api-error";

import { useActiveRestaurant } from "../hooks/use-active-restaurant";
import { useActiveRestaurantStore } from "../store/active-restaurant.store";

/** One query, four possible screens: loading, error, empty, list. Handle all four. */
export function RestaurantList() {
  const { activeRestaurant, restaurants, isPending, error } =
    useActiveRestaurant();
  const setActiveRestaurantId = useActiveRestaurantStore(
    (state) => state.setActiveRestaurantId,
  );

  if (isPending) {
    return (
      <p className="text-sm text-muted-foreground">Loading restaurants…</p>
    );
  }

  if (error) {
    return (
      <p className="text-sm text-muted-foreground">{getErrorMessage(error)}</p>
    );
  }

  if (restaurants.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-8 text-center">
        <p className="font-medium">No restaurants yet</p>
        <p className="text-sm text-muted-foreground">
          Create your first restaurant to get started.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {restaurants.map((restaurant) => {
        const isActive = restaurant.id === activeRestaurant?.id;

        return (
          // `key` lets React tell list items apart between renders. Use a stable id, never the index.
          <li key={restaurant.id}>
            <Card className={isActive ? "border-primary" : undefined}>
              <CardHeader>
                <CardTitle>{restaurant.name}</CardTitle>
                <CardDescription className="space-y-1">
                  <span className="block">{restaurant.currency}</span>
                  {restaurant.address && (
                    <span className="flex items-center gap-1.5">
                      <MapPinIcon className="size-3.5" aria-hidden />
                      {restaurant.address}
                    </span>
                  )}
                  {restaurant.phone && (
                    <span className="flex items-center gap-1.5">
                      <PhoneIcon className="size-3.5" aria-hidden />
                      {restaurant.phone}
                    </span>
                  )}
                </CardDescription>
                <CardAction>
                  {isActive ? (
                    <span className="flex items-center gap-1 text-sm font-medium text-primary">
                      <CheckIcon className="size-4" aria-hidden />
                      Active
                    </span>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveRestaurantId(restaurant.id)}
                    >
                      Switch
                    </Button>
                  )}
                </CardAction>
              </CardHeader>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
