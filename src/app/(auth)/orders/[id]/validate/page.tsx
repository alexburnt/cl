"use client";
import { Add } from "@mui/icons-material";
import { Box, Collapse, IconButton, Stack, Typography } from "@mui/material";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import PriceDetails from "@/components/PriceDetails";
import { useConfirmSalesOrder, useSalesOrder } from "@/app/api";
import { Button } from "@heroui/button";
import { SalesOrder } from "@/app/types";
import { useDisclosure } from "@heroui/modal";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { toast } from "sonner";
import DocCompareToggle from "@/components/DocCompareToggle";
import OrdersHeader from "@/components/OrdersHeader";
import { Status } from "@/app/utils/constants";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";
import OrderDetails from "@/components/OrderDetails";
import AttachmentViewer from "@/components/AttachmentViewer";
import SalesOrderTable from "@/components/SalesOrderTable";
import { useAppContext } from "@/app/hooks/useAppContext";
import DeliveryNotes from "@/components/DeliveryNotes";

const VerificationPage = () => {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const [{ salesOrder, isSalesOrderPristine }, dispatch] = useAppContext();
  const queryParams = new URLSearchParams(searchParams.toString());
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [showAddNewItem, setShowAddNewItem] = useState<boolean>(false);
  const [docCompare, setDocCompare] = useState<boolean>(true);
  const {
    data: order,
    isLoading: orderLoading,
    isFetching: orderFetching,
    isSuccess: orderSuccess,
    refetch: refetchOrder,
  } = useSalesOrder(params.id as string);

  const disableConfirmButton = useMemo(
    () =>
      !orderSuccess ||
      salesOrder.line_items?.some((item) => item.validation_needed) ||
      !!salesOrder?.missingItems?.length,
    [salesOrder.line_items, orderSuccess, salesOrder?.missingItems]
  );

  const { mutate: confirmSalesOrder, isPending: confirmingOrder } =
    useConfirmSalesOrder();
  const handleConfirm = () => {
    confirmSalesOrder(
      { id: params.id as string, body: salesOrder },
      {
        onSuccess: ({ display_message }) => {
          dispatch({ type: "SET_SALES_ORDER_PRISTINE", payload: true });
          toast.success(display_message);
          refetchOrder();
        },
        onError: (error) => {
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
          console.error("Failed to update sales order item", error);
        },
      }
    );
  };
  const handleOpenAddNewItem = () => {
    setShowAddNewItem(true);
  };
  const handleCloseAddNewItem = () => {
    setShowAddNewItem(false);
  };
  useEffect(() => {
    if (orderSuccess) {
      const status = order?.data?.status;
      switch (Status[status]) {
        case Status.LOGGED:
        case Status.CANCELLED:
          router.replace(`/orders/${order?.data?.id}?${queryParams}`);
          break;
        case Status.FAILED:
          router.replace(`/orders/${order?.data?.id}/failed?${queryParams}`);
          break;
        default:
          setInputDetails(order?.data?.input_details);
          dispatch({ type: "SET_SALES_ORDER", payload: order?.data });
      }
    }
  }, [orderSuccess, order]);
  return (
    <>
      <OrdersHeader
        label="Order details"
        back
        hasDelete
        handleDelete={() => onOpen()}
      />
      {!!salesOrder?.status &&
        Status[salesOrder?.status] === Status.VALIDATION_NEEDED && (
          <Stack>
            {!!salesOrder?.erp_reason && (
              <Typography
                px={4}
                color="error"
                variant="body2"
                mb={2}
                fontWeight={300}
              >
                Message from erp: {salesOrder?.erp_reason}
              </Typography>
            )}
            <OrderDetails loading={orderLoading} />
            <Stack
              direction={"row"}
              justifyContent={"flex-end"}
              gap={3}
              sx={{ my: 2 }}
            >
              <DocCompareToggle checked={docCompare} onChange={setDocCompare} />
              <Stack direction={"row"} gap={1} alignItems={"center"}>
                <Typography variant="body2">Add Item</Typography>
                <IconButton
                  size="small"
                  sx={{
                    backgroundColor: (theme) => theme.palette.primary.light,
                  }}
                  onClick={handleOpenAddNewItem}
                >
                  <Add
                    fontSize="small"
                    sx={{ color: (theme) => theme.palette.primary.dark }}
                  />
                </IconButton>
              </Stack>
            </Stack>
            <Stack direction="row">
              <Box
                sx={{
                  width: docCompare ? "40%" : 0,
                  overflow: "hidden",
                }}
              >
                <Collapse in={docCompare} orientation="horizontal">
                  <AttachmentViewer
                    inputDetails={inputDetails}
                    docCompare={docCompare}
                    createdBy={salesOrder?.created_by}
                  />
                </Collapse>
              </Box>
              <Stack sx={{ flex: 2 }}>
                <SalesOrderTable
                  openAddNewItem={showAddNewItem}
                  onCloseAddNewItem={handleCloseAddNewItem}
                  isCompact={docCompare}
                  isLoading={orderLoading || orderFetching}
                />

                <DeliveryNotes />
                <PriceDetails isLoading={orderLoading} />
                {!disableConfirmButton && (
                  <Stack
                    direction={"row"}
                    justifyContent={"flex-end"}
                    gap={1}
                    alignItems={"center"}
                    className="shadow-md rounded-lg border border-gray-100"
                    sx={{
                      position: "sticky",
                      bottom: 0,
                      backgroundColor: "white",
                      width: "100%",
                      p: 1,
                    }}
                  >
                    <Button
                      variant="solid"
                      size="md"
                      className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
                      onPress={handleConfirm}
                      isLoading={confirmingOrder}
                    >
                      Confirm Order
                    </Button>
                  </Stack>
                )}
              </Stack>
            </Stack>
            <ModalDialog open={isOpen} onClose={onClose}>
              <DeleteSalesOrder
                {...{
                  onClose,
                  salesOrderId: salesOrder?.id || "",
                }}
              />
            </ModalDialog>
          </Stack>
        )}
    </>
  );
};

export default VerificationPage;
