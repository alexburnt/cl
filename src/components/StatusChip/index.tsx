import { COLORS } from "@/app/Theme";
import { Status } from "@/app/utils/constants";
import { Stack } from "@mui/material";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";
import { Spinner } from "@heroui/spinner";
import React from "react";

const index = ({
  status,
  styles,
  noLabel,
}: {
  status: keyof typeof Status;
  styles?: any;
  noLabel?: boolean;
}) => {
  const getChipColor = (status: keyof typeof Status) => {
    const colors: Record<keyof typeof Status, string> = {
      VALIDATION_NEEDED: COLORS.ORANGE_COLOR,
      PROCESSING: COLORS.DARK_GREY,
      LOGGED: COLORS.GREEN_COLOR,
      CUSTOMER_VALIDATION_NEEDED: COLORS.ORANGE_COLOR,
      FAILED: COLORS.RED_COLOR,
      CANCELLED: COLORS.RED_COLOR,
    };
    return colors[status] || COLORS.DARK_GREY;
  };
  return (
    <Chip
      variant="outlined"
      label={
        status?.toLocaleLowerCase() === Status.PROCESSING ? (
          <Stack direction="row" alignItems="center" gap={1}>
            {Status[status]}
            <Spinner
              size="sm"
              color="default"
              classNames={{ wrapper: "w-4 h-4" }}
            />
          </Stack>
        ) : noLabel ? (
          ""
        ) : (
          Status[status]
        )
      }
      sx={{
        borderRadius: 2,
        height: 24,
        textTransform: "capitalize",
        color: getChipColor(status),
        backgroundColor: alpha(getChipColor(status), 0.1),
        borderWidth: 0,
        fontWeight: 500,
        minWidth: 140,
        ...styles,
      }}
    />
  );
};

export default index;
