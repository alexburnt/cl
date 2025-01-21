"use client";
import { useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { useAppContext } from "./useAppContext";

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [{ access_token }, dispatch] = useAppContext();
  const isAuthenticated = !!access_token;
  const { getValue: getMetaData } = useLocalStorage("metaData");
  const { getValue: getActiveCompany } = useLocalStorage("activeCompany");
  const storeRedirectPath = () => {
    const currentPath = location.pathname + location.search;
    sessionStorage.setItem("redirectPath", currentPath);
  };

  useEffect(() => {
    const metaData = getMetaData();
    const activeCompany = getActiveCompany();
    dispatch({ type: "METADATA", payload: metaData });
    dispatch({ type: "ACTIVE_COMPANY", payload: activeCompany });
    setIsLoading(false);
  }, []);

  return {
    isAuthenticated,
    isLoading,
    storeRedirectPath,
  };
};
