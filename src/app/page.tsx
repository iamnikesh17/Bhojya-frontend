"use client";

// TEMPORARY test page for Phase 1. We'll replace it later.
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";
import { isApiError } from "@/lib/api/api-error";

export default function Home() {
  const { data, error, isPending } = useQuery({
    queryKey: ["api-test", "me"],
    queryFn: ({ signal }) => api.get<{ email: string }>("/auth/me", { signal }),
  });

  if (isPending) return <p className="p-8">Calling /auth/me…</p>;

  if (error) {
    return (
      <pre className="p-8 text-sm">
        {isApiError(error)
          ? JSON.stringify(
              {
                statusCode: error.statusCode,
                code: error.code,
                message: error.message,
              },
              null,
              2,
            )
          : String(error)}
      </pre>
    );
  }

  return <pre className="p-8 text-sm">{JSON.stringify(data, null, 2)}</pre>;
}
