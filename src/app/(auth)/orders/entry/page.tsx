"use client";
import React, { useEffect, useRef, useState } from "react";
import { Box, TextField, Typography, Stack, Divider } from "@mui/material";
import { useRouter } from "next/navigation";
import { COLORS } from "@/app/Theme";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { useCreateSalesOrder, useCustomersAddress } from "@/app/api";
import { Tabs, Tab } from "@nextui-org/tabs";
import File from "@mui/icons-material/InsertDriveFile";
import TextFields from "@mui/icons-material/Segment";
import { Button } from "@nextui-org/button";
import { DatePicker } from "@nextui-org/date-picker";
import { Customer } from "@/app/types";
import { toast } from "sonner";
import { getLocalTimeZone, parseDate } from "@internationalized/date";
import { addDays, format } from "date-fns";
import CustomersAutocomplete from "@/components/CustomersAutocomplete";
import { Select, SelectItem } from "@nextui-org/select";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const OrderEntry: React.FC = () => {
  const router = useRouter();
  const [option, setOption] = useState<string>("file");
  const [textValue, setTextValue] = useState<string>("");
  const [fileValue, setFileValue] = useState<File | null>(null);
  const [customer, setCustomer] = useState<Customer["id"]>();
  const [uploading, setUploading] = useState<any>(null);
  const [address, setAddress] = useState<string>();
  const [deliveryDate, setDeliveryDate] = useState(
    parseDate(format(addDays(new Date(), 1), "yyyy-MM-dd"))
  );
  const {
    data: customerAddress,
    refetch: getCustomerAddress,
    isSuccess: addressSuccess,
    isFetching: addressFetching,
  } = useCustomersAddress(customer || "");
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

  const handleCustomerChange = (value: string) => {
    setCustomer(value);
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTextValue(event.target.value);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      if (file) {
        uploading?.play();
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
          customer_shipping_address_id: address || "",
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
  useEffect(() => {
    if (customer) {
      setAddress("");
      getCustomerAddress();
    }
  }, [customer]);
  useEffect(() => {
    if (addressSuccess) {
      const value = customerAddress?.data;
      if (value?.length === 1 && !!customer)
        setAddress(value[0]?.customer_shipping_address_id);
    }
  }, [addressFetching, addressSuccess]);
  return (
    <>
      <Stack gap={2} sx={{ width: "600px", margin: "auto", mt: 5 }}>
        <Typography variant="h6">Order entry</Typography>
        <Stack alignItems="center" gap={2}>
          <Stack direction="row" gap={2} className="w-full">
            <CustomersAutocomplete
              props={{
                label: "Customer",
                value: customer || "",
                onSelectionChange: handleCustomerChange,
              }}
            />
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
          {/* address */}
          <Select
            aria-label="status"
            classNames={{ trigger: "bg-transparent border" }}
            className="w-full flex-1"
            placeholder="Address"
            selectedKeys={[address || ""]}
            onChange={(e) => setAddress(e.target.value)}
            isLoading={addressFetching}
          >
            {customerAddress?.data?.map(
              ({ customer_shipping_address, customer_shipping_address_id }) => (
                <SelectItem
                  key={customer_shipping_address_id}
                  className="capitalize"
                  classNames={{
                    base: [
                      "data-[hover=true]:bg-secondary-light",
                      "data-[selectable=true]:focus:bg-secondary-light",
                    ],
                  }}
                >
                  {customer_shipping_address}
                </SelectItem>
              )
            ) ?? []}
          </Select>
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
                    <DotLottieReact
                      src="/lottie/upload"
                      dotLottieRefCallback={(dotLottie) =>
                        setUploading(dotLottie)
                      }
                      style={{ height: 180 }}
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
            isDisabled={!customer || !(!!fileValue || !!textValue) || !address}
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
