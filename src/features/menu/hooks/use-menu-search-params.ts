"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export type AvailabilityFilter = "all" | "available" | "unavailable";

/** The URL is TEXT from the outside world: never trust it. A bad ?page=abc just means page 1. */
function parsePage(raw: string | null) {
  const page = Number(raw);
  return Number.isInteger(page) && page >= 1 ? page : 1;
}

function parseAvailability(raw: string | null): AvailabilityFilter {
  if (raw === "true") return "available";
  if (raw === "false") return "unavailable";
  return "all";
}

/**
 * The menu screen's "where am I" lives in the URL:
 *   /menu?category=abc&page=2&query=momo&available=true
 * Refresh keeps it, Back works, and you can share the link.
 */
export function useMenuSearchParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categoryId = searchParams.get("category");
  const page = parsePage(searchParams.get("page"));
  const query = searchParams.get("query") ?? "";
  const availability = parseAvailability(searchParams.get("available"));

  /**
   * One writer for every change. `null` or "" removes a param, keeping URLs short
   * (no "?page=1&query="). push = a Back-button step; replace = no step.
   */
  function update(
    changes: Record<string, string | null>,
    mode: "push" | "replace" = "push",
  ) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "") params.delete(key);
      else params.set(key, value);
    }
    const queryString = params.toString();
    const url = queryString ? `${pathname}?${queryString}` : pathname;
    router[mode](url, { scroll: false });
  }

  return {
    categoryId,
    page,
    query,
    availability,

    // A new category starts clean: page 1, no search. (The availability filter stays: it's a preference.)
    setCategoryId: (id: string) =>
      update({ category: id, page: null, query: null }),

    setPage: (nextPage: number) =>
      update({ page: nextPage === 1 ? null : String(nextPage) }),

    // replace: typing "momo" should not leave 4 Back-button steps behind.
    // Any filter change goes back to page 1: page 5 of the OLD results means nothing now.
    setQuery: (nextQuery: string) =>
      update({ query: nextQuery.trim(), page: null }, "replace"),

    setAvailability: (next: AvailabilityFilter) =>
      update({
        available: next === "all" ? null : String(next === "available"),
        page: null,
      }),
  };
}
