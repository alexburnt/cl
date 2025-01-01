import { useAppContext } from "@/app/hooks/useAppContext";
import { useHelpers } from "@/app/hooks/useHelpers";
import { COLORS } from "@/app/Theme";
import Divider from "@mui/material/Divider";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const PriceDetails = ({
  sub_total,
  tax,
  total,
  isLoading,
}: {
  sub_total: string;
  tax: string;
  total: string;
  isLoading: boolean;
}) => {
  const { formatDecimal } = useHelpers();
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  return (
    <Stack alignItems={"flex-end"} gap={1} py={4}>
      <Stack gap={1}>
        <Stack direction={"row"} gap={4}>
          <Typography
            variant="body1"
            textAlign={"right"}
            color={"text.secondary"}
            minWidth={64}
          >
            Subtotal:
          </Typography>

          <Stack
            direction="row"
            alignItems="center"
            flex={1}
            sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
          >
            {currency}
            <Typography
              variant="body1"
              color={"text.secondary"}
              flex={1}
              sx={{ textAlign: "right" }}
            >
              {isLoading ? (
                <Skeleton variant="text" width={30} />
              ) : (
                formatDecimal(Number(sub_total))
              )}
            </Typography>
          </Stack>
        </Stack>
        <Stack direction={"row"} gap={4}>
          <Typography
            variant="body1"
            textAlign={"right"}
            color={"text.secondary"}
            minWidth={64}
          >
            Tax:
          </Typography>

          <Stack
            direction="row"
            alignItems="center"
            flex={1}
            sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
          >
            {currency}
            <Typography
              variant="body1"
              color={"text.secondary"}
              flex={1}
              sx={{ textAlign: "right" }}
            >
              {isLoading ? (
                <Skeleton variant="text" width={30} />
              ) : (
                formatDecimal(Number(tax))
              )}
            </Typography>
          </Stack>
        </Stack>
        <Divider />
        <Stack direction={"row"} gap={4}>
          <Typography
            variant="body1"
            textAlign={"right"}
            sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
            minWidth={64}
          >
            Total:
          </Typography>
          <Stack
            direction="row"
            alignItems="center"
            flex={1}
            sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
          >
            {currency}
            <Typography
              variant="body1"
              sx={{ color: COLORS.LIGHT_BLUE_COLOR, textAlign: "right" }}
              flex={1}
            >
              {isLoading ? (
                <Skeleton variant="text" width={30} />
              ) : (
                formatDecimal(Number(total))
              )}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PriceDetails;
