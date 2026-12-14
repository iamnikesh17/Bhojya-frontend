"use client";

import { MapPinIcon, PhoneIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getErrorMessage } from "@/lib/api/api-error";

import { useRestaurants } from "../hooks/use-restaurants";

/** One query, four possible screens: loading, error, empty, list. Handle all four. */
export function RestaurantList() {
  const { data: restaurants, error, isPending, refetch } = useRestaurants();

  if (isPending) {
    return (
      <p className="text-sm text-muted-foreground">Loading restaurants…</p>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-muted-foreground">
          {getErrorMessage(error)}
        </p>
        <Button variant="outline" size="sm" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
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
      {restaurants.map((restaurant) => (
        // `key` lets React tell list items apart between renders. Use a stable id, never the index.
        <li key={restaurant.id}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between gap-2">
                {restaurant.name}
                <span className="text-xs font-normal text-muted-foreground">
                  {restaurant.currency}
                </span>
              </CardTitle>
              <CardDescription className="space-y-1">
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
            </CardHeader>
          </Card>
        </li>
      ))}
    </ul>
  );
}
