import MuiTable from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { useEffect, useRef } from "react";
import { COLORS } from "@/app/Theme";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import PaginationItem from "@mui/material/PaginationItem";
import AddNewItem from "../AddNewItem";
import { useTheme } from "@mui/material";
import Row from "./row";
import SalesOrderRow from "./salesOrderRow";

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
  handleChangePage?: (
    event: React.ChangeEvent<unknown> | any,
    page: number
  ) => void;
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
  handleChangePage,
  showAddNewItem = false,
  handleCloseAddNewItem,
  getRowClasses,
  onRowClick,
  customerId,
  salesOrders,
}: ITable) => {
  const ref = useRef<HTMLTableElement>(null);

  useEffect(() => {
    if (!!ref.current) ref.current.scrollTop = 0;
  }, [data?.length]);
  return (
    <Stack gap={2}>
      <TableContainer
        sx={{ borderRadius: 2, ...styles }}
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
            {!data?.length ? (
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
              data?.map((row, i, arr) =>
                salesOrders ? (
                  <SalesOrderRow
                    row={row}
                    rowIndex={i}
                    headers={headers}
                    lastItem={i === arr.length - 1}
                    fontVariant={fontVariant}
                    key={row.id + i.toString()}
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
                    key={row.id + i.toString()}
                    classes={getRowClasses?.(row) || ""}
                    onClick={() => onRowClick?.(row, i)}
                  />
                )
              )
            )}
            {showAddNewItem && !!handleCloseAddNewItem && (
              <TableRow>
                <TableCell colSpan={headers.length}>
                  <AddNewItem
                    handleClose={handleCloseAddNewItem}
                    customerId={customerId || ""}
                  />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </MuiTable>
      </TableContainer>

      {isPagination && !!data?.length && (
        <Stack
          direction={"row"}
          justifyContent={"flex-end"}
          alignItems={"center"}
        >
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
