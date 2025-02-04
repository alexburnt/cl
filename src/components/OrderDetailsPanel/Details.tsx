import React from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";
import { SalesOrder } from "@/app/types";

const Details = ({ order }: { order?: SalesOrder }) => {
  return (
    <Stack overflow="hidden">
      <Typography
        variant="body1"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, fontSize: 18 }}
      >
        Order details
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, my: 1 }}
      >
        Customer
      </Typography>
      <Stack sx={{ overflowY: "scroll" }}>
        {/* customer details */}
        <Stack gap={0.5}>
          <Typography
            variant="body2"
            sx={{ color: (theme) => theme.palette.text.primary }}
          >
            {order?.customer_name}
          </Typography>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {order?.customer_email?.[0]}
          </Typography>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {order?.customer_phone?.[0]}
          </Typography>
        </Stack>
        <Stack gap={0.5} my={3}>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            Account number
          </Typography>

          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {order?.customer_account_number}
          </Typography>
        </Stack>
        <hr />
        {/* shipping address */}
        <Stack gap={0.5} my={3}>
          <Typography variant="body2" sx={{ color: COLORS.LIGHT_BLUE_COLOR }}>
            Shipping address
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: COLORS.DARK_GREY, whiteSpace: "normal" }}
            maxWidth={200}
          >
            {order?.shipping_address}
          </Typography>
        </Stack>
        <hr />
        <Stack gap={1.5} my={3}>
          <Typography variant="body2" sx={{ color: COLORS.LIGHT_BLUE_COLOR }}>
            Delivery details
          </Typography>

          <Stack gap={0.5}>
            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              Order date
            </Typography>

            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              {order?.sales_order_date?.split(" ")?.[0]}
            </Typography>
          </Stack>
          <Stack gap={0.5}>
            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              Delivery date
            </Typography>

            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              {order?.delivery_date}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Details;
