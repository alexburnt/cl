import React, { useState } from "react";
import PreferencesHeader from "../PreferencesHeader";
import Box from "@mui/material/Box";
import Switch from "@/components/Switch";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SelectiveOrderValidation from "./SelectiveOrderValidation";
import { Divider } from "@mui/material";
import RestrictEmails from "./RestrictEmails";
import { COLORS } from "@/app/Theme";

const OrderPreferences = () => {
  const [validateAll, setValidateAll] = useState(false);
  return (
    <Stack gap={2}>
      <PreferencesHeader type="ORDER_PREFERENCES" />
      <Stack>
        <Box
          display="flex"
          alignItems={"center"}
          justifyContent={"space-between"}
          className="bg-zinc-100 p-2 rounded-md"
        >
          <Box display="flex" alignItems={"center"} gap={2}>
            <Box
              component="img"
              src={"/images/validation.png"}
              sx={{ objectFit: "contain", height: 16, width: 16 }}
            />
            <Typography>Validate All Orders</Typography>
          </Box>
          <Switch
            checked={validateAll}
            onChange={(e) => setValidateAll((prev) => !prev)}
          />
        </Box>
        {validateAll && (
          <Typography
            textAlign={"right"}
            fontWeight={300}
            sx={{ color: COLORS.GREEN_COLOR }}
          >
            All orders are currently being validated
          </Typography>
        )}
      </Stack>
      <SelectiveOrderValidation blocked={validateAll} />
      <Divider />
      <RestrictEmails />
    </Stack>
  );
};

export default OrderPreferences;
