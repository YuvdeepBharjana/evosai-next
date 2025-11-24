"use client";

import { useState, useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

/**
 * Hook to ensure a value is only used on the client side
 * Prevents hydration mismatches by returning null/undefined on server
 */
export function useClientOnly<T>(value: T): T | null {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted ? value : null;
}

/**
 * Hook to get experiment day safely (client-only)
 * Prevents hydration errors by only calculating on client
 */
export function useExperimentDay(): number {
  const [day, setDay] = useState(0);
  const [mounted, setMounted] = useState(false);
  const getExperimentDay = useAppStore((state) => state.getExperimentDay);

  useEffect(() => {
    setMounted(true);
    setDay(getExperimentDay());
  }, [getExperimentDay]);

  return mounted ? day : 0;
}

