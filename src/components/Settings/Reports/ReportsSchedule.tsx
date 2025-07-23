import React, { use, useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { Button } from "@heroui/button";
import Stack from "@mui/material/Stack";
import { useGetSchedule, useUpdateSchedule } from "@/app/apis/settings";
import { toast } from "sonner";

const ReportsSchedule = () => {
  const [schedule, setSchedule] = useState<
    "not_required" | "daily" | "weekly"
  >();

  const { mutate: updateSchedule, isPending: updatingSchedule } =
    useUpdateSchedule();

  const handleSubmit = () => {
    if (schedule)
      updateSchedule(
        { data: { schedule } },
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
    setSchedule("not_required");
  }, []);

  return (
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems={"center"}
      mt={2}
    >
      <Typography variant="body1" fontWeight={600}>
        Send Schedule
      </Typography>
      <RadioGroup
        sx={{ justifyContent: "space-evenly", flex: 1 }}
        name="send_schedule"
        defaultValue="daily"
        row
        value={schedule}
        onChange={(e) => setSchedule(e.target.value as typeof schedule)}
      >
        <FormControlLabel
          value="not_required"
          control={<Radio size="small" />}
          label={<Typography variant="body2">Not Required</Typography>}
        />
        <FormControlLabel
          value="daily"
          control={<Radio />}
          label={<Typography variant="body2">Daily</Typography>}
        />
        <FormControlLabel
          value="weekly"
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
        />
      </RadioGroup>
      <Button
        className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
        onPress={handleSubmit}
        isDisabled={schedule === "not_required"}
        isLoading={updatingSchedule}
      >
        Save changes
      </Button>
    </Stack>
  );
};

export default ReportsSchedule;
