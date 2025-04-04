import React from "react";
import { Avatar as HeroAvatar } from "@heroui/avatar";
import { Tooltip } from "@mui/material";

interface AvatarProps {
  fullName: string;
}

function generatePastelColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  // Generate background (medium shades)
  const hue = hash % 360;
  const background = `hsl(${hue}, 65%, 75%)`;

  // Generate contrasting text color
  const textColor = hue > 40 && hue < 200 ? "#000000" : "#FFFFFF";

  return { background, textColor };
}

const Avatar = ({ fullName }: AvatarProps) => {
  const initials = fullName
    .split(" ")
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  const { background, textColor } = generatePastelColor(fullName);

  return (
    <Tooltip title={fullName} arrow>
      <HeroAvatar
        isBordered
        className="w-7 h-7 text-tiny"
        name={initials}
        style={
          {
            "--tw-ring-color": "#008000",
            backgroundColor: background,
            color: textColor,
          } as React.CSSProperties
        }
      />
    </Tooltip>
  );
};

export default Avatar;
