import Stack from "@mui/material/Stack";
import React, { useState } from "react";
// import VerticalTabs from "@/components/Settings/VerticalTabs";
// import Reports from "@/components/Settings/Reports";
// import DeliveryDetails from "@/components/Settings/deliveryDetails";
// import OrderPreferences from "@/components/Settings/OrderPreferences";
// import PublicHolidays from "@/components/Settings/PublicHolidays";

const Preferences = () => {
  const [activeTab, setActiveTab] = useState(0);
  // handle tab change
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };
  const tabs = [
    "Delivery details",
    "Business operations",
    "Order preferences",
    "Reports",
  ];
  return (
    <Stack
      direction="row"
      width="100%"
      gap={4}
      justifyContent={"space-between"}
    >
      {/* <VerticalTabs value={activeTab} onChange={handleTabChange} tabs={tabs} />
      <Stack flex={1} width={800}>
        {activeTab === 0 ? (
          <DeliveryDetails />
        ) : activeTab === 1 ? (
          <PublicHolidays />
        ) : activeTab === 2 ? (
          <OrderPreferences />
        ) : activeTab === 3 ? (
          <Reports />
        ) : null}
      </Stack> */}
    </Stack>
  );
};

export default Preferences;
