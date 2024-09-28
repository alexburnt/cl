"use client";
import { IconButton, Stack, Typography } from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { ArrowBackIosNew } from "@mui/icons-material";

export default function OrdersLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <Stack gap={2} p={3} flex={1}>
      <Stack direction={"row"} alignItems={"center"} gap={1}>
        {pathname !== "/orders" && pathname !== "/orders/entry" && (
          <IconButton
            size="medium"
            onClick={() => router.push("/orders")}
            sx={{
              backgroundColor: (theme) => theme.palette.secondary.light,
            }}
          >
            <ArrowBackIosNew
              sx={{
                color: (theme) => theme.palette.primary.dark,
                fontSize: 14,
              }}
            />
          </IconButton>
        )}
        <Typography variant="h6">
          {pathname === "/orders"
            ? "Sales orders"
            : pathname === "/orders/entry"
            ? ""
            : pathname.includes("validate")
            ? "Order validation"
            : "Sales order details"}
        </Typography>
      </Stack>
      {children}
    </Stack>
  );
}
