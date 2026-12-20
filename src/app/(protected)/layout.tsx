import { Suspense } from "react";
import { cookies } from "next/headers";

import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { FullPageLoader } from "@/components/shared/full-page-loader";
import { AuthGuard } from "@/features/auth/components/auth-guard";

/**
 * Next 16 (Cache Components) prerenders as much as it can at BUILD time.
 * cookies() is per-request data, so it must sit inside <Suspense>: Next builds
 * the fallback ahead of time and streams the real shell in once the cookie is read.
 */
export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <Suspense fallback={<FullPageLoader />}>
        <SidebarShell>{children}</SidebarShell>
      </Suspense>
    </AuthGuard>
  );
}

/**
 * shadcn's sidebar saves open/collapsed in the `sidebar_state` cookie. Reading it
 * on the server renders the page in the right shape: no "open, then snap shut" flash.
 */
async function SidebarShell({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";

  return (
    // Newer shadcn no longer puts a TooltipProvider inside SidebarProvider,
    // and the collapsed-sidebar tooltips need one above them.
    <TooltipProvider delayDuration={0}>
      <SidebarProvider defaultOpen={defaultOpen}>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
            {/* Also works with Ctrl+B / Cmd+B. */}
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <span className="text-sm text-muted-foreground">Bhojya</span>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 p-4 md:p-6">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
