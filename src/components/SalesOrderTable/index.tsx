import React, { useEffect, useState } from "react";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";
import Stack from "@mui/material/Stack";
import { SalesOrder, SalesOrderItem } from "@/app/types";
import { useHelpers } from "@/app/hooks/useHelpers";
import { useAppContext } from "@/app/hooks/useAppContext";
import { Circle } from "@mui/icons-material";
import SalesOrderActions from "./Actions";
import TableContainer from "@mui/material/TableContainer";
import TableBody from "@mui/material/TableBody";
import { AnimatePresence, motion } from "framer-motion";
import TableCell from "@mui/material/TableCell";
import AddNewItem from "../AddNewItem";
import TableRow from "@mui/material/TableRow";
import TableHead from "@mui/material/TableHead";
import Row from "../Table/row";
import Table from "@mui/material/Table";
import useSalesOrderActions from "@/app/hooks/useSalesOrderActions";
import { Skeleton } from "@mui/material";

interface ISalesOrderTable {
  isLoading: boolean;
  openAddNewItem: boolean;
  onCloseAddNewItem: () => void;
  isCompact: boolean;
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
type CombinedItem =
  | SalesOrder["line_items"][number]
  | SalesOrder["missingItems"][number];

const SalesOrderTable = ({
  openAddNewItem,
  onCloseAddNewItem,
  isLoading,
  isCompact,
}: ISalesOrderTable) => {
  const [tableData, setTableData] = useState<CombinedItem[]>();
  const { formatDecimal } = useHelpers();
  const { onAddSuccessAction, onMissingItemsSuccessAction } =
    useSalesOrderActions();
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
            {(row as any)?.missingItemId ? (
              <Skeleton variant="text" width="90%" />
            ) : (
              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                {row.description}
              </Typography>
            )}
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
          {row.validation_needed || (row as any)?.missingItemId ? (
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
      renderCell: ({ row }: { row: any }) => {
        const value = formatDecimal(row.price);
        return value ? (
          <Typography variant="body2" fontWeight={500}>
            {currency}
            {value}
          </Typography>
        ) : (
          <></>
        );
      },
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
      renderCell: ({ row }: { row: any }) => {
        const value = formatDecimal(row.total);
        return value ? (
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
        ) : (
          <></>
        );
      },
    },
    ...(salesOrder?.status !== "CANCELLED"
      ? [
          {
            field: "",
            headerName: "",
            headerStyles: {
              textAlign: "center" as const,
              fontSize: 14,
            },
            styles: {
              textAlign: "center" as const,
            },
            width: 100,
            renderCell: ({
              row,
            }: {
              row: SalesOrder["line_items"][number];
            }) => <SalesOrderActions row={row} />,
          },
        ]
      : []),
  ];

  const minHeaders = maxHeaders?.filter(
    (v) => v.field !== "total" && v.field !== "price"
  );
  useEffect(() => {
    if (!!salesOrder?.id) {
      setTableHeaders(isCompact ? minHeaders : maxHeaders);
      setTableData([
        ...(salesOrder?.line_items || []),
        ...(salesOrder?.missingItems || []),
      ]);
    }
  }, [isCompact, salesOrder]);

  return (
    <>
      <Stack gap={2}>
        <TableContainer
          sx={{
            borderRadius: 2,
            maxHeight:
              salesOrder?.input_details?.attachment?.type === "PDF" ? 556 : 720,
          }}
          className="shadow-lg"
        >
          <Table
            stickyHeader
            sx={{
              borderCollapse: "separate",
              borderRadius: 2,
            }}
          >
            <TableHead>
              <TableRow>
                {tableHeaders?.map(
                  (
                    { field, headerName, headerStyles, width = "auto" },
                    index
                  ) => (
                    <TableCell
                      key={headerName}
                      sx={{
                        py: 1,
                        px: 2,
                        width,
                        backgroundColor: (theme) => theme.palette.grey[100],
                        borderTopLeftRadius: index === 0 ? 8 : 0,
                        borderTopRightRadius:
                          index === tableHeaders.length - 1 ? 8 : 0,
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, ...headerStyles }}
                      >
                        {headerName}
                      </Typography>
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {!tableData?.length ? (
                <TableRow>
                  <TableCell
                    colSpan={tableHeaders?.length}
                    sx={{
                      borderBottomLeftRadius: 8,
                      borderBottomRightRadius: 8,
                    }}
                  >
                    <Typography
                      variant="body2"
                      textAlign={"center"}
                      color="GrayText"
                    >
                      {isLoading ? "Loading..." : "No Data to display"}
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                tableData?.map((row, i, arr) =>
                  (row as any)?.item_id ? (
                    <Row
                      row={row}
                      rowIndex={i}
                      headers={tableHeaders}
                      lastItem={i === arr.length - 1}
                      fontVariant={"body2"}
                      key={(row as SalesOrderItem)?.item_id}
                    />
                  ) : (
                    <Row
                      row={{
                        input_text: (row as any)?.name,
                        missingItemId: (row as any)?.id,
                        validation_reason: "Item not found",
                      }}
                      rowIndex={i}
                      headers={tableHeaders}
                      lastItem={i === arr.length - 1}
                      fontVariant={"body2"}
                      key={(row as any)?.id}
                    />
                  )
                )
              )}
              <AnimatePresence>
                {openAddNewItem && !!onCloseAddNewItem && (
                  <motion.tr
                    key="conditionalRow"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <TableCell colSpan={tableHeaders.length}>
                      <AddNewItem
                        handleClose={onCloseAddNewItem}
                        handleNewItem={onAddSuccessAction}
                      />
                    </TableCell>
                  </motion.tr>
                )}
              </AnimatePresence>
            </TableBody>
          </Table>
        </TableContainer>
      </Stack>
    </>
  );
};
export default SalesOrderTable;
