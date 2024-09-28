"use client";
import React, { useState } from "react";
import { Box, SxProps } from "@mui/material";
import { Tab, Tabs } from "@nextui-org/tabs";
import { settingsTabs } from "@/app/utils/constants";

const SettingsTabs = ({
  selectedTab,
  onChange,
  sx,
}: {
  selectedTab: string;
  onChange: (value: string) => void;
  sx?: SxProps;
}) => {
  const handleChange = (newValue: any) => {
    onChange(newValue);
  };

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        ...sx,
      }}
    >
      <Tabs
        radius="full"
        classNames={{
          base: "flex-1",
          tabList: "flex-1 p-2",
          cursor: `bg-secondary-light`,
        }}
        onSelectionChange={handleChange}
        selectedKey={selectedTab}
      >
        {settingsTabs.map((tab) => (
          <Tab key={tab.value} title={tab.label} />
        ))}
      </Tabs>
    </Box>
  );
};

export default SettingsTabs;
