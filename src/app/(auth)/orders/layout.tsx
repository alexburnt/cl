"use client";
import { Stack } from "@mui/material";

export default function OrdersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Stack gap={2} p={3} flex={1}>
      {children}
    </Stack>
  );
}
