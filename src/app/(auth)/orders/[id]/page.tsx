"use client";
import { Box, Collapse, IconButton, Stack, Typography } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState, useMemo } from "react";
import PriceDetails from "@/components/PriceDetails";
import { useConfirmSalesOrder, useSalesOrder } from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import { SalesOrder } from "@/app/types";
import DocCompareToggle from "@/components/DocCompareToggle";
import OrdersHeader from "@/components/OrdersHeader";
import { useDisclosure } from "@heroui/modal";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";
import OrderDetails from "@/components/OrderDetails";
import AttachmentViewer from "@/components/AttachmentViewer";
import { Add } from "@mui/icons-material";
import SalesOrderTable from "@/components/SalesOrderTable";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import DeliveryNotes from "@/components/DeliveryNotes";
const OrderPage = () => {
  const params = useParams();
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [{ salesOrder, isSalesOrderPristine }, dispatch] = useAppContext();
  const [docCompare, setDocCompare] = useState<boolean>(true);
  const [showAddNewItem, setShowAddNewItem] = useState<boolean>(false);
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();

  // Memoize the sales order data to prevent rerendering on order ID change
  const salesOrderId = useMemo(() => params.id as string, [params.id]);
  const { data, isLoading, isFetching, isSuccess, refetch } =
    useSalesOrder(salesOrderId);

  const handleAddNewItem = () => {
    setShowAddNewItem(true);
  };
  const handleCloseAddNewItem = () => {
    setShowAddNewItem(false);
  };
  useEffect(() => {
    if (isSuccess) {
      if (
        data?.data?.status === "LOGGED" ||
        data?.data?.status === "CANCELLED"
      ) {
        setInputDetails(data?.data?.input_details);
        dispatch({ type: "SET_SALES_ORDER", payload: data?.data });
      } else if (data?.data?.status === "VALIDATION_NEEDED") {
        router.push(`/orders/${data?.data?.id}/validate`);
      } else if (data?.data?.status === "FAILED") {
        router.push(`/orders/${data?.data?.id}/failed`);
      }
    }
  }, [isSuccess, data]);
  const { mutate: confirmSalesOrder, isPending: confirmingOrder } =
    useConfirmSalesOrder();
  const handleConfirm = () => {
    confirmSalesOrder(
      { id: params.id as string, body: salesOrder },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
          dispatch({ type: "SET_SALES_ORDER_PRISTINE", payload: true });
          refetch();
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
  return (
    <>
      <OrdersHeader
        label="Order details"
        back
        hasDelete={salesOrder?.status === "LOGGED"}
        handleDelete={() => onOpen()}
      />
      <Stack>
        {!!salesOrder?.cancelled_reason && (
          <Typography
            px={4}
            color="error"
            variant="body2"
            fontWeight={300}
            mb={2}
          >
            Reason for cancellation: {salesOrder?.cancelled_reason}
          </Typography>
        )}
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
        <OrderDetails loading={isLoading} />
        {/* {!!orders?.purchaseOrderUrl && (
      <Stack direction={"row"} justifyContent={"flex-end"}>
        <Button
          variant="outlined"
          sx={{ gap: 1, textTransform: "none", mb: 2 }}
          LinkComponent="a"
          target={"_blank"}
          download
          href={orders?.purchaseOrderUrl}
        >
          Purchase Order
          <Download fontSize="small" />
        </Button>
      </Stack>
    )} */}
        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          gap={3}
          sx={{ my: 2 }}
        >
          <DocCompareToggle checked={docCompare} onChange={setDocCompare} />
          {salesOrder?.status !== "CANCELLED" && (
            <Stack direction={"row"} gap={1} alignItems={"center"}>
              <Typography variant="body2">Add Item</Typography>
              <IconButton
                size="small"
                sx={{
                  backgroundColor: (theme) => theme.palette.primary.light,
                }}
                onClick={handleAddNewItem}
              >
                <Add
                  fontSize="small"
                  sx={{ color: (theme) => theme.palette.primary.dark }}
                />
              </IconButton>
            </Stack>
          )}
        </Stack>
        <Stack direction={"row"}>
          <Box
            sx={{
              width: docCompare ? "40%" : 0,
              overflow: "hidden",
            }}
          >
            <Collapse
              in={docCompare}
              orientation="horizontal"
              classes={{ wrapperInner: "!w-full" }}
            >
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
              isLoading={isLoading || isFetching}
            />
            <DeliveryNotes />
            {/* Price details */}
            <PriceDetails isLoading={isLoading} />
            {!isSalesOrderPristine && (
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
                  Save & update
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
    </>
  );
};

export default React.memo(OrderPage);
