"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { FullPageLoader } from "@/components/shared/full-page-loader";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage, isUnauthorizedError } from "@/lib/api/api-error";

import { useMe } from "../hooks/use-me";

type AuthGuardProps = {
  children: React.ReactNode;
};

/** Renders children only for a logged-in user; otherwise sends them to /login. */
export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: user, error, isPending, refetch } = useMe();

  const isUnauthorized = isUnauthorizedError(error);

  useEffect(() => {
    // Remember where they were going, so login can send them back there.
    if (isUnauthorized)
      router.replace(`${ROUTES.login}?next=${encodeURIComponent(pathname)}`);
  }, [isUnauthorized, pathname, router]); // add pathname here

  if (isPending) return <FullPageLoader />;

  if (isUnauthorized) return <FullPageLoader label="Redirecting to login…" />;

  // Some other problem (server down, 500...): don't pretend they're logged out.
  if (error || !user) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-4 text-center">
        <p className="text-sm text-muted-foreground">
          {getErrorMessage(error)}
        </p>
        <Button variant="outline" onClick={() => refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  return children;
}
