import { useCustomerHistory } from "@/app/api";
import { COLORS } from "@/app/Theme";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { Fragment, useEffect } from "react";
import { Loader } from "../Loader";

const History = ({
  customerId,
  salesOrderId,
  open,
}: {
  customerId: string;
  salesOrderId: string;
  open: boolean;
}) => {
  const {
    data: history,
    isLoading: historyLoading,
    refetch: historyRefetch,
  } = useCustomerHistory({ salesOrderId, customerId });
  useEffect(() => {
    if (customerId && open) historyRefetch();
  }, [customerId, open]);
  return (
    <Stack overflow="hidden">
      {historyLoading && <Loader />}
      <Typography
        variant="body1"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, fontSize: 18 }}
      >
        Order history
      </Typography>
      <Typography
        variant="body2"
        lineHeight={1}
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, opacity: 0.55, mb: 3 }}
      >
        (Last 5 orders)
      </Typography>
      {/* history */}
      <Stack gap={2} px={1} sx={{ overflowY: "scroll" }}>
        {history?.data.map((order, index) => (
          <Fragment key={order.id}>
            <Stack gap={1}>
              <Typography
                variant="body2"
                sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
              >
                {order.sales_order_date}
              </Typography>
              {order?.line_items?.map((item) => (
                <Stack gap={0.5} key={order.id + item.item_id}>
                  <Typography whiteSpace="normal" variant="body2">
                    {item.description}
                  </Typography>
                  <Stack direction="row" alignItems="center" gap={4}>
                    <Typography
                      variant="caption"
                      lineHeight={1.15}
                      sx={{ color: COLORS.DARK_GREY }}
                    >
                      {item.code}
                    </Typography>
                    <Typography
                      variant="caption"
                      lineHeight={1.15}
                      sx={{ color: COLORS.DARK_GREY }}
                    >
                      Qt: {item.quantity}
                    </Typography>
                  </Stack>
                </Stack>
              ))}
            </Stack>
            {index < history?.data?.length - 1 && <Divider />}
          </Fragment>
        ))}
      </Stack>
    </Stack>
  );
};

export default History;
