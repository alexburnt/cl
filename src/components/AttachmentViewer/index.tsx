import Stack from "@mui/material/Stack";
import React, { useEffect, useState } from "react";
import "@cyntler/react-doc-viewer/dist/index.css";
import DocViewer, { DocViewerRenderers } from "@cyntler/react-doc-viewer";
import { SalesOrder } from "@/app/types";
import PDFViewer from "../PDFViewer";
import TextViewer from "../TextViewer";
import AudioViewer from "../AudioViewer";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Tab, Tabs } from "@heroui/tabs";
import { Article, AttachEmail } from "@mui/icons-material";

interface IAttachmentViewer {
  docCompare: boolean;
  inputDetails?: SalesOrder["input_details"];
  style?: any;
  createdBy?: string;
}

const AttachmentViewer = ({
  docCompare,
  inputDetails,
  style,
  createdBy,
}: IAttachmentViewer) => {
  const [activeTab, setActiveTab] = useState<"attachment" | "main_content">(
    "attachment"
  );
  useEffect(() => {
    setActiveTab(
      !!Object.keys(inputDetails?.attachment || {})?.length
        ? "attachment"
        : "main_content"
    );
  }, [inputDetails]);
  return (
    <>
      {(inputDetails?.channel === "Email" ||
        inputDetails?.channel === "Phone") && (
        <Stack
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
            borderRadius: 2,
            px: 1,
            gap: 1,
            mr: 2,
          }}
        >
          {!!inputDetails?.channel && (
            <Stack direction="row" alignItems="flex-start">
              <Typography variant="body1" className="text-slate-500 min-w-16">
                From:
              </Typography>
              <Typography variant="body1">
                {inputDetails?.channel === "Email"
                  ? inputDetails?.email
                  : inputDetails?.phone}
              </Typography>
            </Stack>
          )}
          {!!inputDetails?.subject && (
            <Stack direction="row" alignItems="flex-start">
              <Typography variant="body1" className="text-slate-500 min-w-16">
                Subject:
              </Typography>
              <Typography variant="body1">{inputDetails?.subject}</Typography>
            </Stack>
          )}
        </Stack>
      )}
      <Stack>
        <Tabs
          selectedKey={activeTab}
          onSelectionChange={(value) =>
            setActiveTab(value as unknown as "attachment" | "main_content")
          }
          size="md"
          classNames={{
            cursor: "bg-green-active shadow-none",
            base: `py-2 px-1 justify-end mr-4${
              !Object.keys(inputDetails?.attachment || {})?.length ||
              !Object.keys(inputDetails?.main_content || {})?.length
                ? " hidden"
                : ""
            }`,
            panel:
              !Object.keys(inputDetails?.attachment || {})?.length ||
              !Object.keys(inputDetails?.main_content || {})?.length
                ? " py-0"
                : "",
          }}
        >
          <Tab
            value="attachment"
            title={
              <div className="flex items-center gap-1" style={{ minWidth: 84 }}>
                <Box
                  component="img"
                  src="/images/attachment.png"
                  sx={{ width: 18, height: 18, objectFit: "contain" }}
                />
                <span className="text-gray-700" style={{ fontSize: 12 }}>
                  Attachment
                </span>
              </div>
            }
            className="py-0"
            key="attachment"
          >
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
              {inputDetails?.attachment?.type === "PDF" ? (
                <PDFViewer url={inputDetails?.attachment?.url} />
              ) : inputDetails?.attachment?.type === "TEXT" ? (
                <TextViewer
                  inputDetails={inputDetails}
                  valueKey="attachment"
                  createdBy={createdBy || ""}
                />
              ) : inputDetails?.attachment?.type === "AUDIO" ? (
                <AudioViewer
                  url={inputDetails?.attachment?.url}
                  text={inputDetails?.attachment?.text || ""}
                />
              ) : (
                inputDetails?.attachment?.url && (
                  <Box>
                    <DocViewer
                      key={inputDetails?.attachment?.url}
                      documents={[{ uri: inputDetails?.attachment?.url }]}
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
          </Tab>
          <Tab
            value="main_content"
            title={
              <div className="flex items-center gap-1">
                <Box
                  component="img"
                  src="/images/body.png"
                  sx={{ width: 18, height: 18, objectFit: "contain" }}
                />
                <span className="text-gray-700" style={{ fontSize: 12 }}>
                  Body
                </span>
              </div>
            }
            className="py-0"
            key="main_content"
          >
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
              {inputDetails?.main_content?.type === "PDF" ? (
                <PDFViewer url={inputDetails?.main_content?.url} />
              ) : inputDetails?.main_content?.type === "TEXT" ? (
                <TextViewer
                  inputDetails={inputDetails}
                  createdBy={createdBy || ""}
                  valueKey="main_content"
                />
              ) : inputDetails?.main_content?.type === "AUDIO" ? (
                <AudioViewer
                  url={inputDetails?.main_content?.url}
                  text={inputDetails?.main_content?.text || ""}
                />
              ) : (
                inputDetails?.main_content?.url && (
                  <Box>
                    <DocViewer
                      key={inputDetails?.main_content?.url}
                      documents={[{ uri: inputDetails?.main_content?.url }]}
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
          </Tab>
        </Tabs>
      </Stack>
    </>
  );
};

export default AttachmentViewer;
