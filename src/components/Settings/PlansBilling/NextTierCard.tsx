import { useAppContext } from "@/app/hooks/useAppContext";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import React from "react";
import Image from "next/image";

interface NextTierCardProps {
  name?: string;
  description?: string;
  orders?: number;
  price?: number;
}

const NextTierCard = ({ name, price, description }: NextTierCardProps) => {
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
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        gap={1}
      >
        <Typography variant="body1" sx={{ color: "#FF5A5F" }}>
          Next Tier
        </Typography>
        <Image
          src="/images/next_tier.png"
          alt="Next tier Logo"
          width={18}
          height={18}
          style={{
            objectFit: "contain",
            margin: "4px 0",
          }}
          priority
        />
      </Stack>
      <Typography variant="caption" color={"text.secondary"} mb={0.5}>
        The next tier kicks in as soon as you surpass your current plan&apos;s
        order capacity.
      </Typography>
      <Stack
        p={2}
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
          {description ? (
            <Typography variant="caption">{description}</Typography>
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
          <Typography variant="caption" textAlign="right">
            a month
          </Typography>
        </Stack>
      </Stack>
    </Card>
  );
};

export default NextTierCard;
