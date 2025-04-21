import { Button } from "@heroui/button";
import { Box, Divider, Typography } from "@mui/material";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import React, { useState } from "react";
import OrderEmails from "./orderEmails";
import SalesTeam from "./SalesTeam";
import { COLORS } from "@/app/Theme";
import { WhatsApp } from "@mui/icons-material";

const LinkedChannels = () => {
  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Stack direction="row" width="100%">
      <Tabs
        orientation="vertical"
        value={value}
        onChange={handleChange}
        textColor="inherit"
        TabIndicatorProps={{ style: { display: "none" } }}
      >
        {["Order emails", "WhatsApp"].map((v, i) => (
          <Tab
            label={v}
            key={v}
            style={{
              minWidth: 135,
              textTransform: "none",
              fontSize: 18,
              paddingBottom: 0,
              fontWeight: value === i ? 400 : 300,
              textDecoration: value === i ? "underline" : "none",
              textUnderlineOffset: "8px",
              transition: "font-weight 0.1s ease",
            }}
          />
        ))}
      </Tabs>
      <Stack flex={1} alignItems="center">
        {value === 0 ? (
          <Box sx={{ width: "90%", ml: 8 }}>
            <OrderEmails />
          </Box>
        ) : (
          //   <>
          //     <RequestWhatsApp />
          //     <Typography
          //       variant="h6"
          //       fontWeight={300}
          //       fontSize={18}
          //       maxWidth={427}
          //       textAlign={"center"}
          //     >
          //       You currently have no provisioned WhatsApp number. To request one,
          //       please contact the Burnt team by clicking the request button.
          //     </Typography>
          //     <Button
          //       size="lg"
          //       className="bg-primary-dark text-white text-md my-4"
          //     >
          //       Request
          //     </Button>
          //   </>
          <Stack gap={4}>
            <Stack>
              <Typography variant="h6">Forward-to Number</Typography>
              <Typography variant="body2" sx={{ color: COLORS.GREY_TEXT }}>
                The number designated for forwarded orders from sales reps.
              </Typography>
              <Stack direction="row" alignItems="center" mt={3}>
                <WhatsApp color="success" />
                <Typography flex={1} mx={2}>
                  +44 9003434222
                </Typography>
                <Button size="md" className="bg-primary-dark text-white">
                  Request change
                </Button>
              </Stack>
            </Stack>
            <Divider />
            <SalesTeam />
          </Stack>
        )}
      </Stack>
    </Stack>
  );
};

export default LinkedChannels;
