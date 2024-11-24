"use client";
import Table from "@/components/Table";
import {
  Box,
  Collapse,
  colors,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { lightBlue } from "@mui/material/colors";
import { formatDate } from "@/components/date";
import PriceDetails from "@/components/PriceDetails";
import { useSalesOrder } from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import { SalesOrder } from "@/app/types";
import AudioViewer from "@/components/AudioViewer";
import PDFViewer from "@/components/PDFViewer";
import TextViewer from "@/components/TextViewer";
import DocCompareToggle from "@/components/DocCompareToggle";
import OrdersHeader from "@/components/OrdersHeader";
import { Status } from "@/app/utils/constants";
import { FileDownload, MailOutlined, PhoneOutlined } from "@mui/icons-material";
import { useHelpers } from "@/app/hooks/useHelpers";
import { useDisclosure } from "@nextui-org/modal";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";

const OrderPage = () => {
  const params = useParams();
  const { formatDecimal } = useHelpers();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const [docCompare, setDocCompare] = useState<boolean>(false);
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();
  const { data, isLoading, isSuccess } = useSalesOrder(params.id as string);
  const headers = [
    {
      field: "",
      headerName: "#",
      renderCell: ({ i }: { i: number }) => <>{i + 1}</>,
      width: 30,
    },
    {
      field: "code",
      headerName: "Item Code",
    },
    {
      field: "description",
      headerName: "Item Description",
      renderCell: ({ row }: { row: any }) => (
        <Stack>
          <Typography
            variant="body2"
            fontWeight={500}
            textTransform={"capitalize"}
            display={"flex"}
            alignItems={"center"}
            height={"100%"}
            sx={{ wordBreak: "break-all" }}
          >
            {row.description}
          </Typography>
          <Typography
            variant="caption"
            className="italic"
            fontWeight={400}
            color="GrayText"
          >
            Ordered: {row.input_text}
          </Typography>
          {!!row.special_notes && (
            <Typography
              variant="caption"
              className="italic"
              fontWeight={400}
              sx={{ color: (theme) => theme.palette.success.main }}
            >
              Item prep: {row.special_notes}
            </Typography>
          )}
        </Stack>
      ),
    },
    {
      field: "uom",
      headerStyles: { textAlign: "center" },
      headerName: "UOM",
      styles: { textAlign: "center" },
    },
    {
      field: "price",
      headerName: "Price",
      headerStyles: { textAlign: "center" },
      renderCell: ({ row }: { row: any }) => (
        <Typography variant="body2" fontWeight={500} textAlign={"center"}>
          {currency}
          {formatDecimal(row.price)}
        </Typography>
      ),
    },
    {
      field: "quantity",
      headerName: "Quantity",
      headerStyles: { textAlign: "center" },
      styles: { textAlign: "center" },
    },
    {
      field: "total",
      headerName: "Total",
      headerStyles: { textAlign: "center" },
      styles: { textAlign: "center" },
      renderCell: ({ row }: { row: any }) => (
        <Typography variant="body2" fontWeight={500}>
          {currency}
          {formatDecimal(row.total)}
        </Typography>
      ),
    },
  ];
  useEffect(() => {
    if (isSuccess) {
      setInputDetails(data?.data?.input_details);
    }
  }, [isSuccess]);
  return (
    <>
      <OrdersHeader
        label="Sales order details"
        status={data?.data?.status as keyof typeof Status}
        back
        hasDelete
        handleDelete={() => onOpen()}
      />
      <Stack>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Stack
            flex={1}
            direction={"row"}
            justifyContent={"space-between"}
            alignItems={"flex-start"}
            gap={1}
            px={5}
          >
            {/* Customer */}
            <Stack gap={1}>
              <Stack>
                <Typography
                  variant="body2"
                  sx={{ color: lightBlue[800], fontWeight: 600 }}
                >
                  Customer
                </Typography>
                <Typography variant="body2">
                  {isLoading ? (
                    <Skeleton variant="text" />
                  ) : (
                    data?.data?.customer_name
                  )}
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="center" gap={1}>
                <MailOutlined fontSize="small" color="disabled" />
                <Typography variant="body2">
                  {data?.data?.customer_email?.[0]}
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" gap={1}>
                <PhoneOutlined fontSize="small" color="disabled" />
                <Typography variant="body2">
                  {data?.data?.customer_phone?.[0]}
                </Typography>
              </Stack>
            </Stack>
            {/* sales order number and account number */}
            <Stack gap={2}>
              <Stack>
                <Typography
                  variant="body2"
                  sx={{ color: lightBlue[800], fontWeight: 600 }}
                >
                  Sales order number
                </Typography>
                <Typography variant="body2">
                  {isLoading ? (
                    <Skeleton variant="text" />
                  ) : (
                    data?.data?.sales_order_number
                  )}
                </Typography>
              </Stack>
              <Stack>
                <Typography
                  variant="body2"
                  sx={{ color: lightBlue[800], fontWeight: 600 }}
                >
                  Account number
                </Typography>
                <Typography variant="body2">
                  {isLoading ? (
                    <Skeleton variant="text" />
                  ) : (
                    data?.data?.customer_account_number
                  )}
                </Typography>
              </Stack>
            </Stack>
            {/* Order and delivery dates */}
            <Stack gap={2}>
              <Stack>
                <Typography
                  variant="body2"
                  sx={{ color: lightBlue[800], fontWeight: 600 }}
                >
                  Order date
                </Typography>
                <Box>
                  {isLoading ? (
                    <Skeleton variant="text" />
                  ) : (
                    formatDate(data?.data?.sales_order_date, "flex-start")
                  )}
                </Box>
              </Stack>
              <Stack>
                <Typography
                  variant="body2"
                  sx={{ color: lightBlue[800], fontWeight: 600 }}
                >
                  Delivery date
                </Typography>
                <Typography variant="body2">
                  {isLoading ? (
                    <Skeleton variant="text" />
                  ) : (
                    data?.data?.delivery_date
                  )}
                </Typography>
              </Stack>
            </Stack>
            {/* shipping address */}
            <Stack gap={2}>
              <Stack>
                <Typography
                  variant="body2"
                  sx={{ color: lightBlue[800], fontWeight: 600 }}
                >
                  Shipping Address
                </Typography>
                <Typography variant="body2" maxWidth={200}>
                  {isLoading ? (
                    <Skeleton variant="text" width={200} />
                  ) : (
                    data?.data?.shipping_address
                  )}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Box>
        {/* {!!orders?.purchaseOrderUrl && (
      <Stack direction={"row"} justifyContent={"flex-end"}>
        <Button
          variant="outlined"
          sx={{ gap: 1, textTransform: "none", mb: 2 }}
          LinkComponent="a"
          target={"_blank"}
          download
          href={orders?.purchaseOrderUrl}
        >
          Purchase Order
          <Download fontSize="small" />
        </Button>
      </Stack>
    )} */}
        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          gap={3}
          sx={{ my: 2 }}
        >
          <DocCompareToggle checked={docCompare} onChange={setDocCompare} />
        </Stack>
        <Stack direction={"row"}>
          <Collapse in={docCompare} orientation="horizontal">
            <Stack
              sx={{
                flex: 1.5,
                backgroundColor: (theme) => theme.palette.grey[100],
                borderRadius: 3,
                p: 4,
                maxWidth: 520,
                mr: 4,
                ...(!docCompare && { maxHeight: 10 }),
              }}
            >
              {inputDetails?.type === "PDF" ? (
                <PDFViewer url={inputDetails?.file} />
              ) : inputDetails?.type === "TEXT" ? (
                <TextViewer inputDetails={inputDetails} />
              ) : inputDetails?.type === "AUDIO" ? (
                <AudioViewer
                  url={inputDetails?.file}
                  text={inputDetails?.text || ""}
                />
              ) : inputDetails?.type === "IMAGE" ? (
                <img src={inputDetails?.file} alt={inputDetails?.text} />
              ) : (
                <Stack
                  component={"a"}
                  href={inputDetails?.file}
                  target="_blank"
                  sx={{
                    textDecoration: "none",
                  }}
                  my={1}
                >
                  <Typography
                    p={2}
                    my={1}
                    sx={{
                      backgroundColor: colors.grey[100],
                      color: (theme) => theme.palette.common.black,
                      borderRadius: 2,
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    Preview not available. Click to download.
                    <FileDownload fontSize="small" />
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Collapse>
          <Stack sx={{ flex: 2 }}>
            <Table
              headers={headers}
              isLoading={isLoading}
              data={data?.data?.line_items}
              isPagination={false}
            />
            {!!data?.data?.delivery_notes && (
              <Typography
                variant="body2"
                fontStyle="italic"
                sx={{ mt: 2, color: (theme) => theme.palette.success.main }}
              >
                Delivery Notes: {data?.data?.delivery_notes}
              </Typography>
            )}
            {/* Price details */}
            <PriceDetails
              isLoading={isLoading}
              sub_total={data?.data?.price_details?.sub_total || "0"}
              tax={data?.data?.price_details?.tax || "0"}
              total={data?.data?.price_details?.total || "0"}
            />
          </Stack>
        </Stack>
        <ModalDialog open={isOpen} onClose={onClose}>
          <DeleteSalesOrder
            {...{
              onClose,
              salesOrderId: data?.data?.id || "",
            }}
          />
        </ModalDialog>
      </Stack>
    </>
  );
};

export default OrderPage;
