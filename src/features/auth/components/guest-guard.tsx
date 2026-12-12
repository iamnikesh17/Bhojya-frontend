"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { FullPageLoader } from "@/components/shared/full-page-loader";
import { ROUTES } from "@/constants/routes";
import { getSafeRedirectPath } from "@/lib/navigation";

import { useMe } from "../hooks/use-me";

type GuestGuardProps = {
  children: React.ReactNode;
};

/**
 * The opposite of AuthGuard: pages for logged-OUT users only.
 * A logged-in user is sent to ?next= (if safe) or the dashboard.
 * This is also what moves the user on after a successful login.
 */
export function GuestGuard({ children }: GuestGuardProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: user, isPending } = useMe();

  const redirectTo = getSafeRedirectPath(
    searchParams.get("next"),
    ROUTES.dashboard,
  );

  useEffect(() => {
    if (user) router.replace(redirectTo);
  }, [user, redirectTo, router]);

  if (isPending) return <FullPageLoader />;
  if (user) return <FullPageLoader label="Redirecting…" />;

  // Not logged in (401), or the server is unreachable: show the page.
  // The form itself will report a network problem if they try to submit.
  return children;
}
