import FormControlLabel from "@mui/material/FormControlLabel";
import React from "react";
import Switch from "../Switch";

const DocCompareToggle = ({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (isChecked: boolean) => void;
}) => {
  return (
    <FormControlLabel
      sx={{
        mr: 0,
        gap: 1,
        "& .MuiTypography-root": {
          fontSize: 14,
        },
      }}
      labelPlacement="start"
      control={<Switch checked={checked} onChange={() => onChange(!checked)} />}
      label="Doc Compare"
    />
  );
};

export default DocCompareToggle;
