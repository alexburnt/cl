import React, { useEffect, useState } from "react";
import Table from "../Table";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";
import Stack from "@mui/material/Stack";
import { SalesOrder } from "@/app/types";
import { useHelpers } from "@/app/hooks/useHelpers";
import { useAppContext } from "@/app/hooks/useAppContext";
import { CheckOutlined, Circle, Edit } from "@mui/icons-material";
import IconButton from "@mui/material/IconButton";
import { Button } from "@heroui/button";
import Box from "@mui/material/Box";
import { Spinner } from "@heroui/spinner";
import { useMarkAsValidated } from "@/app/api";
import { useParams } from "next/navigation";
import { ModalDialog } from "../Modals/ModalDialog";
import { useDisclosure } from "@heroui/modal";
import { DeleteLineItem } from "../Modals/DeleteLineItem";
import { EditLineItem } from "../Modals/EditLineItem";

interface ISalesOrderTable {
  lineItems: SalesOrder["line_items"];
  customerId: string;
  salesOrderId: string;
  tableMaxHeight: number;
  isLoading: boolean;
  needAddNewItem: boolean;
  isCompact: boolean;
  onAddNewItemClose: () => void;
}

type MaxHeaderType = {
  field: string;
  headerName: string;
  headerStyles?: React.CSSProperties; // Optional, as not all headers have this
  renderCell?: (params: any) => JSX.Element; // Optional, as not all headers have this
  width?: number; // Optional
  headerAlign?: string; // Optional
  styles?: React.CSSProperties; // Optional
};

// Define the type for the array of headers
type MaxHeadersType = MaxHeaderType[];

const SalesOrderTable = ({
  customerId,
  salesOrderId,
  lineItems,
  needAddNewItem,
  onAddNewItemClose,
  isLoading,
  tableMaxHeight,
  isCompact,
}: ISalesOrderTable) => {
  const params = useParams();
  const { formatDecimal } = useHelpers();
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [modalMode, setModalMode] = useState<"edit" | "delete">();
  const [tableHeaders, setTableHeaders] = useState<MaxHeadersType>([]);

  // Mark as validated
  const [validatingId, setValidatingId] = useState("");
  const { mutate: markValidate, isPending: markingValidate } =
    useMarkAsValidated();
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
  // Edit item
  const [editItem, setEditItem] = useState<SalesOrder["line_items"][number]>();

  const maxHeaders: MaxHeadersType = [
    {
      field: "",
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
      field: "",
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
            onPress={() => {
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
            onPress={() => {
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

  const minHeaders = maxHeaders?.filter(
    (v) => v.field !== "total" && v.field !== "price"
  );
  useEffect(() => {
    setTableHeaders(isCompact ? minHeaders : maxHeaders);
  }, [isCompact]);

  return (
    <>
      <Table
        headers={tableHeaders}
        isLoading={isLoading}
        data={lineItems}
        isPagination={false}
        showAddNewItem={needAddNewItem}
        handleCloseAddNewItem={onAddNewItemClose}
        customerId={customerId}
        styles={{
          maxHeight: tableMaxHeight,
        }}
      />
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
              customerId: customerId,
              salesOrderId: salesOrderId,
            }}
          />
        ) : modalMode === "delete" ? (
          <DeleteLineItem
            {...{
              onClose,
              salesOrderId: salesOrderId,
              line_item_id: editItem?.line_item_id || "",
            }}
          />
        ) : null}
      </ModalDialog>
    </>
  );
};

export default SalesOrderTable;
