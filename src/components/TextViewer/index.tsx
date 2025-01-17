import { COLORS } from "@/app/Theme";
import { InputDetails } from "@/app/types";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";

const TextViewer = ({
  inputDetails,
  valueKey,
  createdBy,
}: {
  inputDetails: InputDetails;
  valueKey: keyof Pick<InputDetails, "attachment" | "main_content">;
  createdBy: string;
}) => {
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
        <Typography variant="body1">Email / Text Message</Typography>
      </Stack>
      <Stack
        sx={{
          backgroundColor: (theme) => theme.palette.common.white,
          borderRadius: 5,
          py: 2,
          px: 4,
          mb: 1,
        }}
      >
        <Typography variant="body1">
          {inputDetails?.channel === "Manual order entry"
            ? `${inputDetails?.channel} by ${createdBy}`
            : inputDetails?.channel + " " + inputDetails?.channel === "Email"
            ? inputDetails?.email
            : inputDetails?.phone}
        </Typography>
      </Stack>
      <Stack
        sx={{
          backgroundColor: (theme) => theme.palette.common.white,
          borderRadius: 5,
          p: 4,
        }}
      >
        <Typography
          variant="body1"
          sx={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}
        >
          {inputDetails?.[valueKey]?.text}
        </Typography>
        {inputDetails?.[valueKey].english_translation && (
          <>
            <Typography
              variant="body1"
              sx={{ mt: 4, mb: 1, color: COLORS.BLUE_COLOR, fontSize: 16 }}
            >
              English Translation
            </Typography>
            <Typography
              variant="body1"
              sx={{ whiteSpace: "pre-wrap", wordWrap: "break-word" }}
            >
              {inputDetails?.[valueKey]?.english_translation}
            </Typography>
          </>
        )}
      </Stack>
    </>
  );
};

export default TextViewer;
