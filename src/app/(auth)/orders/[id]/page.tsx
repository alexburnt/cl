"use client";
import Table from "@/components/Table";
import { Box, Collapse, Stack, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import PriceDetails from "@/components/PriceDetails";
import { useSalesOrder } from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import { SalesOrder } from "@/app/types";
import DocCompareToggle from "@/components/DocCompareToggle";
import OrdersHeader from "@/components/OrdersHeader";
import { Status } from "@/app/utils/constants";
import { useHelpers } from "@/app/hooks/useHelpers";
import { useDisclosure } from "@nextui-org/modal";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";
import OrderDetails from "@/components/OrderDetails";
import AttachmentViewer from "@/components/AttachmentViewer";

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
  const { data, isLoading, isFetching, isSuccess } = useSalesOrder(
    params.id as string
  );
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
  const minHeaders = headers.filter(
    (v) => v.field !== "total" && v.field !== "price"
  );
  return (
    <>
      <OrdersHeader
        label="Sales order details"
        status={data?.data?.status as keyof typeof Status}
        back
        hasDelete={data?.data?.status === "LOGGED"}
        handleDelete={() => onOpen()}
        customerId={data?.data?.customer_id}
        salesOrderId={data?.data?.id}
        show_review_icon={data?.data?.show_review_icon || false}
        reviewed={data?.data?.reviewed || false}
        reviewed_by={data?.data?.reviewed_by || ""}
      />
      <Stack>
        {!!data?.data?.cancelled_reason && (
          <Typography
            px={4}
            color="error"
            variant="body2"
            fontWeight={300}
            mb={2}
          >
            Reason for cancellation: {data?.data?.cancelled_reason}
          </Typography>
        )}
        <OrderDetails loading={isLoading} data={data?.data} />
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
          <Box
            sx={{
              width: docCompare ? "40%" : 0,
              overflow: "hidden",
            }}
          >
            <Collapse in={docCompare} orientation="horizontal">
              <AttachmentViewer
                inputDetails={inputDetails}
                docCompare={docCompare}
                createdBy={data?.data?.created_by}
              />
            </Collapse>
          </Box>
          <Stack sx={{ flex: 2 }}>
            <Table
              headers={docCompare ? minHeaders : headers}
              isLoading={isLoading || isFetching}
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
