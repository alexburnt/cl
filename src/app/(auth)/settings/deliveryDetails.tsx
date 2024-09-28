"use client";
import React, { useEffect, useState } from "react";
import {
  Stack,
  Typography,
  FormControl,
  TextField,
  Select,
  MenuItem,
  Divider,
  Button,
} from "@mui/material";
import DeliveryDays from "@/components/DeliveryDays";
import { deliveryTimeOptions } from "@/app/utils/constants";
import { currency } from "@/app/utils/mocks";
import { COLORS } from "@/app/Theme";
type DeliveryDetailsProps = {
  minimumOrderValue: string;
  cutOffTime: string;
  deliveryDays: string[];
};

const DeliveryDetails = (props: DeliveryDetailsProps) => {
  const [cutOffTime, setCutOffTime] = useState(props.cutOffTime);
  const [minimumOrderValue, setMinimumOrderValue] = useState(
    props.minimumOrderValue
  );
  const [deliveryDays, setDeliveryDays] = useState(props.deliveryDays);
  const [isDirty, setIsDirty] = useState(false);
  const handleSubmit = () => {
    console.log({
      order_cut_off: cutOffTime,
      minimum_order_value: minimumOrderValue,
      delivery_days: deliveryDays,
    });
  };
  useEffect(() => {
    setIsDirty(
      cutOffTime !== props.cutOffTime ||
        minimumOrderValue !== props.minimumOrderValue ||
        deliveryDays !== props.deliveryDays
    );
  }, [cutOffTime, minimumOrderValue, deliveryDays]);
  return (
    <Stack width={"100%"} gap={2}>
      <Typography variant="h6">Delivery details</Typography>
      <Stack direction="row" alignItems="center" spacing={2}>
        <Typography sx={{ minWidth: 200 }}>Order cut off time</Typography>
        <FormControl size="small" variant="outlined" sx={{ minWidth: 180 }}>
          <Select
            size="small"
            labelId="cutoff-time-label"
            id="cutoff-time"
            value={cutOffTime}
            onChange={(e) => setCutOffTime(e.target.value)}
          >
            {deliveryTimeOptions.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>

      <Stack direction="row" alignItems="center" spacing={2}>
        <Typography sx={{ minWidth: 200 }}>Minimum order value</Typography>
        <TextField
          size="small"
          variant="outlined"
          sx={{ maxWidth: 180 }}
          value={minimumOrderValue}
          onChange={(e) => setMinimumOrderValue(e.target.value)}
          InputProps={{
            startAdornment: (
              <Typography sx={{ mr: 1, color: COLORS.DARK_GREY }}>
                {currency}
              </Typography>
            ),
          }}
        />
      </Stack>

      <DeliveryDays
        sx={{ my: 2 }}
        deliveryDays={deliveryDays}
        onChange={(days) => setDeliveryDays(days)}
      />
      <Divider />
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        my={2}
      >
        <Button
          variant="contained"
          sx={{ minWidth: 120 }}
          onClick={handleSubmit}
          disabled={!isDirty}
        >
          Save changes
        </Button>
      </Stack>
    </Stack>
  );
};

export default DeliveryDetails;
