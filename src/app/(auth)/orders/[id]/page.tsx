"use client";
import { Box, Collapse, IconButton, Stack, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import React, { useEffect, useState, useMemo } from "react";
import PriceDetails from "@/components/PriceDetails";
import { useSalesOrder } from "@/app/api";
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

const OrderPage = () => {
  const params = useParams();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [{ salesOrder }, dispatch] = useAppContext();
  const [docCompare, setDocCompare] = useState<boolean>(true);
  const [showAddNewItem, setShowAddNewItem] = useState<boolean>(false);
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();

  // Memoize the sales order data to prevent rerendering on order ID change
  const salesOrderId = useMemo(() => params.id as string, [params.id]);
  const { data, isLoading, isFetching, isSuccess } =
    useSalesOrder(salesOrderId);

  const handleAddNewItem = () => {
    setShowAddNewItem(true);
  };
  const handleCloseAddNewItem = () => {
    setShowAddNewItem(false);
  };
  useEffect(() => {
    if (isSuccess) {
      setInputDetails(data?.data?.input_details);
      dispatch({ type: "SET_SALES_ORDER", payload: data?.data });
    }
  }, [isSuccess, data]);
  return (
    <>
      <OrdersHeader
        label="Sales Order Details"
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
              isLoading={isLoading || isFetching}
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
            {/* Price details */}
            <PriceDetails
              isLoading={isLoading}
              sub_total={salesOrder?.price_details?.sub_total || "0"}
              tax={salesOrder?.price_details?.tax || "0"}
              total={salesOrder?.price_details?.total || "0"}
            />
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
