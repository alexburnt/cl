"use client";
import React, { useState } from "react";
import { Stack } from "@mui/material";
import SettingsTabs from "@/components/SettingsTabs";
import Profile from "./profile";
import CompanyInfo from "./companyInfo";
import DeliveryDetails from "./deliveryDetails";
import Team from "./team";
import OrderEmails from "./orderEmails";
import Integrations from "./integrations";
import { Integration } from "../../types";
import { settingsMock } from "@/app/utils/mocks";
import { settingsTabs } from "@/app/utils/constants";
const Page = () => {
  const [selectedTab, setSelectedTab] = useState(settingsTabs[0].value);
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
          {selectedTab === settingsTabs[0].value && (
            <Profile {...settingsMock.profile} />
          )}
          {selectedTab === settingsTabs[1].value && (
            <CompanyInfo {...settingsMock.companyInfo} />
          )}
          {selectedTab === settingsTabs[2].value && (
            <DeliveryDetails {...settingsMock.deliveryDetails} />
          )}
          {selectedTab === settingsTabs[3].value && (
            <Team {...settingsMock.team} />
          )}
          {selectedTab === settingsTabs[4].value && (
            <OrderEmails {...settingsMock.orderEmails} />
          )}
          {selectedTab === settingsTabs[5].value && (
            <Integrations
              integrations={
                settingsMock.integrations
                  .integrations as unknown as Integration[]
              }
            />
          )}
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Page;
