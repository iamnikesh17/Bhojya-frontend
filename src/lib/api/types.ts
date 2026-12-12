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
