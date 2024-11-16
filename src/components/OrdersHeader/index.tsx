import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import StatusChip from "../StatusChip";
import { usePathname, useRouter } from "next/navigation";
import IconButton from "@mui/material/IconButton";
import { ArrowBackIosNew } from "@mui/icons-material";
import { Status } from "@/app/utils/constants";
import Box from "@mui/material/Box";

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
  const pathname = usePathname();
  const router = useRouter();
  return (
    <Stack direction={"row"} alignItems={"center"} gap={1}>
      {back && (
        <IconButton
          size="small"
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
      <Stack direction={"row"} alignItems={"center"} gap={1}>
        <Typography variant="h6">{label}</Typography>
        {!!status && <StatusChip status={status} />}
      </Stack>
      {hasDelete && (
        <Box
          component="img"
          className="cursor-pointer text-red-500"
          src="/icons/trash.png"
          sx={{ width: 18, height: 18, objectFit: "contain" }}
          onClick={handleDelete}
        />
      )}
    </Stack>
  );
};

export default OrdersHeader;
