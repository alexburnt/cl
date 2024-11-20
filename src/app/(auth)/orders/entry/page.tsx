"use client";
import React, { ChangeEvent, useEffect, useState } from "react";
import { Box, TextField, Typography, Stack, Divider } from "@mui/material";
import { useRouter } from "next/navigation";
import { COLORS } from "@/app/Theme";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { useCreateSalesOrder, useCustomers } from "@/app/api";
import { Tabs, Tab } from "@nextui-org/tabs";
import File from "@mui/icons-material/InsertDriveFile";
import TextFields from "@mui/icons-material/Segment";
import { Button } from "@nextui-org/button";
import { DatePicker } from "@nextui-org/date-picker";
import { Customer } from "@/app/types";
import { toast } from "sonner";
import { getLocalTimeZone, parseDate } from "@internationalized/date";
import { addDays, format } from "date-fns";
import { Select, SelectItem } from "@nextui-org/select";

const OrderEntry: React.FC = () => {
  const router = useRouter();
  const [option, setOption] = useState<string>("file");
  const [textValue, setTextValue] = useState<string>("");
  const [fileValue, setFileValue] = useState<File | null>(null);
  const [customer, setCustomer] = useState<Customer["id"]>();
  const [deliveryDate, setDeliveryDate] = useState(
    parseDate(format(addDays(new Date(), 1), "yyyy-MM-dd"))
  );
  const { data: customers, isLoading } = useCustomers();
  const {
    mutate: createOrder,
    isPending: isCreatingOrder,
    isSuccess: createdOrder,
  } = useCreateSalesOrder();

  const handleOptionChange = (event: any) => {
    setOption(event);
    setTextValue("");
    setFileValue(null);
  };
  const handleBack = () => router.push("/");

  const handleCustomerChange = (event: ChangeEvent<HTMLSelectElement>) => {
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
    if (!!customer && (!!fileValue || !!textValue)) {
      const formData = new FormData();
      formData.append("file", fileValue as File);
      createOrder(
        {
          customer_id: customer,
          delivery_date: format(
            deliveryDate.toDate(getLocalTimeZone()),
            "dd-MM-yyyy"
          ),
          data: {
            type: !!textValue ? "TEXT" : "FILE",
            text: textValue,
            file: formData,
          },
        },
        {
          onSuccess: ({ display_message }) => toast.success(display_message),
          onError: (error) => {
            toast.error(
              (error as any).display_message || (error as any).internal_message
            );
            console.error("Failed to create sales order", error);
          },
        }
      );
    }
  };

  useEffect(() => {
    if (createdOrder) {
      router.push("/");
    }
  }, [createdOrder]);
  return (
    <>
      <Stack gap={2} sx={{ width: "600px", margin: "auto", mt: 5 }}>
        <Typography variant="h6">Order entry</Typography>
        <Stack alignItems="center" gap={2}>
          <Stack direction="row" gap={2} className="w-full">
            <Select
              size="md"
              label="Customer"
              value={customer || ""}
              onChange={handleCustomerChange}
              classNames={{ trigger: "bg-transparent shadow-none border" }}
            >
              {customers?.data?.map((customer) => (
                <SelectItem key={customer.id}>{customer.name}</SelectItem>
              )) || []}
            </Select>
            <DatePicker
              label="Delivery Date"
              value={deliveryDate}
              dateInputClassNames={{
                inputWrapper: "bg-transparent shadow-none border",
              }}
              classNames={{
                calendar: "data-[selected=true]:bg-primary-main",
              }}
              className="max-w-[284px]"
              onChange={setDeliveryDate}
            />
          </Stack>
          <Tabs selectedKey={option} onSelectionChange={handleOptionChange}>
            <Tab
              value="file"
              title={
                <div className="flex items-center space-x-2">
                  <File className="mr-2" />
                  <span>File</span>
                </div>
              }
              className="py-0"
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
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    mt={1}
                    textAlign="center"
                    mx={4}
                  >
                    Upload PDFs, mp3, mp4, mpweg, mpga, m4a, wav, webm, ogg,
                    jpg, jpeg, png, doc, docx, txt, xls, xlsx and csv
                  </Typography>
                  <Button
                    variant="bordered"
                    as="label"
                    className="mt-4 hover:bg-primary-main hover:text-white"
                  >
                    Upload
                    <input
                      hidden
                      type="file"
                      accept=".pdf, .mp3, .mp4, .mpweg, .mpga, .m4a, .wav, .webm, .ogg, .jpg, .jpeg, .png, .doc, .docx, .txt, .xls, .xlsx, .csv"
                      onChange={handleFileChange}
                    />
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
              value="text"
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
                    my: 0,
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
        <Stack direction="row" justifyContent="flex-end" gap={1}>
          <Button
            variant="bordered"
            className="bg-transparent"
            onPress={handleBack}
          >
            Cancel
          </Button>
          <Button
            variant="solid"
            className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
            onPress={handleProcessClick}
            isDisabled={!customer || !(!!fileValue || !!textValue)}
            isLoading={isCreatingOrder}
          >
            {isCreatingOrder ? "Processing..." : "Process"}
          </Button>
        </Stack>
      </Stack>
    </>
  );
};

export default OrderEntry;
