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
    dispatch({ type: "ACTIVE_COMPANY", payload: metaData?.user?.tenants?.[0] });
    setIsLoading(false);
  }, []);

  return {
    isAuthenticated,
    isLoading,
  };
};
