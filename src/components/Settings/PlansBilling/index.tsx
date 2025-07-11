import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import Image from "next/image";
import PlanCard from "./PlanCard";
import { useAppContext } from "@/app/hooks/useAppContext";
import UsageCard from "./UsageCard";
import NextTierCard from "./NextTierCard";

interface PlansBillingProps {
  ordersProcessed: number;
  tierLimit: number;
  nextTier: {
    name: string;
    orders: number;
    price: number;
  };
  currentTier?: {
    name: string;
    description?: string;
    orders: number;
    price: number;
  };
}

const PlansBilling: React.FC<PlansBillingProps> = ({
  ordersProcessed,
  tierLimit,
  nextTier,
  currentTier,
}) => {
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();

  return (
    <Stack flex={1} gap={4}>
      <Stack direction="row" alignItems="center" gap={1}>
        <Image
          src="/images/reason.png"
          alt="Reason Logo"
          width={16}
          height={16}
          style={{
            objectFit: "contain",
          }}
          priority
        />
        <Typography variant="body1">
          Monitor your usage and manage your subscription
        </Typography>
      </Stack>
      <PlanCard
        planDescription={currentTier?.description}
        ordersProcessed={ordersProcessed}
        totalCost={currentTier?.price}
        planName={currentTier?.name}
      />
      <Stack direction="row" gap={2} justifyContent="space-between">
        <UsageCard ordersProcessed={ordersProcessed} tierLimit={tierLimit} />
        <NextTierCard
          name={nextTier?.name}
          orders={nextTier?.orders}
          price={nextTier?.price}
        />
      </Stack>
    </Stack>
  );
};

export default PlansBilling;
