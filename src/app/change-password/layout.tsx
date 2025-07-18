"use client";
import React from "react";
import "../globals.css";
import { Stack } from "@mui/material";
import Image from "next/image";
import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";
import { redirect } from "next/navigation";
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
    <Stack direction="row" flex={1} p={2} overflow="hidden">
      <Stack>
        <Image
          src="/images/burnt.png"
          alt="Expanded Logo"
          width={120}
          height={60}
          style={{ objectFit: "contain" }}
          priority={true}
        />
      </Stack>
      <Stack flex={1} alignItems={"center"} justifyContent={"center"}>
        {children}
      </Stack>
      <Toaster position="top-right" richColors />
    </Stack>
  ) : null;
}
