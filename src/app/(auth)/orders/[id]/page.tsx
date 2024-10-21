"use client";
import Table from "@/components/Table";
import {
  Box,
  Collapse,
  FormControlLabel,
  Skeleton,
  Stack,
  styled,
  Switch,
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
import { COLORS } from "@/app/Theme";

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 15,
    },
    "& .MuiSwitch-switchBase.Mui-checked": {
      transform: "translateX(9px)",
    },
  },
  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(12px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: COLORS.GREEN_COLOR,
        ...theme.applyStyles("dark", {
          backgroundColor: "#177ddc",
        }),
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(["width"], {
      duration: 200,
    }),
  },
  "& .MuiSwitch-track": {
    borderRadius: 16 / 2,
    opacity: 1,
    backgroundColor: "rgba(0,0,0,.25)",
    boxSizing: "border-box",
    ...theme.applyStyles("dark", {
      backgroundColor: "rgba(255,255,255,.35)",
    }),
  },
}));

const OrderPage = () => {
  const params = useParams();
  const [{ currency }] = useAppContext();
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
        <Typography
          variant="body2"
          fontWeight={500}
          textTransform={"capitalize"}
          display={"flex"}
          alignItems={"center"}
          height={"100%"}
        >
          {row.description}
        </Typography>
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
          {row.price}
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
          {row.total}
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
                Status
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "success.main",
                  fontWeight: 600,
                  textTransform: "capitalize",
                }}
              >
                {isLoading ? (
                  <Skeleton variant="text" />
                ) : (
                  data?.data?.status?.toLocaleLowerCase()
                )}
              </Typography>
            </Stack>
            <Stack>
              <Typography
                variant="body2"
                sx={{ color: lightBlue[800], fontWeight: 600 }}
              >
                Date
              </Typography>
              <Box>
                {isLoading ? (
                  <Skeleton variant="text" />
                ) : (
                  formatDate(data?.data?.sales_order_date, "flex-start")
                )}
              </Box>
            </Stack>
          </Stack>

          <Stack gap={2}>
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
            <Stack>
              <Typography
                variant="body2"
                sx={{ color: lightBlue[800], fontWeight: 600 }}
              >
                Shipping Address
              </Typography>
              <Typography variant="body2" maxWidth={200}>
                {isLoading ? (
                  <Skeleton variant="text" />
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
        sx={{ mb: 2 }}
      >
        <FormControlLabel
          sx={{
            mr: 0,
            gap: 1,
          }}
          labelPlacement="start"
          control={
            <AntSwitch
              checked={docCompare}
              onChange={() => setDocCompare(!docCompare)}
            />
          }
          label="Doc compare"
        />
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
            {inputDetails?.type === "PDF" && (
              <PDFViewer url={inputDetails?.file} />
            )}
            {inputDetails?.type === "TEXT" && (
              <TextViewer text={inputDetails?.text} />
            )}
            {inputDetails?.type === "AUDIO" && (
              <AudioViewer
                url={inputDetails?.file}
                text={inputDetails?.text || ""}
              />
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
          {/* Price details */}
          <PriceDetails
            isLoading={isLoading}
            sub_total={data?.data?.price_details?.sub_total || "0"}
            tax={data?.data?.price_details?.tax || "0"}
            total={data?.data?.price_details?.total || "0"}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default OrderPage;
