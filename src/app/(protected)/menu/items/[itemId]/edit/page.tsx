import { Suspense } from "react";

import { EditItemView } from "@/features/menu/components/edit-item-view";

// The folder is named [itemId]: Next passes whatever is in that part of the URL.
// EditItemView reads it with useParams() and loads the item in the browser,
// like every other screen behind AuthGuard.
export default function EditMenuItemPage() {
  return (
    <Suspense
      fallback={<p className="text-sm text-muted-foreground">Loading…</p>}
    >
      <EditItemView />
    </Suspense>
  );
}
