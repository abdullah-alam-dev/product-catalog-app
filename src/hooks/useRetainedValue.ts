"use client";

import { useState } from "react";

/**
 * Returns `value`, or the last non-null value once it becomes null. Lets a
 * modal keep rendering its content while the exit animation plays.
 */
export function useRetainedValue<T>(value: T | null | undefined): T | null {
  const [retained, setRetained] = useState<T | null>(value ?? null);
  if (value != null && value !== retained) setRetained(value);
  return value ?? retained;
}
