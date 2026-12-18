/** Every successful response from the Bhojya API looks like this. */
export type ApiResponse<TData = undefined> = {
  message: string;
  data: TData;
};

/** Every error response from the Bhojya API looks like this. */
export type ApiErrorBody = {
  statusCode: number;
  message: string | string[];
  error: string;
  meta?: unknown;
};

export type Pagination = {
  previousPage: number | null;
  nextPage: number | null;
  total: number; // rows matching the filters, across all pages
  count: number; // rows on THIS page
};

export type PaginatedResponse<TItem> = ApiResponse<TItem[]> & {
  pagination: Pagination;
};
