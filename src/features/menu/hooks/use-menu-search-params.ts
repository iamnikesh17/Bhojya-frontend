"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

/**
 * The menu screen keeps its "where am I" state in the URL: /menu?category=abc
 * Why the URL and not useState or Zustand?
 *   - refresh keeps you on the same category
 *   - the browser Back button works
 *   - you can send someone the link
 * Step 3 adds page, search and the availability filter here too.
 */
export function useMenuSearchParams() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const categoryId = searchParams.get("category"); // string | null

  function setCategoryId(nextCategoryId: string) {
    // Copy the current params, change one, keep the rest.
    const params = new URLSearchParams(searchParams.toString());
    params.set("category", nextCategoryId);
    params.delete("page"); // a new category starts at page 1
    // push (not replace): each category you click becomes a Back-button step.
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  return { categoryId, setCategoryId };
}
