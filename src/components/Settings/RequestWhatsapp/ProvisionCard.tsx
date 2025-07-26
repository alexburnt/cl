import { useCancelRequest } from "@/app/apis/settings";
import { COLORS } from "@/app/Theme";
import { IProvisionCard } from "@/app/types";
import { Button } from "@heroui/button";
import { WhatsApp } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import React from "react";
import { toast } from "sonner";

const ProvisionCard = ({
  icon,
  label,
  description,
  flowType,
  phoneWithCountryCode,
  enabled,
}: IProvisionCard) => {
  const { mutate: cancelRequest, isPending: cancelingRequest } =
    useCancelRequest();
  const handleCancelRequest = () => {
    cancelRequest(flowType, {
      onSuccess: ({ display_message }) => {
        toast.success(
          display_message || "Cancellation request sent successfully"
        );
      },
      onError: (error) => {
        console.error(error);
        toast.error((error as any).display_message);
      },
    });
  };
  return (
    <Stack direction={"row"} gap={5}>
      <Stack flex={1} gap={1}>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
          mb={1}
        >
          <Stack direction={"row"} alignItems="center" gap={1}>
            <Box
              component="img"
              src={icon}
              sx={{
                width: 20,
                height: 20,
                objectFit: "contain",
              }}
            />
            <Typography variant="h6" fontWeight={500}>
              {label}
            </Typography>
          </Stack>
          <Chip
            size="small"
            sx={{ backgroundColor: alpha(COLORS.GREEN_COLOR, 0.1) }}
            label={
              <Stack direction={"row"} alignItems={"center"} gap={1.5}>
                <Box
                  component="img"
                  src={"/images/activity/order_confirmed.png"}
                  sx={{
                    width: 14,
                    height: 14,
                    objectFit: "contain",
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{ color: COLORS.GREEN_COLOR }}
                >
                  Active
                </Typography>
              </Stack>
            }
          />
        </Stack>
        <Typography variant="body2" color="text.secondary" flex={1}>
          {description}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Typography variant="body1" sx={{ color: "#333" }}>
          Your provisioned number
        </Typography>
        <Stack
          direction={"row"}
          alignItems={"center"}
          sx={{
            backgroundColor: COLORS.TABLE_PILL_BACKGROUND,
            py: 1,
            px: 2,
            gap: 2,
            borderRadius: 2,
          }}
        >
          <WhatsApp color="success" />
          <Stack>
            <Typography>{phoneWithCountryCode}</Typography>
            <Typography
              variant="caption"
              sx={{ color: COLORS.GREY_TEXT, fontWeight: 300 }}
            >
              Ready to receive sales rep messages
            </Typography>
          </Stack>
        </Stack>
      </Stack>
      <Divider orientation="vertical" />
      <Stack flex={0.5} gap={1} alignItems={"center"} justifyContent={"center"}>
        <Typography variant="body2" color="text.secondary" textAlign={"center"}>
          Want to disconnect your WhatsApp number? Send us a request to cancel
          below and we will be in touch.
        </Typography>
        {enabled ? (
          <Button
            size="sm"
            className={`h-7 min-w-20 text-orange-600 bg-orange-600/10`}
            radius="full"
            isLoading={cancelingRequest}
            onPress={handleCancelRequest}
          >
            Cancel
          </Button>
        ) : (
          <Typography
            variant="body2"
            sx={{ color: COLORS.RED_COLOR, fontWeight: 600 }}
          >
            Cancellation requested
          </Typography>
        )}
      </Stack>
    </Stack>
  );
};

export default ProvisionCard;
