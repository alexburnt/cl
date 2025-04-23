import React, { useEffect, useState } from "react";
import Table from "../Table";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";
import Stack from "@mui/material/Stack";
import { SalesOrder } from "@/app/types";
import { useHelpers } from "@/app/hooks/useHelpers";
import { useAppContext } from "@/app/hooks/useAppContext";
import { Circle } from "@mui/icons-material";
import SalesOrderActions from "./Actions";

interface ISalesOrderTable {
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
  width?: number;
  headerAlign?: string;
  styles?: React.CSSProperties;
};

// Define the type for the array of headers
type MaxHeadersType = MaxHeaderType[];

const SalesOrderTable = ({
  needAddNewItem,
  onAddNewItemClose,
  isLoading,
  tableMaxHeight,
  isCompact,
}: ISalesOrderTable) => {
  const { formatDecimal } = useHelpers();
  const [
    {
      activeCompany: { currency },
      salesOrder,
    },
  ] = useAppContext();
  const [tableHeaders, setTableHeaders] = useState<MaxHeadersType>([]);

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
        <SalesOrderActions row={row} />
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
        data={salesOrder?.line_items}
        isPagination={false}
        showAddNewItem={needAddNewItem}
        handleCloseAddNewItem={onAddNewItemClose}
        customerId={salesOrder?.customer_id}
        styles={{
          maxHeight: tableMaxHeight,
        }}
      />
    </>
  );
};

export default SalesOrderTable;
