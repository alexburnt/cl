import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import StatusChip from "../StatusChip";
import { useRouter, useSearchParams } from "next/navigation";
import IconButton from "@mui/material/IconButton";
import { ArrowBackIosNew } from "@mui/icons-material";
import { Status } from "@/app/utils/constants";
import Box from "@mui/material/Box";
import { Button } from "@nextui-org/button";

interface OrdersHeader {
  back?: boolean;
  status?: keyof typeof Status;
  label: string;
  hasDelete?: boolean;
  handleDelete?: () => void;
}

const OrdersHeader = ({
  back,
  label,
  status,
  hasDelete,
  handleDelete,
}: OrdersHeader) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  return (
    <Stack direction={"row"} alignItems={"center"} gap={1}>
      {back && (
        <IconButton
          size="small"
          onClick={() => router.push(`/orders?${params}`)}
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
      <Stack direction={"row"} alignItems={"center"} gap={1}>
        <Typography variant="h6">{label}</Typography>
        {!!status && <StatusChip status={status} />}
      </Stack>
      {hasDelete && (
        <Stack flex={1} direction={"row"} justifyContent="flex-end">
          <Button
            className="bg-white border-none opacity-50 hover:opacity:100"
            isIconOnly
            size="sm"
            radius="full"
            onClick={handleDelete}
          >
            <Box
              component="img"
              className="cursor-pointer text-red-500"
              src="/icons/trash.png"
              sx={{ width: 18, height: 18, objectFit: "contain" }}
            />
          </Button>
        </Stack>
      )}
    </Stack>
  );
};

export default OrdersHeader;
