"use client";
import Table from "@/components/Table";
import { Add, CheckOutlined, Circle, Edit } from "@mui/icons-material";
import { Box, Collapse, IconButton, Stack, Typography } from "@mui/material";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import PriceDetails from "@/components/PriceDetails";
import {
  useConfirmSalesOrder,
  useMarkAsValidated,
  useSalesOrder,
} from "@/app/api";
import { Button } from "@nextui-org/button";
import { SalesOrder } from "@/app/types";
import { EditLineItem } from "@/components/Modals/EditLineItem";
import { useDisclosure } from "@nextui-org/modal";
import { DeleteLineItem } from "@/components/Modals/DeleteLineItem";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { toast } from "sonner";
import { useAppContext } from "@/app/hooks/useAppContext";
import DocCompareToggle from "@/components/DocCompareToggle";
import OrdersHeader from "@/components/OrdersHeader";
import { Status } from "@/app/utils/constants";
import { COLORS } from "@/app/Theme";
import AddNewItem from "@/components/AddNewItem";
import { DeleteSalesOrder } from "@/components/Modals/DeleteSalesOrder";
import { useHelpers } from "@/app/hooks/useHelpers";
import OrderDetails from "@/components/OrderDetails";
import AttachmentViewer from "@/components/AttachmentViewer";
import { Spinner } from "@nextui-org/spinner";
import { useIntercom } from "react-use-intercom";

const VerificationPage = () => {
  const router = useRouter();
  const { formatDecimal } = useHelpers();
  const params = useParams();
  const searchParams = useSearchParams();
  const queryParams = new URLSearchParams(searchParams.toString());
  const [
    {
      activeCompany: { currency, tenant_id, company_name },
      user: { full_name, id },
    },
  ] = useAppContext();
  const [inputDetails, setInputDetails] =
    useState<SalesOrder["input_details"]>();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [modalMode, setModalMode] = useState<
    "edit" | "delete" | "deleteorder"
  >();
  const [editItem, setEditItem] = useState<SalesOrder["line_items"][number]>();
  const [showAddNewItem, setShowAddNewItem] = useState<boolean>(false);
  const [docCompare, setDocCompare] = useState<boolean>(false);
  const [validatingId, setValidatingId] = useState("");
  const {
    data: order,
    isLoading: orderLoading,
    isFetching: orderFetching,
    isSuccess: orderSuccess,
    refetch: orderRefetch,
  } = useSalesOrder(params.id as string);
  const { mutate: confirmSalesOrder, isPending: confirmingOrder } =
    useConfirmSalesOrder();
  const { mutate: markValidate, isPending: markingValidate } =
    useMarkAsValidated();

  const { boot, shutdown, update } = useIntercom();

  const handleConfirm = () => {
    confirmSalesOrder(params.id as string, {
      onSuccess: ({ display_message }) => {
        toast.success(display_message);
        router.push(`/orders?${queryParams}`);
      },
      onError: (error) => {
        toast.error(
          (error as any).display_message || (error as any).internal_message
        );
        console.error("Failed to update sales order item", error);
      },
    });
  };
  const handleAddNewItem = () => {
    setShowAddNewItem(true);
  };
  const handleCloseAddNewItem = () => {
    setShowAddNewItem(false);
  };
  const markAsValidated = (line_item_id: string) => {
    markValidate(
      { salesOrderId: params.id as string, line_item_id },
      {
        onSuccess: () => {
          setValidatingId("");
        },
      }
    );
  };
  useEffect(() => {
    if (orderSuccess) {
      const status = order?.data?.status;
      switch (Status[status]) {
        case Status.LOGGED:
        case Status.CANCELLED:
          router.replace(`/orders/${order?.data?.id}?${queryParams}`);
          break;
        case Status.FAILED:
          router.replace(`/orders/${order?.data?.id}/failed?${queryParams}`);
          break;
        default:
          setInputDetails(order?.data?.input_details);
      }
    }
  }, [orderSuccess]);
  const headers = [
    {
      field: "#",
      headerName: "#",
      renderCell: ({ i }: { i: number }) => <>{i + 1}</>,
      width: 30,
    },
    {
      field: "code",
      headerName: "Item Code",
      width: 120,
      headerStyles: {
        fontSize: 14,
      },
    },
    {
      field: "description",
      headerName: "Item Description",
      headerStyles: {
        fontSize: 14,
      },
      renderCell: ({ row }: { row: SalesOrder["line_items"][number] }) => (
        <Stack>
          <Stack direction="row" gap={1} alignItems="center">
            {row.validation_needed ? (
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"
                  style={{ backgroundColor: COLORS.ORANGE_COLOR }}
                ></span>
                <span
                  className="relative inline-flex rounded-full h-2 w-2 bg-red-500"
                  style={{ backgroundColor: COLORS.ORANGE_COLOR }}
                ></span>
              </span>
            ) : (
              ""
            )}
            <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
              {row.description}
            </Typography>
          </Stack>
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
          {row.validation_needed ? (
            <Typography
              variant="caption"
              className="text-right pr-20"
              sx={{ color: COLORS.ORANGE_COLOR }}
            >
              {row.validation_reason}
            </Typography>
          ) : (
            ""
          )}
        </Stack>
      ),
    },
    {
      field: "uom",
      headerAlign: "center",
      headerName: "UOM",
      headerStyles: {
        fontSize: 14,
      },
      width: 50,
    },
    {
      field: "price",
      headerName: "Price",
      headerStyles: {
        fontSize: 14,
        textAlign: "center",
      },
      styles: {
        textAlign: "center",
      },
      renderCell: ({ row }: { row: any }) => (
        <Typography variant="body2" fontWeight={500}>
          {currency}
          {formatDecimal(row.price)}
        </Typography>
      ),
    },
    {
      field: "quantity",
      headerName: "Quantity",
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
      headerStyles: {
        textAlign: "center",
        fontSize: 14,
      },
      styles: {
        textAlign: "center",
      },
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
          {currency}
          {formatDecimal(row?.total)}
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
          {row.validation_needed && (
            <IconButton
              size="small"
              sx={{
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.success.main,
                "&:hover": {
                  backgroundColor: (theme) => theme.palette.success.light,
                },
              }}
              onClick={(e) => {
                (e.target as HTMLElement).classList.add("opacity-50");
                markAsValidated(row.line_item_id);
                setValidatingId(row.line_item_id);
              }}
            >
              {markingValidate && validatingId === row.line_item_id ? (
                <Spinner size="sm" />
              ) : (
                <CheckOutlined
                  fontSize="small"
                  sx={{
                    color: (theme) => theme.palette.common.white,
                  }}
                />
              )}
            </IconButton>
          )}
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
  const minHeaders = headers.filter(
    (v) => v.field !== "total" && v.field !== "price"
  );
  useEffect(() => {
    boot();
    update({
      name: full_name,
      userId: id,
      company: { companyId: tenant_id, name: company_name },
    });
    return () => shutdown();
  }, []);

  return (
    <>
      <OrdersHeader
        label={
          !!order?.data?.status &&
          Status[order?.data?.status] === Status.VALIDATION_NEEDED
            ? "Order validation"
            : "Sales order details"
        }
        back
        hasDelete
        handleDelete={() => {
          setModalMode("deleteorder");
          onOpen();
        }}
        order={order?.data}
      />
      {!!order?.data?.status &&
        Status[order?.data?.status] === Status.VALIDATION_NEEDED && (
          <Stack>
            <OrderDetails loading={orderLoading} data={order?.data} />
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
            <Stack direction="row">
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
                    createdBy={order?.data?.created_by}
                  />
                </Collapse>
              </Box>
              <Stack sx={{ flex: 2 }}>
                <Table
                  headers={docCompare ? minHeaders : headers}
                  isLoading={orderLoading || orderFetching}
                  data={order?.data?.line_items}
                  isPagination={false}
                  showAddNewItem={showAddNewItem}
                  handleCloseAddNewItem={handleCloseAddNewItem}
                  customerId={order?.data?.customer_id}
                  styles={{
                    maxHeight:
                      inputDetails?.attachment?.type === "PDF" ? 556 : 720,
                  }}
                />
                {/* Items not found */}
                {!!order?.data?.missingItems?.length && (
                  <Stack
                    gap={2}
                    p={2}
                    className="border rounded-large mt-5 shadow-lg"
                  >
                    <Typography variant="body1">Items not found</Typography>
                    {order?.data?.missingItems?.map(({ id, name }) => (
                      <AddNewItem
                        key={id}
                        handleClose={() => {}}
                        customerId={order?.data?.customer_id}
                        missingItemId={id}
                        inputItem={name}
                        validateReason="Item not found"
                        orderRefetch={orderRefetch}
                      />
                    ))}
                  </Stack>
                )}
                {!!order?.data?.delivery_notes && (
                  <Typography
                    variant="body2"
                    fontStyle="italic"
                    sx={{ mt: 2, color: (theme) => theme.palette.success.main }}
                  >
                    Delivery Notes: {order?.data?.delivery_notes}
                  </Typography>
                )}
                <PriceDetails
                  isLoading={orderLoading}
                  sub_total={order?.data?.price_details.sub_total || "0"}
                  tax={order?.data?.price_details.tax || "0"}
                  total={order?.data?.price_details.total || "0"}
                />
                <Stack
                  direction={"row"}
                  justifyContent={"flex-end"}
                  gap={1}
                  alignItems={"center"}
                >
                  <Button
                    variant="solid"
                    size="md"
                    className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
                    onClick={handleConfirm}
                    isLoading={confirmingOrder}
                    isDisabled={orderLoading || !order?.data?.validated}
                  >
                    Confirm order
                  </Button>
                </Stack>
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
                    customerId: order?.data?.customer_id || "",
                    salesOrderId: order?.data?.id || "",
                  }}
                />
              ) : modalMode === "delete" ? (
                <DeleteLineItem
                  {...{
                    onClose,
                    salesOrderId: order?.data?.id || "",
                    line_item_id: editItem?.line_item_id || "",
                  }}
                />
              ) : (
                <DeleteSalesOrder
                  {...{
                    onClose,
                    salesOrderId: order?.data?.id || "",
                  }}
                />
              )}
            </ModalDialog>
          </Stack>
        )}
    </>
  );
};

export default VerificationPage;
