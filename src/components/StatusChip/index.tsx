import { COLORS } from "@/app/Theme";
import { Status } from "@/app/utils/constants";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";
import React from "react";

const index = ({ status }: { status: keyof typeof Status }) => {
  const getChipColor = (status: keyof typeof Status) => {
    const colors: Record<keyof typeof Status, string> = {
      VALIDATION_NEEDED: COLORS.RED_COLOR,
      PROCESSING: COLORS.DARK_GREY,
      LOGGED: COLORS.GREEN_COLOR,
      CUSTOMER_VALIDATION_NEEDED: COLORS.RED_COLOR,
    };
    return colors[status] || COLORS.DARK_GREY;
  };
  return (
    <Chip
      variant="outlined"
      label={Status[status]}
      sx={{
        borderRadius: 2,
        height: 27,
        textTransform: "capitalize",
        color: getChipColor(status),
        borderColor: getChipColor(status),
        backgroundColor: alpha(getChipColor(status), 0.1),
        borderWidth: 0.5,
        fontWeight: 500,
        minWidth: 100,
      }}
    />
  );
};

export default index;
