import MuiTable from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { useEffect, useRef, useState } from "react";
import { COLORS } from "@/app/Theme";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import PaginationItem from "@mui/material/PaginationItem";
import AddNewItem from "../AddNewItem";
import Row from "./row";
import SalesOrderRow from "./salesOrderRow";
import { SalesOrder } from "@/app/types";
import { AnimatePresence, motion } from "framer-motion";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

interface ITable {
  isLoading?: boolean;
  headers: any[];
  data?: any[];
  fontVariant?:
    | "button"
    | "caption"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "inherit"
    | "subtitle2"
    | "subtitle1"
    | "body1"
    | "body2"
    | "overline"
    | undefined;
  styles?: any | Record<string, string | number>;
  isPagination?: boolean;
  getRowClasses?: (row: any) => string;
  onRowClick?: (row: any, i: number) => void;
  page?: number;
  totalPages?: number;
  pageSize?: number;
  handleChangePage?: (
    event: React.ChangeEvent<unknown> | any,
    page: number
  ) => void;
  handlePageSizeChange?: (event: SelectChangeEvent) => void;
  showAddNewItem?: boolean;
  handleCloseAddNewItem?: () => void;
  customerId?: string;
  salesOrders?: boolean;
}

const Table = ({
  isLoading,
  headers,
  data,
  fontVariant = "body2",
  styles,
  isPagination = true,
  page = 1,
  totalPages = 1,
  pageSize = 20,
  handleChangePage,
  handlePageSizeChange,
  showAddNewItem = false,
  handleCloseAddNewItem,
  getRowClasses,
  onRowClick,
  customerId,
  salesOrders,
}: ITable) => {
  const ref = useRef<HTMLTableElement>(null);
  const [items, setItems] = useState<SalesOrder["line_items"]>([]);

  const handleNewItem = (item: any) => {
    setItems((prev) => [...prev, item]);
  };
  useEffect(() => {
    if (!!ref.current) ref.current.scrollTop = 0;
  }, [data?.length]);
  useEffect(() => {
    if (data) {
      setItems(data);
    }
  }, [data, isLoading]);

  const columnRefs = useRef<Array<HTMLTableCellElement | null>>([]);

  return (
    <Stack gap={2}>
      <TableContainer
        sx={{
          borderRadius: 2,
          ...styles,
        }}
        ref={ref}
        className="shadow-lg"
      >
        <MuiTable
          stickyHeader
          sx={{
            borderCollapse: "separate",
            borderRadius: 2,
          }}
        >
          <TableHead>
            <TableRow>
              {headers?.map(
                (
                  { field, headerName, headerStyles, width = "auto" },
                  index
                ) => (
                  <TableCell
                    key={field}
                    ref={(el: HTMLTableCellElement) => {
                      columnRefs.current[index] = el;
                    }}
                    sx={{
                      py: 1,
                      px: 2,
                      width,
                      backgroundColor: (theme) => theme.palette.grey[100],
                      borderTopLeftRadius: index === 0 ? 8 : 0,
                      borderTopRightRadius:
                        index === headers.length - 1 ? 8 : 0,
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
            {!items?.length ? (
              <TableRow>
                <TableCell
                  colSpan={headers?.length}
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
              items?.map((row, i, arr) =>
                salesOrders ? (
                  <SalesOrderRow
                    row={row}
                    rowIndex={i}
                    headers={headers}
                    columnRefs={columnRefs}
                    lastItem={i === arr.length - 1}
                    fontVariant={fontVariant}
                    key={(row as unknown as SalesOrder)?.id}
                    classes={(newRow) => getRowClasses?.(newRow) || ""}
                    onClick={(newRow) => onRowClick?.(newRow, i)}
                  />
                ) : (
                  <Row
                    row={row}
                    rowIndex={i}
                    headers={headers}
                    lastItem={i === arr.length - 1}
                    fontVariant={fontVariant}
                    key={row?.item_id}
                    classes={getRowClasses?.(row) || ""}
                    onClick={() => onRowClick?.(row, i)}
                  />
                )
              )
            )}
            <AnimatePresence>
              {showAddNewItem && !!handleCloseAddNewItem && (
                <motion.tr
                  key="conditionalRow"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <TableCell colSpan={headers.length}>
                    <AddNewItem
                      handleClose={handleCloseAddNewItem}
                      customerId={customerId || ""}
                      handleNewItem={handleNewItem}
                    />
                  </TableCell>
                </motion.tr>
              )}
            </AnimatePresence>
          </TableBody>
        </MuiTable>
      </TableContainer>

      {isPagination && pageSize && handlePageSizeChange && !!data?.length && (
        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          alignItems={"center"}
        >
          <Stack
            direction={"row"}
            justifyContent={"flex-end"}
            alignItems={"center"}
          >
            <Typography
              sx={{
                color: COLORS.DARK_GREY,
              }}
              variant="body2"
            >
              Rows per page:
            </Typography>
            <FormControl sx={{ minWidth: 40 }} size="small">
              <Select
                size="small"
                value={pageSize as unknown as string}
                sx={{
                  color: COLORS.DARK_GREY,
                  fontSize: 14,
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
                onChange={handlePageSizeChange}
              >
                {[25, 50, 75].map((v) => (
                  <MenuItem value={v} key={v}>
                    {v}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
          <Pagination
            size="small"
            sx={{
              // backgroundColor: (theme) => theme.palette.grey[100],
              borderRadius: 2,
              py: 0.75,
              "& .MuiPagination-ul": {
                gap: 1,
              },
            }}
            count={totalPages}
            page={page}
            onChange={handleChangePage}
            renderItem={(item) => (
              <PaginationItem
                sx={{
                  color: COLORS.DARK_GREY,
                  "&.Mui-selected": {
                    backgroundColor: (theme) => theme.palette.secondary.light,
                    color: (theme) => theme.palette.common.black,
                  },
                }}
                {...item}
              />
            )}
          />
        </Stack>
      )}
    </Stack>
  );
};
export default Table;
