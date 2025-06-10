"use client";
import "../globals.css";
import { Stack } from "@mui/material";
import LeftPane from "@/components/LeftPane";
import { useAuth } from "../hooks/useAuth";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import { Toaster } from "sonner";
import FullScreenOverlay from "@/components/FullScreenOverlay";
import { useAppContext } from "../hooks/useAppContext";
// import { useIntercom } from "react-use-intercom";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated, isLoading, storeRedirectPath } = useAuth();
  const [
    {
      activeCompany: { tenant_id, company_name },
      user: { full_name, id },
    },
  ] = useAppContext();
  // const { boot, shutdown, update } = useIntercom();
  // useEffect(() => {
  //   if (!!tenant_id && !!company_name && !!full_name && !!id) {
  //     // boot();
  //     update({
  //       name: full_name,
  //       userId: id,
  //       company: { companyId: tenant_id, name: company_name },
  //     });
  //   }
  //   return () => shutdown();
  // }, [tenant_id, company_name, full_name, id]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      storeRedirectPath();
      redirect("/login");
    }
  }, [isLoading, isAuthenticated]);

  return isAuthenticated && !isLoading ? (
    <>
      <LeftPane />
      <Stack position={"relative"} flex={1} sx={{ overflowX: "hidden", p: 3 }}>
        <FullScreenOverlay />
        {children}
      </Stack>
      <Toaster position="top-right" richColors />
    </>
  ) : (
    <></>
  );
}
