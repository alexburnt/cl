import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import PlanCard from "./PlanCard";
import UsageCard from "./UsageCard";
import NextTierCard from "./NextTierCard";
import { usePlansBilling } from "@/app/apis/settings";
import { IPlansBilling } from "@/app/types";

const PlansBilling = () => {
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
        planDescription={tierData?.base_tier?.description}
        ordersProcessed={tierData?.orders_processed}
        totalCost={tierData?.base_tier?.price}
        planName={tierData?.base_tier?.name}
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
        planDescription={tierData?.current_tier?.description}
        ordersProcessed={tierData?.orders_processed}
        totalCost={tierData?.current_tier?.price}
        planName={tierData?.current_tier?.name}
        discounted_price={tierData?.current_tier?.discounted_price}
      />
      <Stack direction="row" gap={2} justifyContent="space-between">
        <UsageCard
          ordersProcessed={tierData?.orders_processed}
          tierLimit={tierData?.tier_limit}
          percentageProcessed={tierData?.percentage_processed}
        />
        <NextTierCard
          name={tierData?.next_tier?.name}
          orders={tierData?.next_tier?.orders}
          price={tierData?.next_tier?.price}
          description={tierData?.next_tier?.description}
        />
      </Stack>
    </Stack>
  );
};

export default PlansBilling;
