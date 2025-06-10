"use client";
import { useEffect, useState } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { useAppContext } from "./useAppContext";
import { useLogo } from "../api";

export const useAuth = () => {
  const { data: logo, refetch: refetchLogo } = useLogo();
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
    refetchLogo();
    setIsLoading(false);
  }, []);
  useEffect(() => {
    if (logo) {
      dispatch({ type: "UPDATE_LOGO", payload: logo.data });
    }
  }, [logo]);

  return {
    isAuthenticated,
    isLoading,
    storeRedirectPath,
  };
};
