import { env } from "@/config/env";
import { ApiError, ERROR_CODES, toApiError } from "./api-error";
import type { ApiResponse, PaginatedResponse } from "./types";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type RequestOptions = {
  method?: HttpMethod;
  body?: unknown;
  signal?: AbortSignal;
  headers?: Record<string, string>;
};

/** Reads the body safely: empty bodies (e.g. 204) and non-JSON become null. */
async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function request<TData>(
  path: string,
  { method = "GET", body, signal, headers }: RequestOptions = {},
): Promise<ApiResponse<TData>> {
  let response: Response;

  try {
    response = await fetch(`${env.NEXT_PUBLIC_API_URL}${path}`, {
      method,
      // The most important line: send/receive the httpOnly access_token cookie.
      credentials: "include",
      headers: {
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (error) {
    // Request was cancelled on purpose (TanStack Query does this): let it through.
    if (error instanceof DOMException && error.name === "AbortError")
      throw error;

    // fetch only throws when the server could not be reached at all.
    throw new ApiError({
      statusCode: 0,
      code: ERROR_CODES.NETWORK,
      message: "Can't reach the server. Check your connection and try again.",
    });
  }

  const payload = await parseBody(response);

  // fetch does NOT throw on 4xx/5xx, so we check `ok` ourselves.
  if (!response.ok) {
    throw toApiError(response.status, payload);
  }

  return payload as ApiResponse<TData>;
}

/** The single HTTP client for the whole app. */
export const api = {
  get: <TData>(
    path: string,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => request<TData>(path, { ...options, method: "GET" }),

  getPage: <TItem>(
    path: string,
    options?: Omit<RequestOptions, "method" | "body">,
  ) =>
    request<TItem[]>(path, { ...options, method: "GET" }) as Promise<
      PaginatedResponse<TItem>
    >,

  post: <TData = undefined>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => request<TData>(path, { ...options, method: "POST", body }),

  put: <TData = undefined>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => request<TData>(path, { ...options, method: "PUT", body }),

  patch: <TData = undefined>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => request<TData>(path, { ...options, method: "PATCH", body }),

  delete: <TData = undefined>(
    path: string,
    options?: Omit<RequestOptions, "method" | "body">,
  ) => request<TData>(path, { ...options, method: "DELETE" }),
};
