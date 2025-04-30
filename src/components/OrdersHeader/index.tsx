import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import StatusChip from "../StatusChip";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import IconButton from "@mui/material/IconButton";
import { ArrowBackIosNew, MoreVert } from "@mui/icons-material";
import Box from "@mui/material/Box";
import { Button } from "@heroui/button";
import { AvatarGroup } from "@heroui/avatar";
import OrderDetailsPanel from "../OrderDetailsPanel";
import Close from "@mui/icons-material/Close";
import { COLORS } from "@/app/Theme";
import { motion } from "framer-motion";
import { Tooltip, alpha } from "@mui/material";
import { useOrderVerify } from "@/app/api";
import { toast } from "sonner";
import { User } from "@/app/types";
import { useAppContext } from "@/app/hooks/useAppContext";
import Avatar from "../Avatar";
import { usePresence } from "@/app/hooks/usePresence";
import MultiOrderTabs from "../MultiOrderTabs";
import { ModalDialog } from "../Modals/ModalDialog";
import UnsavedChanges from "../Modals/UnsavedChanges";
import { useDisclosure } from "@heroui/modal";

interface OrdersHeader {
  back?: boolean;
  label: string;
  hasDelete?: boolean;
  handleDelete?: () => void;
}

const OrdersHeader = ({
  back,
  label,
  hasDelete,
  handleDelete,
}: OrdersHeader) => {
  const router = useRouter();
  const URLparams = useParams();
  const searchParams = useSearchParams();
  const [panelOpen, setPanelOpen] = useState(false);
  const [
    {
      activeCompany: { tenant_id },
      salesOrder,
      isSalesOrderPristine,
    },
    dispatch,
  ] = useAppContext();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const params = new URLSearchParams(searchParams.toString());
  const { mutate: verify, isPending: verifying } = useOrderVerify();
  const [userAvatars, setUserAvatars] = useState<any[]>([]);
  const { addUserPresence, removeUserPresence, getSnapshot } = usePresence({
    tenantId: tenant_id,
    salesOrderId: (URLparams?.id as string) || "",
  });

  const handleVerify = () => {
    if (!!salesOrder?.id && !salesOrder?.reviewed)
      verify(
        { salesOrderId: salesOrder?.id },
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
  const handleBack = () => {
    router.push(`/orders?${params}`);
  };

  const handleDiscardChanges = () => {
    dispatch({ type: "CLEAR_SALES_ORDER" });
    handleBack();
  };
  useEffect(() => {
    if (URLparams?.id) {
      addUserPresence();
      const unsubscribe = getSnapshot(setUserAvatars);
      return () => {
        unsubscribe?.();
        if (URLparams?.id) {
          removeUserPresence();
        }
      };
    }
  }, [URLparams?.id]);

  useEffect(() => {
    // Listen for beforeunload event to handle tab closure or page navigation
    const handleBeforeUnload = () => {
      removeUserPresence();
    };

    // Clean up presence when the component is unmounted or tab is closed
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Cleanup when the component is unmounted (page navigation)
    return () => {
      removeUserPresence();
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  return (
    <>
      <Stack>
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          {back && (
            <IconButton
              size="small"
              onClick={isSalesOrderPristine ? handleDiscardChanges : onOpen}
              sx={{
                backgroundColor: (theme) =>
                  alpha(theme.palette.common.black, 0.04),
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
            {!!salesOrder?.status && <StatusChip status={salesOrder?.status} />}
            {salesOrder?.show_review_icon && !!salesOrder?.id && (
              <Tooltip
                title={
                  salesOrder?.reviewed_by
                    ? `Reviewed by ${salesOrder?.reviewed_by}`
                    : ""
                }
              >
                <Button
                  className={`bg-white min-w-7 w-7 min-h-7 h-7 ${
                    salesOrder?.reviewed_by
                      ? ""
                      : "hover:scale-110 hover:shadow-md"
                  }`}
                  style={{ opacity: salesOrder?.reviewed ? 0.8 : 1 }}
                  size="sm"
                  radius="full"
                  isIconOnly
                  onPress={handleVerify}
                  isLoading={verifying}
                >
                  <Box
                    component="img"
                    src={`/icons/${
                      salesOrder?.reviewed ? "success" : "verify"
                    }.png`}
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
            gap={1}
          >
            <AvatarGroup isBordered size="sm">
              {userAvatars.map((user: User) => (
                <Avatar key={user.id} fullName={user.full_name} />
              ))}
            </AvatarGroup>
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
                        sx={{
                          color: COLORS.ORANGE_COLOR,
                          width: 16,
                          height: 16,
                        }}
                      />
                      <motion.p
                        variants={{
                          hover: {
                            opacity: 1,
                          },
                        }}
                        initial={{ opacity: 0 }}
                        transition={{ duration: 0.1 }}
                        style={{
                          whiteSpace: "nowrap",
                          margin: 0,
                          fontSize: 14,
                        }}
                      >
                        Cancel Order
                      </motion.p>
                    </Button>
                  </motion.div>
                </motion.div>
              </>
            )}
            {!!salesOrder?.status && (
              <Button
                className="bg-white border-none opacity-50 hover:opacity:100"
                isIconOnly
                size="sm"
                radius="full"
                onPress={() => setPanelOpen(true)}
              >
                <MoreVert />
              </Button>
            )}
          </Stack>
          {!!salesOrder?.status && (
            <OrderDetailsPanel
              open={panelOpen}
              onClose={() => setPanelOpen(false)}
            />
          )}
        </Stack>
        <MultiOrderTabs data={salesOrder?.siblings} />
      </Stack>
      <ModalDialog
        open={isOpen}
        onClose={onClose}
        classNames={{ wrapper: "z-[1201]" }}
      >
        <UnsavedChanges onAction={handleDiscardChanges} />
      </ModalDialog>
    </>
  );
};

export default OrdersHeader;
