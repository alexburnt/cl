import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import PlanCard from "./PlanCard";
import UsageCard from "./UsageCard";
import NextTierCard from "./NextTierCard";
import { usePlansBilling } from "@/app/apis/settings";
import { IPlansBilling } from "@/app/types";

interface PlansBillingProps {
  ordersProcessed?: number;
  tierLimit?: number;
  baseTier?: {
    name: string;
    description?: string;
    orders: number;
    price: number;
  };
  nextTier?: {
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
  baseTier,
}) => {
  const { data, isSuccess } = usePlansBilling();
  const [tierData, setTierData] = useState<IPlansBilling>();

  useEffect(() => {
    if (isSuccess && data) {
      setTierData(data?.data);
    }
  }, [isSuccess, data]);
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
        planDescription={tierData?.baseTier?.description}
        ordersProcessed={tierData?.ordersProcessed}
        totalCost={tierData?.baseTier?.price}
        planName={tierData?.baseTier?.name}
        isBase
      />
      <div
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, #FFFFFF 0%, #874FFF 50%, #FFFFFF 100%)",
        }}
      />
      <PlanCard
        planDescription={tierData?.currentTier?.description}
        ordersProcessed={tierData?.ordersProcessed}
        totalCost={tierData?.currentTier?.price}
        planName={tierData?.currentTier?.name}
      />
      <Stack direction="row" gap={2} justifyContent="space-between">
        <UsageCard
          ordersProcessed={tierData?.ordersProcessed}
          tierLimit={tierData?.tierLimit}
        />
        <NextTierCard
          name={tierData?.nextTier?.name}
          orders={tierData?.nextTier?.orders}
          price={tierData?.nextTier?.price}
        />
      </Stack>
    </Stack>
  );
};

export default PlansBilling;
