"use client";
import EmailValidation from "@/components/EmailValidation";
import NewPassword from "@/components/NewPassword";
import OTPVerification from "@/components/OTPVerification";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import React, { useState } from "react";
import { COLORS } from "../Theme";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(0);
  const [tabs] = useState(["Verify Email", "Enter Code", "New Password"]);
  return (
    <>
      <Stack direction="row" justifyContent="center">
        <Tabs
          value={activeTab}
          onChange={(event, newValue) => {
            setActiveTab(newValue);
          }}
          aria-label="three tabs for reset password"
          TabIndicatorProps={{ style: { display: "none" } }}
          sx={{ "& .MuiTabs-flexContainer": { gap: 3 } }}
        >
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              label={tab}
              iconPosition="start"
              icon={
                <Box
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    backgroundColor: (theme) =>
                      activeTab === index
                        ? COLORS.GREEN_COLOR
                        : theme.palette.primary.dark,
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                  }}
                >
                  {index + 1}
                </Box>
              }
              sx={{
                color: (theme) => theme.palette.text.primary,
                textTransform: "none",
                minHeight: 48,
                py: 0,
                "&.Mui-selected": {
                  color: (theme) => theme.palette.text.primary,
                },
                cursor: "pointer",
              }}
              disableRipple
            />
          ))}
        </Tabs>
      </Stack>
      <Stack
        flex={1}
        justifyContent={"flex-start"}
        minWidth={"70%"}
        mx="auto"
        pt={16}
      >
        {activeTab === 0 ? (
          <EmailValidation onSuccess={() => setActiveTab(1)} />
        ) : activeTab === 1 ? (
          <OTPVerification isResetFlow onSuccess={() => setActiveTab(2)} />
        ) : (
          <NewPassword
            isResetFlow
            onSuccess={() => {
              router.push("/login");
            }}
          />
        )}
      </Stack>
    </>
  );
};

export default Page;
