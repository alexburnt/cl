import { WhatsApp as MuiWhatsApp } from "@mui/icons-material";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const WhatsApp = () => {
  return (
    <Stack direction="row" alignItems="center" gap={1} py={1}>
      <MuiWhatsApp color="success" />
      <Typography variant="h6">Provisioned WhatsApp number</Typography>
    </Stack>
  );
};

export default WhatsApp;
