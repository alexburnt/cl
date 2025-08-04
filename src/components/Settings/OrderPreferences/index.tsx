import React from "react";
import PreferencesHeader from "../PreferencesHeader";
import Stack from "@mui/material/Stack";
import SelectiveOrderValidation from "./SelectiveOrderValidation";
import { Divider } from "@mui/material";
import RestrictEmails from "./RestrictEmails";
import { AnimatePresence } from "framer-motion";

const OrderPreferences = () => {
  return (
    <AnimatePresence>
      <Stack gap={2}>
        <PreferencesHeader type="ORDER_PREFERENCES" />
        <SelectiveOrderValidation />
        <Divider />
        <RestrictEmails />
      </Stack>
    </AnimatePresence>
  );
};

export default OrderPreferences;
