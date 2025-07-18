import VerticalTabs from "@/components/Settings/VerticalTabs";
import Stack from "@mui/material/Stack";
import React, { useState } from "react";
import Profile from "../../../components/Settings/Profile/profile";
import PlansBilling from "@/components/Settings/PlansBilling";

const dummyData = {
  ordersProcessed: 2400,
  tierLimit: 2500,
  currentTier: {
    name: "Pro",
    description: "For small teams and startups",
    orders: 2500,
    price: 29,
  },
  nextTier: {
    name: "Business",
    orders: 5000,
    price: 49,
  },
  baseTier: {
    name: "Starter",
    description: "For individuals and freelancers",
    orders: 1000,
    price: 0,
  },
};

const Account = () => {
  const [activeTab, setActiveTab] = useState(0);
  // handle tab change
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
  const tabs = ["Profile", "Plans & Billing"];
  return (
    <Stack direction="row" width="100%" gap={4}>
      <VerticalTabs
        value={activeTab}
        onChange={handleTabChange}
        tabs={tabs}
        styles={{ flex: 0.2 }}
      />
      {activeTab === 0 ? (
        <Profile />
      ) : activeTab === 1 ? (
        <PlansBilling />
      ) : null}
    </Stack>
  );
};

export default Account;
