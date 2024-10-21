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
    <div className="relative inline-flex">
      <Chip
        variant="outlined"
        label={Status[status]}
        sx={{
          borderRadius: 1.5,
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
      {status?.toLocaleLowerCase() === Status.PROCESSING ? (
        <span className="absolute flex h-2 w-2 top-0 right-0 -mt-1 -mr-1">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-500"></span>
        </span>
      ) : null}
    </div>
  );
};

export default index;
