import { SalesOrder } from "@/app/types";
import Box from "@mui/material/Box";
import lightBlue from "@mui/material/colors/lightBlue";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import { formatDate } from "../date";
import { useAppContext } from "@/app/hooks/useAppContext";

interface OrderDetails {
  loading: boolean;
}

const OrderDetails = ({ loading }: OrderDetails) => {
  const [{ salesOrder }] = useAppContext();
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
      <Stack
        flex={1}
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"flex-start"}
        gap={1}
        px={4}
      >
        {/* customer */}
        <Stack gap={1}>
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Customer
            </Typography>
            <Typography variant="body2" minHeight={20}>
              {loading ? (
                <Skeleton variant="text" />
              ) : (
                salesOrder?.customer_name || "-"
              )}
            </Typography>
            <Typography variant="body2" minHeight={20}>
              {salesOrder?.customer_email?.[0]}
            </Typography>
            <Typography variant="body2" minHeight={20}>
              {salesOrder?.customer_phone?.[0]}
            </Typography>
          </Stack>
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Account Number
            </Typography>
            <Typography variant="body2">
              {loading ? (
                <Skeleton variant="text" />
              ) : (
                salesOrder?.customer_account_number || "-"
              )}
            </Typography>
          </Stack>
        </Stack>
        {/* Order and delivery dates */}
        <Stack gap={1} height="100%" justifyContent="space-between">
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Order Date
            </Typography>
            <Box>
              {loading ? (
                <Skeleton variant="text" />
              ) : (
                formatDate(salesOrder?.sales_order_date, "flex-start") || "-"
              )}
            </Box>
          </Stack>
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Delivery Date
            </Typography>
            <Typography variant="body2">
              {loading ? (
                <Skeleton variant="text" />
              ) : (
                salesOrder?.delivery_date || "-"
              )}
            </Typography>
          </Stack>
        </Stack>
        {/* Sales order number and account number */}
        <Stack gap={1} height="100%" justifyContent="space-between">
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Sales Order Number
            </Typography>
            <Typography variant="body2">
              {loading ? (
                <Skeleton variant="text" />
              ) : (
                salesOrder?.sales_order_number || "-"
              )}
            </Typography>
          </Stack>
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Purchase Order Number
            </Typography>
            <Typography variant="body2">
              {loading ? (
                <Skeleton variant="text" />
              ) : (
                salesOrder?.purchase_order_number || "-"
              )}
            </Typography>
          </Stack>
        </Stack>

        {/* shipping address */}
        <Stack gap={2}>
          <Stack>
            <Typography
              variant="body2"
              sx={{ color: lightBlue[800], fontWeight: 600 }}
            >
              Shipping Address
            </Typography>
            <Typography variant="body2" maxWidth={200}>
              {loading ? (
                <Skeleton variant="text" width={200} />
              ) : (
                salesOrder?.shipping_address || "-"
              )}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
};

export default OrderDetails;
