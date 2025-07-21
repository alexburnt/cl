import Stack from "@mui/material/Stack";
import React, { useState } from "react";
import OrderEmails from "../../../components/Settings/orderEmails";
import VerticalTabs from "@/components/Settings/VerticalTabs";
import RequestWhatsApp from "@/components/Settings/RequestWhatsapp";

const LinkedChannels = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Stack direction="row" width="100%" gap={2}>
      <VerticalTabs
        value={value}
        onChange={handleChange}
        tabs={["Order emails", "WhatsApp"]}
      />

      <Stack flex={1} alignItems="center" minWidth={850} maxWidth={850}>
        {value === 0 ? <OrderEmails /> : <RequestWhatsApp />}
      </Stack>
    </Stack>
  );
};

export default LinkedChannels;
