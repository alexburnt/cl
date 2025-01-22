import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useState } from "react";
import StatusChip from "../StatusChip";
import { useRouter, useSearchParams } from "next/navigation";
import IconButton from "@mui/material/IconButton";
import { ArrowBackIosNew, MoreVert } from "@mui/icons-material";
import { Status } from "@/app/utils/constants";
import Box from "@mui/material/Box";
import { Button } from "@nextui-org/button";
import OrderDetailsPanel from "../OrderDetailsPanel";
import Close from "@mui/icons-material/Close";
import { COLORS } from "@/app/Theme";
import { motion } from "framer-motion";
import { alpha, Tooltip } from "@mui/material";
import { useOrderVerify } from "@/app/api";
import { toast } from "sonner";

interface OrdersHeader {
  back?: boolean;
  status?: keyof typeof Status;
  label: string;
  hasDelete?: boolean;
  handleDelete?: () => void;
  customerId?: string;
  salesOrderId?: string;
  reviewed?: boolean;
  reviewed_by?: string;
  show_review_icon?: boolean;
}

const OrdersHeader = ({
  back,
  label,
  status,
  hasDelete,
  handleDelete,
  customerId,
  salesOrderId,
  reviewed,
  reviewed_by,
  show_review_icon,
}: OrdersHeader) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [panelOpen, setPanelOpen] = useState(false);
  const params = new URLSearchParams(searchParams.toString());
  const { mutate: verify, isPending: verifying } = useOrderVerify();
  const handleVerify = () => {
    if (!!salesOrderId && !reviewed)
      verify(
        { salesOrderId },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
          },
          onError: (error) => {
            toast.error(
              (error as any).display_message || (error as any).internal_message
            );
            console.error("Failed to verify sales order item", error);
          },
        }
      );
  };
  return (
    <Stack direction={"row"} alignItems={"center"} gap={1}>
      {back && (
        <IconButton
          size="small"
          onClick={() => router.push(`/orders?${params}`)}
          sx={{
            backgroundColor: (theme) => alpha(theme.palette.common.black, 0.04),
            "&:hover": {
              backgroundColor: (theme) => theme.palette.secondary.light,
            },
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
        {show_review_icon && !!salesOrderId && (
          <Tooltip title={reviewed_by ? `Reviewed by ${reviewed_by}` : ""}>
            <Button
              className={`bg-white min-w-7 w-7 min-h-7 h-7 ${
                reviewed_by ? "" : "hover:scale-110"
              }`}
              style={{ opacity: reviewed ? 0.8 : 1 }}
              size="sm"
              radius="full"
              isIconOnly
              onPress={handleVerify}
              isLoading={verifying}
            >
              <Box
                component="img"
                src={`/icons/${reviewed ? "success" : "verify"}.png`}
                sx={{ objectFit: "contain" }}
              />
            </Button>
          </Tooltip>
        )}
      </Stack>
      <Stack
        flex={1}
        direction={"row"}
        justifyContent="flex-end"
        alignItems="center"
      >
        {hasDelete && (
          <>
            <motion.div
              className="bg-primary-light max-w-full rounded-full shadow-sm flex overflow-hidden border"
              initial={{ width: 26 }}
              whileHover={{ width: 115 }}
              transition={{ duration: 0.3 }}
              style={{
                borderColor: COLORS.ORANGE_COLOR,
                height: 26,
                boxSizing: "border-box",
              }}
            >
              <motion.div whileHover="hover" className="flex-1">
                <Button
                  size="sm"
                  className="bg-white border-none w-full min-w-8 rounded-full shadow-sm"
                  onPress={handleDelete}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    gap: "4px",
                    padding: "0 4px",
                    color: COLORS.ORANGE_COLOR,
                    height: 24,
                  }}
                >
                  <Close
                    sx={{ color: COLORS.ORANGE_COLOR, width: 16, height: 16 }}
                  />
                  <motion.p
                    variants={{
                      hover: {
                        opacity: 1,
                      },
                    }}
                    initial={{ opacity: 0 }}
                    transition={{ duration: 0.1 }}
                    style={{ whiteSpace: "nowrap", margin: 0, fontSize: 14 }}
                  >
                    Cancel order
                  </motion.p>
                </Button>
              </motion.div>
            </motion.div>
            {/* <Button
              className="bg-white border opacity-50 hover:opacity:100 h-7"
              style={{
                color: COLORS.ORANGE_COLOR,
                borderColor: COLORS.ORANGE_COLOR,
              }}
              size="sm"
              radius="full"
              onClick={handleDelete}
            >
              Cancel order
              <Close fontSize="small" sx={{ width: "16px", height: "16px" }} />
            </Button> */}
          </>
        )}
        {!!customerId && (
          <Button
            className="bg-white border-none opacity-50 hover:opacity:100"
            isIconOnly
            size="sm"
            radius="full"
            onClick={() => setPanelOpen(true)}
          >
            <MoreVert />
          </Button>
        )}
      </Stack>
      {customerId && (
        <OrderDetailsPanel
          open={panelOpen}
          customerId={customerId}
          onClose={() => setPanelOpen(false)}
        />
      )}
    </Stack>
  );
};

export default OrdersHeader;
