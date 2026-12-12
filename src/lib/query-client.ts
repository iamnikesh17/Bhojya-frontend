import { QueryClient, isServer } from "@tanstack/react-query";
import { isApiError } from "./api/api-error";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Data counts as "fresh" for 1 minute: no refetch during that time.
        staleTime: 60 * 1000,
        // Don't retry 4xx errors (401, 403, 404...): asking again won't fix them.
        retry: (failureCount, error) => {
          if (
            isApiError(error) &&
            error.statusCode >= 400 &&
            error.statusCode < 500
          ) {
            return false;
          }
          return failureCount < 2;
        },
      },
      mutations: {
        // Never auto-retry writes (you don't want to register twice).
        retry: false,
      },
    },
  });
}

let browserQueryClient: QueryClient | undefined;

/**
 * Server: always a new client (never share data between different users).
 * Browser: create once and reuse it for the life of the tab.
 */
export function getQueryClient() {
  if (isServer) return makeQueryClient();
  if (!browserQueryClient) browserQueryClient = makeQueryClient();
  return browserQueryClient;
}
