"use client";
import { Box, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import CustomerUnavailable from "@/components/CustomerUnavailable";
import { useSalesOrder } from "@/app/api";
import { useParams } from "next/navigation";
import { SalesOrder } from "@/app/types";
import OrdersHeader from "@/components/OrdersHeader";
import { Status } from "@/app/utils/constants";
import AttachmentViewer from "@/components/AttachmentViewer";

const CustomerValidationPage = () => {
  const params = useParams();
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();
  const { data: order, isSuccess: orderSuccess } = useSalesOrder(
    params.id as string
  );

  useEffect(() => {
    if (orderSuccess) {
      setInputDetails(order?.data?.input_details);
    }
  }, [orderSuccess]);
  return (
    <>
      <OrdersHeader
        label="Sales order details"
        status={order?.data?.status as keyof typeof Status}
        back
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
          <AttachmentViewer
            inputDetails={inputDetails}
            docCompare={true}
            style={{ maxWidth: "50%" }}
          />
          <CustomerUnavailable
            salesOrder_id={order?.data?.id || ""}
            style={{ flex: 2 }}
          />
        </Box>
      </Stack>
    </>
  );
};

export default CustomerValidationPage;
