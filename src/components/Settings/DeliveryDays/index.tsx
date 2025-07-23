"use client";
import Stack from "@mui/material/Stack";
import React, { useState } from "react";
import Typography from "@mui/material/Typography";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import { COLORS } from "@/app/Theme";
import { SxProps } from "@mui/material";

const DeliveryDays = ({
  deliveryDays = [],
  onChange,
  sx,
}: {
  deliveryDays: string[];
  onChange: (days: string[]) => void;
  sx?: SxProps;
}) => {
  const [allDays] = useState<string[]>([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]);
  const handleChange = (day: string) => {
    if (deliveryDays.includes(day)) {
      onChange(deliveryDays.filter((d) => d !== day));
    } else {
      onChange([...deliveryDays, day]);
    }
  };
  return (
    <Stack direction="row" gap={2} alignItems="center" sx={sx}>
      <Typography variant="body2" fontWeight={600}>
        Delivery Days
      </Typography>
      <Stack direction="row" gap={1}>
        {allDays.map((day) => (
          <FormControlLabel
            key={day}
            control={
              <Checkbox
                icon={<RadioButtonUncheckedIcon fontSize="small" />}
                checkedIcon={
                  <CheckCircleIcon
                    fontSize="small"
                    sx={{ color: COLORS.GREEN_COLOR }}
                  />
                }
                checked={deliveryDays.includes(day)}
              />
            }
            label={<Typography variant="body2">{day}</Typography>}
            onChange={() => handleChange(day)}
          />
        ))}
      </Stack>
    </Stack>
  );
};

export default DeliveryDays;
