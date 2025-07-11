import { useAppContext } from "@/app/hooks/useAppContext";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import React from "react";

interface NextTierCardProps {
  name?: string;
  orders?: number;
  price?: number;
}

const NextTierCard = ({ name, orders, price }: NextTierCardProps) => {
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
        flex: 1,
        borderRadius: 4,
        p: 2,
        border: "1px solid #FF5A5F73",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
      elevation={0}
    >
      <Typography variant="h6">Next Tier</Typography>
      <Stack
        px={2}
        py={4}
        direction="row"
        justifyContent="space-between"
        sx={{ border: "1px solid #FF5A5F73", borderRadius: 4 }}
      >
        <Stack>
          {name ? (
            <Typography
              variant="body1"
              fontWeight={600}
              sx={{ color: "#FF5A5F" }}
            >
              {name}
            </Typography>
          ) : (
            <Skeleton variant="text" width={120} height={24} />
          )}
          {orders !== undefined ? (
            <Typography variant="caption">
              Up to {formatOrderNumber(orders)} orders
            </Typography>
          ) : (
            <Skeleton variant="text" width={150} height={16} />
          )}
        </Stack>
        <Stack>
          {price !== undefined ? (
            <Typography
              variant="h6"
              sx={{ color: "#FF5A5F", lineHeight: 1.25 }}
            >
              {currency}
              {formatOrderNumber(price)}
            </Typography>
          ) : (
            <Skeleton variant="text" width={80} height={32} />
          )}
          <Typography variant="caption">/ month</Typography>
        </Stack>
      </Stack>
    </Card>
  );
};

export default NextTierCard;
