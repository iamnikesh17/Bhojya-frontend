"use client";

import { useCurrentUser } from "@/features/auth/hooks/use-current-user";

export function DashboardOverview() {
  const user = useCurrentUser();

  return (
    <section className="space-y-1">
      <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
      <p className="text-muted-foreground">
        Here&apos;s what&apos;s happening at your restaurant today.
      </p>
    </section>
  );
}
