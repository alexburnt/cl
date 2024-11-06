"use client";
import { Box, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import AudioViewer from "@/components/AudioViewer";
import CustomerUnavailable from "@/components/CustomerUnavailable";
import TextViewer from "@/components/TextViewer";
import PDFViewer from "@/components/PDFViewer";
import { useSalesOrder } from "@/app/api";
import { useParams } from "next/navigation";
import { SalesOrder } from "@/app/types";
import OrdersHeader from "@/components/OrdersHeader";
import { Status } from "@/app/utils/constants";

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
          <Stack
            sx={{
              flex: 1.5,
              backgroundColor: (theme) => theme.palette.grey[100],
              borderRadius: 3,
              p: 4,
              height: "100%",
            }}
          >
            {inputDetails?.type === "PDF" && (
              <PDFViewer url={inputDetails?.file} />
            )}
            {inputDetails?.type === "TEXT" && (
              <TextViewer inputDetails={inputDetails} />
            )}
            {inputDetails?.type === "AUDIO" && (
              <AudioViewer
                url={inputDetails?.file}
                text={inputDetails?.text || ""}
              />
            )}
          </Stack>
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
