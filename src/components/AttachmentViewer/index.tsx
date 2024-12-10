import Stack from "@mui/material/Stack";
import React from "react";
import "@cyntler/react-doc-viewer/dist/index.css";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import { SalesOrder } from "@/app/types";
import PDFViewer from "../PDFViewer";
import TextViewer from "../TextViewer";
import AudioViewer from "../AudioViewer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

interface IAttachmentViewer {
  docCompare: boolean;
  inputDetails?: SalesOrder["input_details"];
  style?: any;
}

const AttachmentViewer = ({
  docCompare,
  inputDetails,
  style,
}: IAttachmentViewer) => {
  return (
    <Stack
      sx={{
        backgroundColor: (theme) => theme.palette.grey[100],
        borderRadius: 3,
        p: 1,
        mr: 2,
        ...(!docCompare && { maxHeight: 10 }),
        ...style,
      }}
    >
      {inputDetails?.type === "PDF" ? (
        <PDFViewer url={inputDetails?.file} />
      ) : inputDetails?.type === "TEXT" ? (
        <TextViewer inputDetails={inputDetails} />
      ) : inputDetails?.type === "AUDIO" ? (
        <AudioViewer url={inputDetails?.file} text={inputDetails?.text || ""} />
      ) : (
        inputDetails?.file && (
          <Box>
            {(inputDetails?.channel === "Email" ||
              inputDetails?.channel === "Phone") && (
              <Stack
                sx={{
                  backgroundColor: (theme) => theme.palette.common.white,
                  borderRadius: 2,
                  py: 2,
                  px: 4,
                  mb: 1,
                  gap: 1,
                }}
              >
                <Typography variant="body1">
                  {inputDetails?.channel}:{" "}
                  {inputDetails?.channel === "Email"
                    ? inputDetails?.email
                    : inputDetails?.phone}
                </Typography>
                {inputDetails?.subject && (
                  <Typography variant="body1">
                    Subject: {inputDetails?.subject}
                  </Typography>
                )}
              </Stack>
            )}
            <DocViewer
              documents={[{ uri: inputDetails.file }]}
              pluginRenderers={DocViewerRenderers}
              config={{
                header: {
                  disableHeader:
                    inputDetails?.channel === "Email" ||
                    inputDetails?.channel === "Phone",
                },
              }}
            />
          </Box>
        )
      )}
    </Stack>
  );
};

export default AttachmentViewer;
