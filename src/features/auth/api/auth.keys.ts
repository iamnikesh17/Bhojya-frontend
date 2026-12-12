/**
 * Query keys for the auth feature. Building them from one object means
 * a typo can't create a second, separate cache entry by accident.
 */
export const authKeys = {
  all: ["auth"] as const,
  me: () => [...authKeys.all, "me"] as const,
};
