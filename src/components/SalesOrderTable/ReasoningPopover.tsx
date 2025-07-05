import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import Image from "next/image";
import { useEffect, useState } from "react";

export const ReasoningPopover = ({
  reasoning,
  isOpen,
  anchorEl,
  handlePopoverClose,
}: {
  reasoning: string;
  isOpen: boolean;
  anchorEl: HTMLButtonElement | null;
  handlePopoverClose: () => void;
}) => {
  const [displayedText, setDisplayedText] = useState(reasoning);

  //   useEffect(() => {
  //     if (anchorEl && reasoning) {
  //       let i = 0;
  //       const interval = setInterval(() => {
  //         // console.log("Interval running", i, reasoning[i]);
  //         setDisplayedText((prev) => {
  //           console.log("Updating displayed text", prev, i, reasoning[i]);
  //           return prev + reasoning[i];
  //         });
  //         i++;
  //         if (i >= reasoning.length) clearInterval(interval);
  //       }, 2000);

  //       return () => {
  //         clearInterval(interval);
  //         setDisplayedText("");
  //       };
  //     }
  //   }, [anchorEl, reasoning]);
  return (
    <Popover
      open={isOpen}
      anchorEl={anchorEl}
      onClose={handlePopoverClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "center",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "center",
      }}
      slotProps={{
        paper: {
          sx: {
            backgroundColor: "white",
            borderRadius: "10px",
            padding: "12px",
            maxWidth: "300px",
          },
        },
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        sx={{ marginBottom: 1 }}
      >
        <Image
          src="/images/reason.png"
          alt="Reason Logo"
          width={16}
          height={16}
          style={{ objectFit: "contain" }}
          priority
        />
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            background: "linear-gradient(90deg, #874FFF 0%, #546C9A 64.42%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
          }}
        >
          Why was this item chosen?
        </Typography>
      </Stack>
      <Typography
        variant="body2"
        sx={{
          background: "linear-gradient(90deg, #874FFF 0%, #546C9A 64.42%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "inline-block",
        }}
      >
        {displayedText}
      </Typography>
    </Popover>
  );
};
