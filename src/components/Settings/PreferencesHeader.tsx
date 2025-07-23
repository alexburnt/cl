import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const PreferencesHeader = ({
  type,
}: {
  type:
    | "BUSINESS_OPERATIONS"
    | "DELIVERY_DETAILS"
    | "ORDER_PREFERENCES"
    | "PERFORMANCE_REPORT";
}) => {
  const headers = {
    BUSINESS_OPERATIONS: {
      title: "Non-operational days",
      subtitle: "Select which public holidays your business will be closed",
    },
    DELIVERY_DETAILS: {
      title: "Delivery details",
      subtitle: "",
    },
    ORDER_PREFERENCES: {
      title: "Order preferences",
      subtitle: "Configure validation rules for incoming orders",
    },
    PERFORMANCE_REPORT: {
      title: "Performance report",
      subtitle: "Automate performance insights delivery to your team",
    },
  };
  return (
    <Stack>
      <Typography variant="h6">{headers[type].title}</Typography>
      <Typography
        variant="body2"
        sx={{ color: (theme) => theme.palette.text.secondary }}
      >
        {headers[type].subtitle}
      </Typography>
    </Stack>
  );
};

export default PreferencesHeader;
