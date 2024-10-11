"use client";
import { Loader } from "@/components/Loader";
import Table from "@/components/Table";
import { Download } from "@mui/icons-material";
import {
  Box,
  Button,
  Divider,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { lightBlue } from "@mui/material/colors";
import { currency, orderDetailsMock } from "@/app/utils/mocks";
import { formatDate } from "@/components/date";
import PriceDetails from "@/components/PriceDetails";
import { useSalesOrder } from "@/app/api";

const OrderPage = () => {
  const params = useParams();
  const { data, isLoading, isError, error } = useSalesOrder(
    params.id as string
  );
  const headers = [
    {
      field: "code",
      headerName: "Item Code",
    },
    {
      field: "description",
      headerName: "Item Description",
      renderCell: ({ row }: { row: any }) => (
        <Typography
          variant="body2"
          fontWeight={500}
          textTransform={"capitalize"}
          display={"flex"}
          alignItems={"center"}
          height={"100%"}
        >
          {row.description}
        </Typography>
      ),
    },
    {
      field: "uom",
      headerStyles: { textAlign: "center" },
      headerName: "UOM",
      styles: { textAlign: "center" },
    },
    {
      field: "price",
      headerName: "Price",
      headerStyles: { textAlign: "center" },
      styles: { textAlign: "center" },
    },
    {
      field: "quantity",
      headerName: "Quantity",
      headerStyles: { textAlign: "center" },
      styles: { textAlign: "center" },
    },
    {
      field: "total",
      headerName: "Total",
      headerStyles: { textAlign: "center" },
      styles: { textAlign: "center" },
    },
  ];
  return (
    <Stack>
      {/* {isLoading && <Loader />} */}
      <Box
        sx={{ display: "flex", justifyContent: "space-between", mt: 2, mb: 4 }}
      >
        <Stack
          flex={1}
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"flex-start"}
          gap={1}
          px={5}
        >
          <Stack gap={2}>
            <Stack>
              <Typography
                variant="body2"
                sx={{ color: lightBlue[800], fontWeight: 600 }}
              >
                Sales order number
              </Typography>
              <Typography variant="body2">
                {isLoading ? (
                  <Skeleton variant="text" />
                ) : (
                  data?.data?.sales_order_number
                )}
              </Typography>
            </Stack>
            <Stack>
              <Typography
                variant="body2"
                sx={{ color: lightBlue[800], fontWeight: 600 }}
              >
                Status
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "success.main", fontWeight: 600 }}
              >
                {isLoading ? <Skeleton variant="text" /> : data?.data?.status}
              </Typography>
            </Stack>
            <Stack>
              <Typography
                variant="body2"
                sx={{ color: lightBlue[800], fontWeight: 600 }}
              >
                Date
              </Typography>
              <Box>
                {isLoading ? (
                  <Skeleton variant="text" />
                ) : (
                  formatDate(data?.data?.sales_order_date, "flex-start")
                )}
              </Box>
            </Stack>
          </Stack>

          <Stack gap={2}>
            <Stack>
              <Typography
                variant="body2"
                sx={{ color: lightBlue[800], fontWeight: 600 }}
              >
                Customer
              </Typography>

              <Typography variant="body2">
                {isLoading ? (
                  <Skeleton variant="text" />
                ) : (
                  data?.data?.customer_name
                )}
              </Typography>
            </Stack>
            <Stack>
              <Typography
                variant="body2"
                sx={{ color: lightBlue[800], fontWeight: 600 }}
              >
                Shipping Address
              </Typography>
              <Typography variant="body2" maxWidth={200}>
                {isLoading ? (
                  <Skeleton variant="text" />
                ) : (
                  data?.data?.shipping_address
                )}
              </Typography>
            </Stack>
          </Stack>
        </Stack>
      </Box>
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
      <Table
        headers={headers}
        isLoading={isLoading}
        data={data?.data?.line_items}
        isPagination={false}
      />
      {/* Price details */}
      <PriceDetails
        isLoading={isLoading}
        sub_total={data?.data?.price_details?.sub_total || "0"}
        tax={data?.data?.price_details?.tax || "0"}
        total={data?.data?.price_details?.total || "0"}
      />
    </Stack>
  );
};

export default OrderPage;
