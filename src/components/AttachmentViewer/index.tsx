import Stack from "@mui/material/Stack";
import React from "react";
import "@cyntler/react-doc-viewer/dist/index.css";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import { SalesOrder } from "@/app/types";
import PDFViewer from "../PDFViewer";
import TextViewer from "../TextViewer";
import AudioViewer from "../AudioViewer";
import Box from "@mui/material/Box";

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
          <Box
            sx={{
              minWidth: 520,
            }}
          >
            <DocViewer
              documents={[{ uri: inputDetails.file }]}
              pluginRenderers={DocViewerRenderers}
            />
          </Box>
        )
      )}
    </Stack>
  );
};

export default AttachmentViewer;
