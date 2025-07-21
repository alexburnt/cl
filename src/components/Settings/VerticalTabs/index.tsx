import React from "react";
import { Tabs, Tab } from "@mui/material";

interface VerticalTabsProps {
  tabs: string[];
  value: number;
  onChange: (event: React.SyntheticEvent, newValue: number) => void;
  styles?: React.CSSProperties;
}

const VerticalTabs: React.FC<VerticalTabsProps> = ({
  tabs,
  value,
  onChange,
  styles = {},
}) => {
  return (
    <Tabs
      orientation="vertical"
      value={value}
      onChange={onChange}
      textColor="inherit"
      TabIndicatorProps={{ style: { display: "none" } }}
      sx={{
        width: 200,
        ...styles,
      }}
    >
      {tabs.map((label, index) => (
        <Tab
          label={label}
          key={label}
          style={{
            minWidth: 135,
            width: "100%",
            textTransform: "none",
            alignItems: "flex-start",
            fontSize: 18,
            paddingBottom: 0,
            fontWeight: value === index ? 400 : 300,
            textDecoration: value === index ? "underline" : "none",
            textUnderlineOffset: "8px",
            transition: "font-weight 0.1s linear",
          }}
          disableRipple
        />
      ))}
    </Tabs>
  );
};

export default VerticalTabs;
