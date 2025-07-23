import AntSwitch from "@/components/Switch";
import { CalendarToday } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useState } from "react";
import PreferencesHeader from "../PreferencesHeader";

const PublicHolidays = () => {
  const isLoading = false;
  const [holidays] = useState([
    {
      id: 1,
      label: "New Years Day",
      date: "January 1",
      value: true,
    },
    {
      id: 2,
      label: "President's Day",
      date: "3rd Monday in January",
      value: false,
    },
    {
      id: 3,
      label: "Memorial Day",
      date: "Last Monday in May",
      value: true,
    },
    {
      id: 4,
      label: "Independence day",
      date: "July 4",
      value: false,
    },
    {
      id: 5,
      label: "Christmas Day",
      date: "December 25",
      value: true,
    },
  ]);
  return (
    <Box sx={{ maxWidth: "75%" }}>
      <PreferencesHeader type="BUSINESS_OPERATIONS" />
      {holidays?.length > 0 || isLoading ? (
        <Stack
          sx={{
            border: (theme) => `1px solid ${theme.palette.grey[400]}`,
            borderRadius: 4,
            p: 1,
            my: 2,
          }}
        >
          <Stack direction={"row"} alignItems={"flex-start"} gap={1} p={3}>
            <CalendarToday color="success" />
            <Stack>
              {isLoading ? (
                <Skeleton width={250} />
              ) : (
                <Typography variant="h6" lineHeight={1}>
                  Public Bank Holidays
                </Typography>
              )}
              {isLoading ? (
                <Skeleton width={200} />
              ) : (
                <Typography
                  variant="overline"
                  sx={{
                    color: (theme) => theme.palette.text.secondary,
                    textTransform: "none",
                  }}
                >
                  8 of 10 holidays selected as non-operational days
                </Typography>
              )}
            </Stack>
          </Stack>
          <Stack gap={1}>
            {isLoading ? (
              <Stack
                direction={"row"}
                flex={1}
                px={3}
                py={1}
                borderRadius={2}
                justifyContent={"space-between"}
                sx={{
                  "&:hover": {
                    backgroundColor: (theme) => theme.palette.primary.light,
                  },
                }}
              >
                <Stack>
                  <Skeleton width={100} />
                  <Skeleton />
                </Stack>
                <Skeleton variant="circular" width={20} />
              </Stack>
            ) : (
              <>
                {holidays?.map((holiday) => (
                  <Stack
                    key={holiday?.id}
                    direction={"row"}
                    flex={1}
                    px={3}
                    py={1}
                    borderRadius={2}
                    justifyContent={"space-between"}
                    sx={{
                      "&:hover": {
                        backgroundColor: (theme) => theme.palette.primary.light,
                      },
                    }}
                  >
                    <Stack>
                      <Typography
                        variant="body2"
                        fontWeight={600}
                        lineHeight={1}
                      >
                        {holiday?.label}
                      </Typography>
                      <Typography
                        variant="overline"
                        lineHeight={2}
                        sx={{
                          color: (theme) => theme.palette.text.secondary,
                          textTransform: "none",
                        }}
                      >
                        {holiday?.date}
                      </Typography>
                    </Stack>
                    <AntSwitch checked={holiday?.value} />
                  </Stack>
                ))}
              </>
            )}
          </Stack>
        </Stack>
      ) : (
        <Stack
          sx={{
            p: 1,
            my: 2,
            pl: 0,
          }}
        >
          No holidays available.
        </Stack>
      )}
    </Box>
  );
};

export default PublicHolidays;
