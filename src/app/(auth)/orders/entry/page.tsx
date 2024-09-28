"use client";
import React, { FormEventHandler, useState } from "react";
import {
  Box,
  MenuItem,
  FormControl,
  Select,
  TextField,
  Typography,
  SelectChangeEvent,
  Stack,
  InputLabel,
  Divider,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { Loader } from "@/components/Loader";
import { COLORS } from "@/app/Theme";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { useCreateSalesOrder, useCustomers } from "@/app/api";
import { Tabs, Tab } from "@nextui-org/tabs";
import File from "@mui/icons-material/InsertDriveFile";
import TextFields from "@mui/icons-material/Segment";
import { Button } from "@nextui-org/button";

const OrderEntry: React.FC = () => {
  const router = useRouter();
  const [option, setOption] = useState<string>("");
  const [textValue, setTextValue] = useState<string>("");
  const [fileValue, setFileValue] = useState<File | null>(null);
  const [customer, setCustomer] = useState<any>("");
  const { data: customers, isLoading } = useCustomers();
  const { mutate: createOrder, isPending: isCreatingOrder } =
    useCreateSalesOrder();
  const postData = async (input: string | File) => {
    try {
      let response;

      if (option === "text") {
        // If the input type is text, send it as JSON
        response = await fetch(
          `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/${customer}/create/text`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ input: input }),
          }
        );
      } else if (option === "audio") {
        // If the input type is audio or file, send it as multipart/form-data
        const formData = new FormData();
        formData.append("file", fileValue as File); // Ensure input is treated as File

        response = await fetch(
          `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/${customer}/create/speech`,
          {
            method: "POST",
            body: formData,
          }
        );
      } else if (option === "file") {
        // If the input type is audio or file, send it as multipart/form-data
        const formData = new FormData();
        formData.append("file", fileValue as File); // Ensure input is treated as File

        response = await fetch(
          `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/${customer}/create/invoice-pdf`,
          {
            method: "POST",
            body: formData,
          }
        );
      }

      if (!response?.ok) {
        throw new Error(`Error: ${response?.statusText}`);
      }
      console.log("Successfully posted data:");
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };

  const handleOptionChange = (event: any) => {
    setOption(event);
    setTextValue("");
    setFileValue(null);
  };

  const handleCustomerChange = (event: SelectChangeEvent) => {
    setCustomer(event.target.value as string);
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTextValue(event.target.value);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      if (file) {
        setFileValue(file);
      }
    }
  };

  const handleProcessClick = () => {
    if (fileValue) {
      const formData = new FormData();
      formData.append("file", fileValue as File);
      createOrder({
        type:
          fileValue.type === "application/pdf"
            ? "PDF"
            : !!textValue
            ? "TEXT"
            : "AUDIO",
        text: textValue,
        file: formData,
      });
    }
  };
  return (
    <>
      {/* {(isLoading || isCreatingOrder) && <Loader />} */}
      <Stack gap={2} sx={{ width: "600px", margin: "auto", mt: 5 }}>
        <Typography variant="h6">Order entry</Typography>
        <Stack alignItems="center" gap={2}>
          <FormControl fullWidth size="small" sx={{ maxWidth: 600 }}>
            <InputLabel>Customer</InputLabel>
            <Select
              value={customer}
              onChange={handleCustomerChange}
              label="Customer"
              sx={{ borderRadius: 3 }}
            >
              {customers?.map(
                (customer: { customerId: string; customerName: string }) => (
                  <MenuItem
                    key={customer.customerId}
                    value={customer.customerId}
                  >
                    {customer.customerName}
                  </MenuItem>
                )
              )}
            </Select>
          </FormControl>
          <Tabs onSelectionChange={handleOptionChange}>
            <Tab
              value="file"
              title={
                <div className="flex items-center space-x-2">
                  <File className="mr-2" />
                  <span>File</span>
                </div>
              }
              key="file"
            >
              <Stack flex={1}>
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    border: `1px dashed ${COLORS.DARK_GREY}`,
                    p: 2,
                    borderRadius: 3,
                    minHeight: 300,
                    minWidth: 600,
                    backgroundColor: (theme) => theme.palette.grey[100],
                  }}
                >
                  <Box>
                    <Box
                      component="img"
                      src="/images/file.png"
                      sx={{ width: 60, height: 70, objectFit: "contain" }}
                    />
                  </Box>
                  <Typography variant="body2" color="textSecondary" mt={1}>
                    Upload PDFs, mp3, mp4, mpweg, mpga, m4a, wav, and webm
                  </Typography>
                  <Button
                    variant="bordered"
                    as="label"
                    className="mt-4 hover:bg-primary-light"
                  >
                    Upload
                    <input hidden type="file" onChange={handleFileChange} />
                  </Button>
                </Stack>
                {fileValue && (
                  <Box mt={1} display="flex" alignItems="center">
                    <DoneAllIcon color="success" />
                    <Typography
                      variant="body1"
                      ml={1}
                      sx={{ color: COLORS.DARK_GREY }}
                    >
                      Selected: {fileValue.name}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Tab>
            <Tab
              title={
                <div className="flex items-center space-x-2">
                  <TextFields className="mr-2" />
                  <span>Text</span>
                </div>
              }
              key="text"
            >
              <Stack
                flex={1}
                alignItems="center"
                justifyContent="center"
                sx={{
                  border: `1px dashed ${COLORS.DARK_GREY}`,
                  p: 2,
                  borderRadius: 3,
                  minHeight: 300,
                  minWidth: 600,
                  backgroundColor: (theme) => theme.palette.grey[100],
                }}
              >
                <TextField
                  multiline
                  rows={10}
                  sx={{
                    backgroundColor: (theme) => theme.palette.common.white,
                  }}
                  placeholder="Type or paste your text here..."
                  value={textValue}
                  onChange={handleTextChange}
                  fullWidth
                  margin="normal"
                />
              </Stack>
            </Tab>
          </Tabs>
        </Stack>
        <Divider />
        <Stack direction="row" justifyContent="flex-end">
          <Button
            variant="solid"
            className="bg-primary-dark text-white"
            onClick={handleProcessClick}
            disabled={!fileValue}
          >
            Process
          </Button>
        </Stack>
      </Stack>
    </>
  );
};

export default OrderEntry;
