import React from "react";
import { Avatar as HeroAvatar } from "@heroui/avatar";
import { Tooltip } from "@mui/material";

interface AvatarProps {
  fullName: string;
  classNames?: string;
}
const getHashOfString = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    // tslint:disable-next-line: no-bitwise
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  hash = Math.abs(hash);
  return hash;
};

const normalizeHash = (hash: number, min: number, max: number) => {
  return Math.floor((hash % (max - min)) + min);
};
const getRange = (value: number, range: number) => {
  return [Math.max(0, value - range), Math.min(value + range, 100)];
};

const generateHSL = (
  name: any,
  saturationRange: number[],
  lightnessRange: number[]
) => {
  const hash = getHashOfString(name);
  const h = normalizeHash(hash, 0, 360);
  const s = normalizeHash(hash, saturationRange[0], saturationRange[1]);
  const l = normalizeHash(hash, lightnessRange[0], lightnessRange[1]);
  return [h, s, l];
};

const HSLtoString = (hsl: any[]) => {
  return `hsl(${hsl[0]}, ${hsl[1]}%, ${hsl[2]}%)`;
};

const generateColorHsl = (id: any) => {
  return HSLtoString(generateHSL(id, getRange(50, 10), getRange(50, 10)));
};

const Avatar = ({ fullName, classNames }: AvatarProps) => {
  const initials = fullName
    .split(" ")
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  const background = generateColorHsl(fullName);

  return (
    <Tooltip title={fullName} arrow>
      <HeroAvatar
        isBordered
        className={`w-7 h-7 text-tiny ${classNames || ""}`}
        name={initials}
        style={
          {
            backgroundColor: background,
            color: "#FFFFFF",
          } as React.CSSProperties
        }
      />
    </Tooltip>
  );
};

export default Avatar;
