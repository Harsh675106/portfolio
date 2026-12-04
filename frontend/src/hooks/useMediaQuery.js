import { useCallback, useSyncExternalStore } from "react";

/** Subscribes to a CSS media query and re-renders when it flips. */
export default function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

/** True on data-saver connections or very low-memory devices, where we keep things minimal. */
export function isLiteDevice() {
  if (typeof navigator === "undefined") return false;
  const saveData = navigator.connection?.saveData ?? false;
  const memory = navigator.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  return saveData || memory <= 2 || cores <= 2;
}
