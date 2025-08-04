import Card from "@mui/material/Card";
import React from "react";
import Image from "next/image";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useHelpers } from "@/app/hooks/useHelpers";
import { useAppContext } from "@/app/hooks/useAppContext";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Skeleton from "@mui/material/Skeleton";
import { COLORS } from "@/app/Theme";

interface PlanCardProps {
  planName?: string;
  planDescription?: string;
  ordersProcessed?: number;
  totalCost?: number;
  isBase?: boolean;
  discounted_price?: number;
}

const PlanCard = ({
  planName,
  planDescription,
  ordersProcessed,
  totalCost,
  isBase = false,
  discounted_price,
}: PlanCardProps) => {
  const { formatDecimal } = useHelpers();
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const formatOrderNumber = (value: number) => {
    return value?.toLocaleString();
  };

  return (
    <Card
      sx={{
        height: 128,
        borderTop: (theme) =>
          `15px solid ${isBase ? theme.palette.primary.light : "#F3F2FE"}`,
        borderRadius: 4,
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
      }}
    >
      <Stack direction="row" p={2} alignItems="center" height="100%" gap={2}>
        <Box height="100%">
          <Image
            src="/images/business.png"
            alt="Business Logo"
            width={16}
            height={16}
            style={{
              objectFit: "contain",
              margin: "4px 0",
            }}
            priority
          />
        </Box>
        <Stack sx={{ flex: 1, height: "100%" }}>
          <Stack gap={0.5} alignItems="flex-start">
            {planName ? (
              <Typography variant="body1" fontWeight={500}>
                {isBase ? "Base Plan" : "Current Plan"}
              </Typography>
            ) : (
              <Skeleton variant="text" width={120} height={24} />
            )}
            {planDescription ? (
              <Typography variant="caption" lineHeight={0.5}>
                {planDescription}
              </Typography>
            ) : (
              <Skeleton variant="text" width={180} height={16} />
            )}
            <Chip
              size="small"
              label={planName}
              sx={{ fontSize: 12, color: "#3A0BA7", fontWeight: 600, mt: 2 }}
            />
          </Stack>
        </Stack>
        <Stack flex={1} alignItems="center">
          <Typography variant="caption">
            {isBase ? "Up to" : "Orders processed this month"}
          </Typography>
          {ordersProcessed !== undefined ? (
            <Typography variant="h5" sx={{ color: "#333" }}>
              {formatOrderNumber(ordersProcessed)}
            </Typography>
          ) : (
            <Skeleton variant="text" width={80} height={32} />
          )}
          {isBase && <Typography variant="caption">orders a month</Typography>}
        </Stack>
        <Stack sx={{ flex: 1, alignItems: "flex-end" }}>
          {discounted_price && (
            <Stack direction="row" alignItems="center" gap={1}>
              <Typography
                variant="caption"
                className="line-through"
                sx={{ color: COLORS.DARK_GREY }}
              >
                {currency}
                {formatDecimal(totalCost)}
              </Typography>
              <Chip
                size="small"
                sx={{
                  backgroundColor: "#C8EAB92E",
                  color: COLORS.GREEN_COLOR,
                  fontWeight: 400,
                  fontSize: 10,
                }}
                label="Discounted"
              />
            </Stack>
          )}
          {totalCost !== undefined ? (
            <Typography
              variant="h5"
              sx={{ color: isBase ? "#333" : "#390AA7", fontWeight: 600 }}
            >
              {currency}
              {formatDecimal(discounted_price || totalCost)}
            </Typography>
          ) : (
            <Skeleton variant="text" width={80} height={32} />
          )}
        </Stack>
      </Stack>
    </Card>
  );
};

export default PlanCard;
