"use client";

import { useCallback } from "react";

export const useLocalStorage = (key: string) => {
  const getValue = useCallback(() => {
    const isLocalStorageAvailable =
      typeof window !== "undefined" && window.localStorage;

    const storedValue = isLocalStorageAvailable
      ? localStorage.getItem(key)
      : null;

    return storedValue ? JSON.parse(storedValue) : {};
  }, [key]);

  return { getValue };
};
