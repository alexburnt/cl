import Stack from "@mui/material/Stack";
import React from "react";
import PreferencesHeader from "../PreferencesHeader";
import EmailRecipients from "./EmailRecipients";
import ReportsSchedule from "./ReportsSchedule";

const Reports = () => {
  return (
    <Stack gap={2}>
      <PreferencesHeader type="PERFORMANCE_REPORT" />
      <Stack>
        <EmailRecipients />
        <ReportsSchedule />
      </Stack>
    </Stack>
  );
};

export default Reports;
