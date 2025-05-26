import { useTheme } from "@mui/material";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const AudioViewer = ({ url, text }: { url: string; text: string }) => {
  const theme = useTheme();
  return (
    <>
      <Stack gap={2}>
        <Stack
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
            borderRadius: 4,
          }}
        >
          <audio
            style={{ width: "100%", backgroundColor: theme.palette.grey[100] }}
            src={url}
            controls
          />
        </Stack>
        <Stack
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
            borderRadius: 5,
            p: 4,
          }}
        >
          <Typography variant="body1" sx={{ mb: 2 }}>
            Transcript
          </Typography>
          <Typography variant="body1">{text}</Typography>
        </Stack>
      </Stack>
    </>
  );
};

export default AudioViewer;
