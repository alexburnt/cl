import React from "react";
import { Stack } from "@mui/material";
import Card from "./card";
import { Integration } from "@/app/types";
import { integrationStatus } from "@/app/utils/constants";

const IntegrationCards = ({
  integrations,
  isIntegrated,
  onClick,
}: {
  integrations: Integration[];
  isIntegrated: boolean;
  onClick: (item: any) => void;
}) => {
  return (
    <Stack
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 2,
        width: 760,
      }}
    >
      {integrations?.map((item) => (
        <Card
          key={item.name}
          {...item}
          isDisabled={
            isIntegrated &&
            item.erp_connection_status !== integrationStatus.CONNECTED
          }
          onClick={onClick}
        />
      ))}
    </Stack>
  );
};

export default IntegrationCards;
