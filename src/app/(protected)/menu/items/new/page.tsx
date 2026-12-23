import { Suspense } from "react";

import { CreateItemView } from "@/features/menu/components/create-item-view";

// CreateItemView reads ?category= with useSearchParams, so it needs a Suspense boundary.
export default function NewMenuItemPage() {
  return (
    <Suspense
      fallback={<p className="text-sm text-muted-foreground">Loading…</p>}
    >
      <CreateItemView />
    </Suspense>
  );
}
