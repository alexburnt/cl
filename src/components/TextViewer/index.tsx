import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const TextViewer = ({ text }: { text: string }) => {
  return (
    <>
      <Stack direction={"row"} gap={1} alignItems={"center"} mb={2}>
        <Box
          component={"img"}
          src="/icons/message.png"
          width={20}
          height={20}
          sx={{
            objectFit: "contain",
          }}
        />
        <Typography variant="body1">Text Message</Typography>
      </Stack>
      <Stack
        sx={{
          backgroundColor: (theme) => theme.palette.common.white,
          borderRadius: 5,
          p: 4,
        }}
      >
        <Typography variant="body1">{text}</Typography>
      </Stack>
    </>
  );
};

export default TextViewer;
