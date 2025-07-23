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
} from "@mui/material";
import DeliveryDays from "@/components/Settings/DeliveryDays";
import { deliveryTimeOptions } from "@/app/utils/constants";
import { COLORS } from "@/app/Theme";
import { useCompany, useUpdateDeliveryDetails } from "@/app/api";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import { useAppContext } from "@/app/hooks/useAppContext";

const DeliveryDetails = () => {
  const { data, isSuccess } = useCompany();
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const { mutate: updateDeliveryDetails } = useUpdateDeliveryDetails();
  const [cutOffTime, setCutOffTime] = useState("");
  const [minimumOrderValue, setMinimumOrderValue] = useState("");
  const [deliveryDays, setDeliveryDays] = useState<string[]>([]);
  const [isDirty, setIsDirty] = useState(false);
  const handleSubmit = () => {
    updateDeliveryDetails(
      {
        minimum_order_amount: minimumOrderValue,
        order_cutoff_time: cutOffTime,
        delivery_days: deliveryDays,
      },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
        },
        onError: (error) => {
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
          console.error("Failed to update delivery details", error);
        },
      }
    );
  };
  useEffect(() => {
    const props = data?.data?.delivery_details;
    setIsDirty(
      cutOffTime !== props?.order_cutoff_time ||
        minimumOrderValue !== props?.minimum_order_amount ||
        deliveryDays !== props?.delivery_days
    );
  }, [cutOffTime, minimumOrderValue, deliveryDays]);
  useEffect(() => {
    if (isSuccess) {
      const delivery = data?.data?.delivery_details;
      setCutOffTime(delivery?.order_cutoff_time || "");
      setMinimumOrderValue(delivery?.minimum_order_amount || "");
      setDeliveryDays(delivery?.delivery_days || []);
    }
  }, [isSuccess]);
  return (
    <Stack flex={1} gap={2}>
      <Typography variant="h6">Delivery details</Typography>
      <Stack direction="row" alignItems="center" spacing={2}>
        <Typography variant="body2" fontWeight={600} sx={{ minWidth: 200 }}>
          Order Cut Off Time
        </Typography>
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
        <Typography variant="body2" fontWeight={600} sx={{ minWidth: 200 }}>
          Minimum Order Value
        </Typography>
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
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        my={2}
      >
        <Button
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          onPress={handleSubmit}
          isDisabled={!isDirty}
        >
          Save Changes
        </Button>
      </Stack>
      <Divider />
    </Stack>
  );
};

export default DeliveryDetails;
