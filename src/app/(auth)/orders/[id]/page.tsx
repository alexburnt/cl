"use client";
import Table from "@/components/Table";
import { Box, Collapse, IconButton, Stack, Typography } from "@mui/material";
import { useParams } from "next/navigation";
import React, { useEffect, useState, useMemo } from "react";
import PriceDetails from "@/components/PriceDetails";
import { useSalesOrder } from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import { SalesOrder } from "@/app/types";
import DocCompareToggle from "@/components/DocCompareToggle";
import OrdersHeader from "@/components/OrdersHeader";
import { useHelpers } from "@/app/hooks/useHelpers";
import { useDisclosure } from "@heroui/modal";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";
import OrderDetails from "@/components/OrderDetails";
import AttachmentViewer from "@/components/AttachmentViewer";
import { Button } from "@heroui/button";
import { Add, Circle, Edit } from "@mui/icons-material";
import { EditLineItem } from "@/components/Modals/EditLineItem";
import { DeleteLineItem } from "@/components/Modals/DeleteLineItem";

const OrderPage = () => {
  const params = useParams();
  const { formatDecimal } = useHelpers();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const [docCompare, setDocCompare] = useState<boolean>(true);
  const [showAddNewItem, setShowAddNewItem] = useState<boolean>(false);
  const [modalMode, setModalMode] = useState<
    "edit" | "delete" | "deleteorder"
  >();
  const [editItem, setEditItem] = useState<SalesOrder["line_items"][number]>();
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();

  // Memoize the sales order data to prevent rerendering on order ID change
  const salesOrderId = useMemo(() => params.id as string, [params.id]);
  const { data, isLoading, isFetching, isSuccess } =
    useSalesOrder(salesOrderId);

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
          {row?.input_text && (
            <Typography
              variant="caption"
              className="italic"
              fontWeight={400}
              color="GrayText"
            >
              Ordered: {row.input_text}
            </Typography>
          )}
          {row?.newly_added && (
            <Typography
              variant="caption"
              className="italic"
              fontWeight={400}
              color="GrayText"
            >
              Item added
            </Typography>
          )}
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
      width: 50,
      renderCell: ({ row }: { row: any }) => (
        <Typography
          variant="body2"
          fontWeight={500}
          textTransform={"capitalize"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          height={"100%"}
        >
          {row?.quantity || (
            <Circle fontSize="small" className="text-gray-100" />
          )}
        </Typography>
      ),
    },
    {
      field: "weight",
      headerName: "Weight",
      headerStyles: {
        fontSize: 14,
        textAlign: "center",
      },
      styles: {
        textAlign: "center",
      },
      width: 50,
      renderCell: ({ row }: { row: any }) => (
        <Typography
          variant="body2"
          fontWeight={500}
          textTransform={"capitalize"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          height={"100%"}
        >
          {row?.weight || <Circle fontSize="small" className="text-gray-100" />}
        </Typography>
      ),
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
    {
      field: "action",
      headerName: "",
      headerStyles: {
        textAlign: "center",
        fontSize: 14,
      },
      styles: {
        textAlign: "center",
      },
      width: 100,
      renderCell: ({ row }: { row: SalesOrder["line_items"][number] }) => (
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          gap={1}
        >
          <Button
            className="bg-white border"
            isIconOnly
            size="sm"
            radius="full"
            onClick={() => {
              setEditItem(row);
              setModalMode("edit");
              onOpen();
            }}
          >
            <Edit className="text-primary-main" fontSize="small" />
          </Button>
          <Button
            size="sm"
            radius="full"
            className="border p-1 bg-transparent hover:bg-primary-light"
            onClick={() => {
              setEditItem(row);
              setModalMode("delete");
              onOpen();
            }}
            isIconOnly
          >
            <Box
              component="img"
              src="/icons/trash.png"
              sx={{ width: 18, height: 18, objectFit: "contain" }}
            />
          </Button>
        </Stack>
      ),
    },
  ];
  const handleAddNewItem = () => {
    setShowAddNewItem(true);
  };
  const handleCloseAddNewItem = () => {
    setShowAddNewItem(false);
  };
  useEffect(() => {
    if (isSuccess) {
      setInputDetails(data?.data?.input_details);
    }
  }, [isSuccess, data]);
  const minHeaders = headers.filter(
    (v) => v.field !== "total" && v.field !== "price"
  );
  return (
    <>
      <OrdersHeader
        label="Sales Order Details"
        back
        hasDelete={data?.data?.status === "LOGGED"}
        handleDelete={() => onOpen()}
        order={data?.data}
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
        {!!data?.data?.erp_reason && (
          <Typography
            px={4}
            color="error"
            variant="body2"
            mb={2}
            fontWeight={300}
          >
            Message from erp: {data?.data?.erp_reason}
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
          <Stack direction={"row"} gap={1} alignItems={"center"}>
            <Typography variant="body2">Add Item</Typography>
            <IconButton
              size="small"
              sx={{
                backgroundColor: (theme) => theme.palette.primary.light,
              }}
              onClick={handleAddNewItem}
            >
              <Add
                fontSize="small"
                sx={{ color: (theme) => theme.palette.primary.dark }}
              />
            </IconButton>
          </Stack>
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
              styles={{
                maxHeight: inputDetails?.attachment?.type === "PDF" ? 556 : 720,
              }}
              showAddNewItem={showAddNewItem}
              handleCloseAddNewItem={handleCloseAddNewItem}
              customerId={data?.data?.customer_id}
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
        <ModalDialog
          open={isOpen}
          onClose={onClose}
          handleOpenChange={(open) => {
            if (!open) setModalMode(undefined);
          }}
        >
          {modalMode === "edit" ? (
            <EditLineItem
              {...{
                onClose,
                data: editItem,
                customerId: data?.data?.customer_id || "",
                salesOrderId: data?.data?.id || "",
              }}
            />
          ) : modalMode === "delete" ? (
            <DeleteLineItem
              {...{
                onClose,
                salesOrderId: data?.data?.id || "",
                line_item_id: editItem?.line_item_id || "",
              }}
            />
          ) : (
            <DeleteSalesOrder
              {...{
                onClose,
                salesOrderId: data?.data?.id || "",
              }}
            />
          )}
        </ModalDialog>
      </Stack>
    </>
  );
};

export default React.memo(OrderPage);
