import MuiTable from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { COLORS } from "@/app/Theme";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import PaginationItem from "@mui/material/PaginationItem";
// import { ITableHeader } from "../../types";
import AddNewItem from "../AddNewItem";
import { useTheme } from "@mui/material";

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
  noHoverHighlight?: boolean;
  page?: number;
  totalPages?: number;
  handleChangePage?: (
    event: React.ChangeEvent<unknown> | any,
    page: number
  ) => void;
  showAddNewItem?: boolean;
  handleCloseAddNewItem?: () => void;
  customerId?: string;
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
  noHoverHighlight,
  customerId,
}: ITable) => {
  const theme = useTheme();
  const ref = useRef<HTMLTableElement>(null);

  useEffect(() => {
    handleChangePage?.(undefined, 1);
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
              data?.map((row, i, arr) => (
                <TableRow
                  key={row.id + i.toString()}
                  className={noHoverHighlight ? "" : `hover:bg-primary-light`}
                >
                  {headers?.map(({ field, renderCell, styles }, index) => (
                    <TableCell
                      key={field + index}
                      sx={{
                        py: 1,
                        px: 2,
                        border: "0.5px solid #D8D8D8",
                        borderBottomLeftRadius:
                          i === arr.length - 1 && index === 0 ? 8 : 0,
                        borderBottomRightRadius:
                          i === arr.length - 1 && index === headers.length - 1
                            ? 8
                            : 0,
                        ...(!index
                          ? {
                              borderRight: 0,
                            }
                          : index === headers.length - 1
                          ? {
                              borderLeft: 0,
                            }
                          : { borderLeft: 0, borderRight: 0 }),
                        ...styles,
                      }}
                    >
                      {!!renderCell ? (
                        renderCell?.({ row, i })
                      ) : (
                        <Typography variant={fontVariant}>
                          {row[field]}
                        </Typography>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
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
              backgroundColor: (theme) => theme.palette.grey[100],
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
