"use client";
import { Stack } from "@mui/material";

export default function OrdersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Stack gap={1} p={3} flex={1} position="relative">
      {children}
    </Stack>
  );
}
