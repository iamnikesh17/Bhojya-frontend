import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Pagination } from "@/lib/api/types";

type ItemPaginationProps = {
  page: number;
  pageSize: number;
  pagination: Pagination;
  onPageChange: (page: number) => void;
  disabled: boolean;
};

/** Uses the server's block as-is: previousPage/nextPage are null at the edges, so no maths to get wrong. */
export function ItemPagination({
  page,
  pageSize,
  pagination,
  onPageChange,
  disabled,
}: ItemPaginationProps) {
  const { previousPage, nextPage, total, count } = pagination;
  // page is 0-based (API), the text is 1-based (humans): page 0 shows "1–20".
  const from = total === 0 ? 0 : page * pageSize + 1;
  const to = from === 0 ? 0 : from + count - 1;

  return (
    <div className="flex items-center justify-between gap-4 border-t pt-3">
      <p className="text-sm text-muted-foreground">
        {total === 0 ? "No items" : `Showing ${from}–${to} of ${total}`}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || previousPage === null}
          onClick={() => previousPage !== null && onPageChange(previousPage)}
        >
          <ChevronLeftIcon aria-hidden />
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={disabled || nextPage === null}
          onClick={() => nextPage !== null && onPageChange(nextPage)}
        >
          Next
          <ChevronRightIcon aria-hidden />
        </Button>
      </div>
    </div>
  );
}
