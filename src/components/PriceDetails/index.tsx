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

          <Typography variant="body1" color={"text.secondary"} flex={1}>
            {isLoading ? (
              <Skeleton variant="text" width={30} />
            ) : (
              <>
                {currency}
                {formatDecimal(Number(sub_total))}
              </>
            )}
          </Typography>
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

          <Typography variant="body1" color={"text.secondary"} flex={1}>
            {isLoading ? (
              <Skeleton variant="text" width={30} />
            ) : (
              <>
                {currency}
                {formatDecimal(Number(tax))}
              </>
            )}
          </Typography>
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

          <Typography
            variant="body1"
            sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
            flex={1}
          >
            {isLoading ? (
              <Skeleton variant="text" width={30} />
            ) : (
              <>
                {currency}
                {formatDecimal(Number(total))}
              </>
            )}
          </Typography>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PriceDetails;
