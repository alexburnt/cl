"use client";
import React, { useEffect, useState } from "react";
import { Stack } from "@mui/material";
import SettingsTabs from "@/components/Settings/SettingsTabs";
import CompanyInfo from "./companyInfo";
import DeliveryDetails from "./deliveryDetails";
import Team from "./team";

import Integrations from "./integrations";
import Profile from "./profile";
import { settingsTabs } from "@/app/utils/constants";
import LinkedChannels from "./LinkedChannels";
import { useAppContext } from "@/app/hooks/useAppContext";
const Page = () => {
  const [, dispatch] = useAppContext();
  const [selectedTab, setSelectedTab] = useState(settingsTabs[0].value);
  useEffect(() => {
    dispatch({
      type: "CLEAR_SALES_ORDER",
    });
  }, []);
  return (
    <Stack my={3} mx={6} flex={1}>
      <SettingsTabs
        selectedTab={selectedTab}
        onChange={(value) => setSelectedTab(value)}
        sx={{
          maxWidth: "90%",
          mx: "auto",
        }}
      />
      <Stack alignItems="center">
        <Stack flex={1} alignItems={"center"} mt={4} sx={{ minWidth: "80%" }}>
          {selectedTab === settingsTabs[0].value && <Profile />}
          {selectedTab === settingsTabs[1].value && <CompanyInfo />}
          {selectedTab === settingsTabs[2].value && <DeliveryDetails />}
          {selectedTab === settingsTabs[3].value && <Team />}
          {selectedTab === settingsTabs[4].value && <LinkedChannels />}

          {selectedTab === settingsTabs[5].value && <Integrations />}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Page;
