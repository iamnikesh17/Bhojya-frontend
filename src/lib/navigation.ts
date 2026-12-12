/**
 * Returns `path` only if it is a safe, same-site path like "/orders?tab=1".
 * Blocks open redirects such as "?next=https://evil.com" or "?next=//evil.com".
 */
export function getSafeRedirectPath(
  path: string | null | undefined,
  fallback: string,
): string {
  if (!path) return fallback;
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\"))
    return fallback;
  return path;
}
