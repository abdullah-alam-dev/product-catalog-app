"use client";

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

function readStorage<T>(key: string, fallback: T, validate?: (value: unknown) => value is T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

/**
 * React state persisted to localStorage.
 *
 * The server render (and the first client render) always use `fallback` so the
 * static HTML hydrates without mismatches; the stored value is loaded right
 * after mount. `hydrated` tells callers when the real value is available.
 * Changes made in other tabs are synced through the `storage` event.
 */
export function useLocalStorage<T>(
  key: string,
  fallback: T,
  validate?: (value: unknown) => value is T,
): [T, Dispatch<SetStateAction<T>>, boolean] {
  const [value, setValue] = useState<T>(fallback);
  const [hydrated, setHydrated] = useState(false);
  const fallbackRef = useRef(fallback);
  const validateRef = useRef(validate);

  useEffect(() => {
    setValue(readStorage(key, fallbackRef.current, validateRef.current));
    setHydrated(true);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === key) {
        setValue(readStorage(key, fallbackRef.current, validateRef.current));
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be full or disabled (private browsing); the app keeps working in memory.
    }
  }, [key, value, hydrated]);

  return [value, setValue, hydrated];
}
