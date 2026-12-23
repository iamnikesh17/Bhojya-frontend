import { useCallback, useEffect, useRef } from "react";

/**
 * Wraps a function so it runs only after calls have STOPPED for `delayMs`.
 * Typing "momo" fires ONE search ("momo") instead of four ("m", "mo", "mom", "momo").
 * Lives in src/hooks/ because nothing about it is menu-specific.
 */
export function useDebouncedCallback<Args extends unknown[]>(
  callback: (...args: Args) => void,
  delayMs = 300,
) {
  // Refs = boxes that survive re-renders WITHOUT causing one.
  const callbackRef = useRef(callback);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Always call the LATEST callback (it may close over new props).
  useEffect(() => {
    callbackRef.current = callback;
  });

  // Leaving the page cancels a pending call.
  useEffect(() => () => clearTimeout(timerRef.current), []);

  return useCallback(
    (...args: Args) => {
      clearTimeout(timerRef.current); // a new call cancels the previous one...
      timerRef.current = setTimeout(
        () => callbackRef.current(...args),
        delayMs,
      ); // ...and restarts the wait
    },
    [delayMs],
  );
}
