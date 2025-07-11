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
        <PlansBilling
          ordersProcessed={dummyData.ordersProcessed}
          tierLimit={dummyData.tierLimit}
          currentTier={dummyData.currentTier}
          nextTier={dummyData.nextTier}
        />
      ) : null}
    </Stack>
  );
};

export default Account;
