"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ROUTES } from "@/constants/routes";
import { useActiveRestaurant } from "@/features/restaurants/hooks/use-active-restaurant";
import { getErrorMessage } from "@/lib/api/api-error";

import { canManageStaff, getMyRole } from "../permissions";
import { AddMemberForm } from "./add-member-form";

/** Staff management for the ACTIVE restaurant (the one picked in the header). */
export function StaffPanel() {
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
          Create a restaurant first, then add your staff.
        </p>
        <Button asChild variant="outline">
          <Link href={ROUTES.restaurants}>Go to restaurants</Link>
        </Button>
      </div>
    );
  }

  // Only a definite "no" hides the form. "Don't know" (today) still shows it.
  const canAddStaff = canManageStaff(getMyRole(activeRestaurant));

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Add a staff member</CardTitle>
        <CardDescription>
          They&apos;ll join{" "}
          <span className="font-medium text-foreground">
            {activeRestaurant.name}
          </span>
          . They need a Bhojya account first.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {canAddStaff === false ? (
          <p className="text-sm text-muted-foreground">
            Only owners and managers can add staff. Ask one of them if someone
            needs to join.
          </p>
        ) : (
          // A new `key` = a brand-new form. Switching restaurant in the header clears any half-typed input.
          <AddMemberForm
            key={activeRestaurant.id}
            restaurantId={activeRestaurant.id}
          />
        )}
      </CardContent>
    </Card>
  );
}
