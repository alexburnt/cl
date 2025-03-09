"use client";
import { Stack } from "@mui/material";
import { IntercomProvider } from "react-use-intercom";

export default function OrdersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <IntercomProvider appId={process.env.NEXT_PUBLIC_INTERCOM_APP_ID || ""}>
      <Stack gap={1} p={3} flex={1}>
        {children}
      </Stack>
    </IntercomProvider>
  );
}
