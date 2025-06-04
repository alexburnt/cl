"use client";
import { Add } from "@mui/icons-material";
import { Box, Collapse, IconButton, Stack, Typography } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import PriceDetails from "@/components/PriceDetails";
import { useConfirmSalesOrder, useSalesOrder } from "@/app/api";
import { Button } from "@heroui/button";
import { SalesOrder } from "@/app/types";
import { useDisclosure } from "@heroui/modal";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { toast } from "sonner";
import { useAppContext } from "@/app/hooks/useAppContext";
import DocCompareToggle from "@/components/DocCompareToggle";
import OrdersHeader from "@/components/OrdersHeader";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";
import OrderDetails from "@/components/OrderDetails";
import AttachmentViewer from "@/components/AttachmentViewer";
import SalesOrderTable from "@/components/SalesOrderTable";

const VerificationPage = () => {
  const router = useRouter();
  const params = useParams();
  const [{ salesOrder, isSalesOrderPristine }, dispatch] = useAppContext();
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
  } = useSalesOrder(params.id as string);
  const { mutate: confirmSalesOrder, isPending: confirmingOrder } =
    useConfirmSalesOrder();

  const handleConfirm = () => {
    confirmSalesOrder(
      { id: params.id as string, body: salesOrder },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
          isSalesOrderPristine
            ? router.push("/")
            : dispatch({ type: "SET_SALES_ORDER_PRISTINE", payload: true });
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
  const handleAddNewItem = () => {
    setShowAddNewItem(true);
  };
  const handleCloseAddNewItem = () => {
    setShowAddNewItem(false);
  };
  useEffect(() => {
    if (orderSuccess) {
      setInputDetails(order?.data?.input_details);
      dispatch({ type: "SET_SALES_ORDER", payload: order?.data });
    }
  }, [orderSuccess]);
  return (
    <>
      <OrdersHeader
        label="Order details"
        back
        hasDelete
        handleDelete={() => onOpen()}
      />
      <Stack>
        {!!salesOrder?.failure_reason && (
          <Typography
            px={4}
            color="error"
            variant="body2"
            mb={2}
            fontWeight={300}
          >
            Reason for failure: {salesOrder?.failure_reason}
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
              sx={{ backgroundColor: (theme) => theme.palette.primary.light }}
              onClick={handleAddNewItem}
            >
              <Add
                fontSize="small"
                sx={{ color: (theme) => theme.palette.primary.dark }}
              />
            </IconButton>
          </Stack>
        </Stack>
        <Stack direction={"row"}>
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
            {!!salesOrder?.delivery_notes && (
              <Typography
                variant="body2"
                fontStyle="italic"
                sx={{ mt: 2, color: (theme) => theme.palette.success.main }}
              >
                Delivery Notes: {salesOrder?.delivery_notes}
              </Typography>
            )}
            <PriceDetails isLoading={orderLoading} />

            {orderLoading || orderFetching ? null : salesOrder?.line_items
                ?.length && salesOrder?.line_items?.length > 0 ? (
              !isSalesOrderPristine ? (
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
                    isDisabled={orderLoading || !salesOrder?.validated}
                  >
                    Confirm
                  </Button>
                </Stack>
              ) : null
            ) : (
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
                  isDisabled={orderLoading || !salesOrder?.validated}
                >
                  Reprocess order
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

export default VerificationPage;
