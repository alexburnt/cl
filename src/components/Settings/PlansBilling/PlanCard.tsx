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

interface PlanCardProps {
  planName?: string;
  planDescription?: string;
  ordersProcessed?: number;
  totalCost?: number;
}

const PlanCard = ({
  planName,
  planDescription,
  ordersProcessed,
  totalCost,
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
      sx={{ height: 128, borderTop: "15px solid #F3F2FE", borderRadius: 4 }}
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
                {planName}
              </Typography>
            ) : (
              <Skeleton variant="text" width={120} height={24} />
            )}
            {planDescription ? (
              <Typography variant="caption">{planDescription}</Typography>
            ) : (
              <Skeleton variant="text" width={180} height={16} />
            )}
            <Chip
              size="small"
              label="Current Plan"
              sx={{ fontSize: 12, color: "#3A0BA7", fontWeight: 600 }}
            />
          </Stack>
        </Stack>
        <Stack flex={1} alignItems="center">
          <Typography variant="caption">Orders processed this month</Typography>
          {ordersProcessed !== undefined ? (
            <Typography variant="h5" sx={{ color: "#333" }}>
              {formatOrderNumber(ordersProcessed)}
            </Typography>
          ) : (
            <Skeleton variant="text" width={80} height={32} />
          )}
        </Stack>
        <Stack sx={{ flex: 1, alignItems: "flex-end" }}>
          {totalCost !== undefined ? (
            <Typography variant="h5" sx={{ color: "#390AA7", fontWeight: 600 }}>
              {currency}
              {formatDecimal(totalCost)}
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
