"use client";
import "../globals.css";
import { Stack } from "@mui/material";
import LeftPane from "@/components/LeftPane";
import { useAuth } from "../hooks/useAuth";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import { Toaster } from "sonner";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuthenticated, isLoading, storeRedirectPath } = useAuth();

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
        {children}
      </Stack>
      <Toaster position="top-right" />
    </>
  ) : (
    <></>
  );
}
