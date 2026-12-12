import { Suspense } from "react";

import { FullPageLoader } from "@/components/shared/full-page-loader";
import { GuestGuard } from "@/features/auth/components/guest-guard";

/** Shared layout for /login, /register and /verify: guests only, centered card. */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // GuestGuard reads ?next= with useSearchParams, so it needs a Suspense boundary.
    <Suspense fallback={<FullPageLoader />}>
      <GuestGuard>
        <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </GuestGuard>
    </Suspense>
  );
}
