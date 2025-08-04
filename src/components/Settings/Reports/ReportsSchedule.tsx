import React, { useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Button } from "@heroui/button";
import Stack from "@mui/material/Stack";
import { useGetSchedule, useUpdateSchedule } from "@/app/apis/settings";
import { toast } from "sonner";
import Box from "@mui/material/Box";

const ReportsSchedule = () => {
  const [schedule, setSchedule] = useState<
    "NOT_REQUIRED" | "DAILY" | "WEEKLY"
  >();

  const {
    data: scheduleData,
    isFetching: schedulingDataPending,
    isSuccess: schedulingDataSuccess,
  } = useGetSchedule();
  const { mutate: updateSchedule, isPending: updatingSchedule } =
    useUpdateSchedule();

  const handleSubmit = () => {
    if (schedule)
      updateSchedule(
        { schedule },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to update reports schedule", error);
          },
        }
      );
  };

  useEffect(() => {
    if (schedulingDataSuccess)
      setSchedule(scheduleData?.data?.schedule || "NOT_REQUIRED");
  }, [schedulingDataSuccess]);

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems={"center"}
      mt={2}
    >
      <Box
        component={"img"}
        src="/images/send_schedule.png"
        alt="Reports"
        sx={{
          height: 16,
          objectFit: "contain",
          marginRight: 1,
        }}
      />
      <Typography variant="body1" fontWeight={600}>
        Send Schedule
      </Typography>
      <RadioGroup
        sx={{ justifyContent: "space-evenly", flex: 1 }}
        name="send_schedule"
        row
        value={schedule || ""}
        onChange={(e) => setSchedule(e.target.value as keyof typeof schedule)}
      >
        <FormControlLabel
          value="NOT_REQUIRED"
          control={<Radio size="small" />}
          label={<Typography variant="body2">Not Required</Typography>}
          disabled={updatingSchedule || schedulingDataPending}
        />
        <FormControlLabel
          value="DAILY"
          control={<Radio />}
          label={<Typography variant="body2">Daily</Typography>}
          disabled={updatingSchedule || schedulingDataPending}
        />
        <FormControlLabel
          value="WEEKLY"
          control={<Radio />}
          label={
            <Typography variant="body2">
              Weekly{" "}
              <Typography
                component="span"
                variant="body2"
                fontStyle="italic"
                sx={{ color: "text.secondary" }}
              >
                (Sunday&apos;s)
              </Typography>
            </Typography>
          }
          disabled={updatingSchedule || schedulingDataPending}
        />
      </RadioGroup>
      <Button
        className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20 min-w-40"
        onPress={handleSubmit}
        isDisabled={
          schedule === scheduleData?.data?.schedule || schedulingDataPending
        }
        isLoading={updatingSchedule}
      >
        Save changes
      </Button>
    </Stack>
  );
};

export default ReportsSchedule;
