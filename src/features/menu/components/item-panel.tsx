"use client";

import Link from "next/link";
import { PlusIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/lib/api/api-error";
import { cn } from "@/lib/utils";

import { useItems } from "../hooks/use-items";
import { useMenuSearchParams } from "../hooks/use-menu-search-params";
import { type Category, ITEMS_PAGE_SIZE, type ItemFilters } from "../types";
import { ItemPagination } from "./item-pagination";
import { ItemRow } from "./item-row";
import { ItemToolbar } from "./item-toolbar";

type ItemPanelProps = {
  category: Category;
  canManage: boolean | undefined;
};

export function ItemPanel({ category, canManage }: ItemPanelProps) {
  const { page, query, availability, setPage, setQuery, setAvailability } =
    useMenuSearchParams();
  const showControls = canManage !== false;

  // URL values -> API filters. The URL speaks "available"; the API speaks isAvailable=true.
  const filters: ItemFilters = {
    page,
    take: ITEMS_PAGE_SIZE,
    query,
    isAvailable:
      availability === "all" ? undefined : availability === "available",
  };

  const itemsQuery = useItems(category.id, filters);
  const isFiltered = query !== "" || availability !== "all";

  function renderBody() {
    // isPending = nothing cached yet (first visit). Later pages use the placeholder instead.
    if (itemsQuery.isPending)
      return (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Loading items…
        </p>
      );

    if (itemsQuery.isError) {
      return (
        <p className="py-8 text-center text-sm text-muted-foreground">
          {getErrorMessage(itemsQuery.error)}
        </p>
      );
    }

    const { items, pagination } = itemsQuery.data;

    if (items.length === 0) {
      // Past the last page (e.g. after deleting its only item): offer the way back.
      if (page > 1) {
        return (
          <div className="py-8 text-center text-sm text-muted-foreground">
            <p className="mb-3">Nothing on this page.</p>
            <Button variant="outline" size="sm" onClick={() => setPage(1)}>
              Go to first page
            </Button>
          </div>
        );
      }
      return (
        <p className="py-8 text-center text-sm text-muted-foreground">
          {isFiltered
            ? "No items match your search."
            : "No items in this category yet."}
        </p>
      );
    }

    return (
      <>
        {/* Fading (not hiding) the OLD page while the new one loads: the user sees something is happening. */}
        <ul
          className={cn(
            "divide-y transition-opacity",
            itemsQuery.isPlaceholderData && "opacity-60",
          )}
        >
          {items.map((item) => (
            <ItemRow key={item.id} item={item} showEdit={showControls} />
          ))}
        </ul>
        <ItemPagination
          page={page}
          pageSize={ITEMS_PAGE_SIZE}
          pagination={pagination}
          onPageChange={setPage}
          disabled={itemsQuery.isPlaceholderData}
        />
      </>
    );
  }

  return (
    <section className="space-y-4 rounded-lg border p-4 md:p-6">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold">{category.name}</h2>
          {!category.isActive && (
            <p className="text-sm text-muted-foreground">
              Hidden from customers
            </p>
          )}
        </div>
        {showControls && (
          <Button asChild size="sm">
            {/* The new-item page needs to know WHICH category: pass it in the URL. */}
            <Link href={`${ROUTES.menuItemNew}?category=${category.id}`}>
              <PlusIcon aria-hidden />
              New item
            </Link>
          </Button>
        )}
      </div>

      <ItemToolbar
        query={query}
        onQueryChange={setQuery}
        availability={availability}
        onAvailabilityChange={setAvailability}
      />

      {renderBody()}
    </section>
  );
}
