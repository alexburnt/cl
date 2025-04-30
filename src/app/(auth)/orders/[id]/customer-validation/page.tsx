"use client";
import { Box, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import CustomerUnavailable from "@/components/CustomerUnavailable";
import { useSalesOrder } from "@/app/api";
import { useParams } from "next/navigation";
import { SalesOrder } from "@/app/types";
import OrdersHeader from "@/components/OrdersHeader";
import AttachmentViewer from "@/components/AttachmentViewer";
import { useDisclosure } from "@heroui/modal";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";
import { useAppContext } from "@/app/hooks/useAppContext";

const CustomerValidationPage = () => {
  const params = useParams();
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();
  const [{ salesOrder }, dispatch] = useAppContext();
  const { data: order, isSuccess: orderSuccess } = useSalesOrder(
    params.id as string
  );
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    if (orderSuccess) {
      setInputDetails(order?.data?.input_details);
      dispatch({ type: "SET_SALES_ORDER", payload: order?.data });
    }
  }, [orderSuccess]);
  return (
    <>
      <OrdersHeader
        label="Sales Order Details"
        back
        hasDelete
        handleDelete={() => {
          onOpen();
        }}
      />
      <Stack flex={1}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
            mb: 4,
            gap: 4,
            flex: 1,
          }}
        >
          <Stack sx={{ width: "40%", overflow: "hidden" }}>
            <AttachmentViewer
              inputDetails={inputDetails}
              docCompare={true}
              createdBy={salesOrder?.created_by}
            />
          </Stack>
          <CustomerUnavailable
            salesOrder_id={salesOrder?.id || ""}
            style={{ flex: 2 }}
          />
        </Box>
      </Stack>
      <ModalDialog open={isOpen} onClose={onClose}>
        <DeleteSalesOrder
          {...{
            onClose,
            salesOrderId: salesOrder?.id || "",
          }}
        />
      </ModalDialog>
    </>
  );
};

export default CustomerValidationPage;
