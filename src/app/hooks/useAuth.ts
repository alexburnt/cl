"use client";
import { useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { useAppContext } from "./useAppContext";

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [{ access_token }, dispatch] = useAppContext();
  const isAuthenticated = !!access_token;
  const { getValue } = useLocalStorage("metaData");

  useEffect(() => {
    const metaData = getValue();
    dispatch({ type: "METADATA", payload: metaData });
    setIsLoading(false);
  }, []);

  return {
    isAuthenticated,
    isLoading,
  };
};
