import { Suspense } from "react";

import { MenuWorkspace } from "@/features/menu/components/menu-workspace";

export default function MenuPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Menu</h1>
        <p className="text-muted-foreground">
          Categories and items for your restaurant.
        </p>
      </div>

      {/*
        MenuWorkspace reads the URL with useSearchParams(). Next.js requires a
        <Suspense> around that, or `pnpm build` fails ("useSearchParams() should be
        wrapped in a suspense boundary"): the URL's ?query isn't known at build time.
      */}
      <Suspense
        fallback={<p className="text-sm text-muted-foreground">Loading…</p>}
      >
        <MenuWorkspace />
      </Suspense>
    </section>
  );
}
