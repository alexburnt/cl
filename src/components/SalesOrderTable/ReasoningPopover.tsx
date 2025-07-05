import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import Image from "next/image";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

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
  const [displayedText, setDisplayedText] = useState("");
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    if (anchorEl && reasoning) {
      let i = 0;
      const interval = setInterval(() => {
        if (i < reasoning?.length) {
          setTextIndex(i);
        } else {
          clearInterval(interval);
        }
        i++;
      }, 20);

      return () => {
        clearInterval(interval);
        setDisplayedText("");
      };
    }
  }, [anchorEl, reasoning]);
  useEffect(() => {
    if (textIndex < reasoning?.length) {
      setDisplayedText((prev) => prev + reasoning[textIndex]);
    }
  }, [textIndex]);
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
        <Stack sx={{ position: "relative", width: 16, height: 16 }}>
          <Image
            src="/images/reason.png"
            alt="Reason Logo"
            width={16}
            height={16}
            style={{
              display: "block",
              objectFit: "contain",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
            priority
          />
          <Box>
            <DotLottieReact
              src="/lottie/glitter"
              style={{
                height: 24,
                width: 24,
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
              autoplay
              loop
            />
          </Box>
        </Stack>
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
