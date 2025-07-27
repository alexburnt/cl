import AntSwitch from "@/components/Switch";
import { CalendarToday } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";
import PreferencesHeader from "../PreferencesHeader";
import {
  useGetPublicHolidays,
  useUpdatePublicHoliday,
} from "@/app/apis/settings";
import { toast } from "sonner";

const PublicHolidays = () => {
  const [enabledHolidays, setEnabledHolidays] = useState(0);
  const {
    data: holidaysData,
    isLoading: holidaysLoading,
    isFetching: holidaysFetching,
    isSuccess: holidaysSuccess,
  } = useGetPublicHolidays();
  const { mutate: updateHoliday, isPending: updatingHoliday } =
    useUpdatePublicHoliday();
  const handleHolidayToggle = (holidayId: string) => {
    updateHoliday(
      { id: holidayId },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
        },
        onError: (error) => {
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
          console.error("Failed to update holiday", error);
        },
      }
    );
  };
  useEffect(() => {
    if (holidaysSuccess && holidaysData?.data) {
      const enabledCount = holidaysData.data.filter(
        (holiday) => holiday.enabled
      ).length;
      setEnabledHolidays(enabledCount);
    }
  }, [holidaysSuccess, holidaysFetching]);
  return (
    <Box sx={{ maxWidth: "75%" }}>
      <PreferencesHeader type="BUSINESS_OPERATIONS" />
      {holidaysLoading || !!holidaysData?.data?.length ? (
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
              {holidaysLoading ? (
                <Skeleton width={250} />
              ) : (
                <Typography variant="h6" lineHeight={1}>
                  Public Bank Holidays
                </Typography>
              )}
              {holidaysLoading ? (
                <Skeleton width={200} />
              ) : (
                <Typography
                  variant="overline"
                  sx={{
                    color: (theme) => theme.palette.text.secondary,
                    textTransform: "none",
                  }}
                >
                  {enabledHolidays} of {holidaysData?.data?.length || 0}{" "}
                  holidays selected as non-operational days
                </Typography>
              )}
            </Stack>
          </Stack>
          <Stack gap={1}>
            {holidaysLoading ? (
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
                {holidaysData?.data?.map((holiday) => (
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
                    <AntSwitch
                      checked={holiday?.enabled}
                      onChange={() => {
                        if (holiday?.id) handleHolidayToggle(holiday.id);
                      }}
                    />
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
