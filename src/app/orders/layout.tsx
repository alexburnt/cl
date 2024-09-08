"use client";
import { IconButton, Stack, Typography } from "@mui/material";
import LeftPane from "@/components/LeftPane";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowBack, ArrowBackIos } from "@mui/icons-material";

export default function OrdersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  return (
    <Stack gap={2} p={3}>
      <Stack direction={"row"} alignItems={"center"} gap={1}>
        {pathname !== "/orders" ? (
          <IconButton onClick={() => router.push("/orders")}>
            <ArrowBack fontSize="small" />
          </IconButton>
        ) : null}
        <Typography variant="h5">
          {pathname === "/orders"
            ? "Orders"
            : pathname === "/orders/entry"
            ? "Order Entry"
            : status === "verification needed"
            ? "Validation"
            : "Order Details"}
        </Typography>
      </Stack>
      {children}
    </Stack>
  );
}
