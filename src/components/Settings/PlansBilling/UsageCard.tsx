import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import React from "react";
import Image from "next/image";

interface UsageCardProps {
  ordersProcessed?: number;
  tierLimit?: number;
}

const UsageCard = ({ ordersProcessed, tierLimit }: UsageCardProps) => {
  const formatOrderNumber = (value: number) => {
    return value?.toLocaleString();
  };

  const ordersProcessedPercent =
    ordersProcessed !== undefined && tierLimit !== undefined
      ? (ordersProcessed / tierLimit) * 100
      : 0;

  return (
    <Card
      sx={{ flex: 1, borderRadius: 4, p: 2, border: "1px solid #DCCCFF" }}
      elevation={0}
    >
      <Stack gap={2}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          gap={1}
        >
          <Typography variant="body1" fontWeight={500}>
            Usage
          </Typography>
          <Image
            src="/images/usage.png"
            alt="Usage Logo"
            width={16}
            height={16}
            style={{
              objectFit: "contain",
              margin: "4px 0",
            }}
            priority
          />
        </Stack>
        <Stack>
          <Stack direction="row" justifyContent="space-between" gap={3}>
            <Typography variant="caption">Tier Capacity</Typography>

            <Typography
              variant="caption"
              sx={{ marginRight: 1, fontWeight: 600 }}
            >
              {ordersProcessed !== undefined && tierLimit !== undefined
                ? `${Math.round(ordersProcessedPercent)}%`
                : ""}
            </Typography>
          </Stack>
          <Box
            sx={{
              width: "100%",
              height: 18,
              backgroundColor: "#E0E0E0",
              borderRadius: 4,
              position: "relative",
            }}
          >
            <Box
              sx={{
                width: `${ordersProcessedPercent}%`,
                height: "100%",
                background: "linear-gradient(90deg, #DCCCFF 0%, #3100A3 100%)",
                borderRadius: 4,
              }}
            />
          </Box>
        </Stack>

        <Stack direction="row" justifyContent="space-between" gap={3}>
          <Stack
            sx={{
              backgroundColor: "#F3F2FE",
              p: 1,
              borderRadius: 2,
              flex: 1,
            }}
            alignItems={"center"}
            gap={0.25}
          >
            {ordersProcessed !== undefined ? (
              <Typography variant="h6">
                {formatOrderNumber(ordersProcessed)}
              </Typography>
            ) : (
              <Skeleton variant="text" width={80} height={32} />
            )}
            <Typography variant="caption">Orders Processed</Typography>
          </Stack>
          <Stack
            sx={{
              backgroundColor: "#F3F2FE",
              p: 1,
              borderRadius: 2,
              flex: 1,
            }}
            alignItems={"center"}
            gap={0.25}
          >
            {tierLimit !== undefined ? (
              <Typography variant="h6">
                {formatOrderNumber(tierLimit)}
              </Typography>
            ) : (
              <Skeleton variant="text" width={80} height={32} />
            )}
            <Typography variant="caption">Tier Limit</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Card>
  );
};

export default UsageCard;
