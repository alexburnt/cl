"use client";
import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos";
import IconButton from "@mui/material/IconButton";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";

const Table = ({
  headers,
  data,
  isLoading,
  id,
  isPagination = false,
}: {
  headers: any[];
  data: any[];
  isLoading: boolean;
  id: string;
  isPagination?: boolean;
}) => {
  return (
    <DataGrid
      sx={{
        fontWeight: 500,
        borderRadius: 5,
        "&.MuiDataGrid-root .MuiDataGrid-cell:focus-within, .MuiDataGrid-columnHeader:focus":
          {
            outline: "none",
          },
        "& .MuiDataGrid-columnHeaders": {
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          backgroundColor: (theme) => theme.palette.background.default,
        },
        "& .MuiDataGrid-footerContainer": {
          minHeight: 32,
        },
        "&.MuiDataGrid-root .MuiDataGrid-row:hover, &.MuiDataGrid-root .MuiDataGrid-row.Mui-hovered":
          {
            backgroundColor: "unset",
          },
        "& .MuiDataGrid-columnHeaderTitle": {
          fontWeight: 600,
        },
      }}
      slots={{
        noRowsOverlay: () => (
          <Stack height="100%" alignItems="center" justifyContent="center">
            <EventBusyIcon fontSize="large" color="disabled" />
            <Typography
              variant="body1"
              color={(theme) => theme.palette.text.disabled}
            >
              No orders.
            </Typography>
          </Stack>
        ),
      }}
      disableColumnMenu
      columnHeaderHeight={36}
      rows={data}
      hideFooterSelectedRowCount
      rowSelection={false}
      columns={headers}
      getRowId={(row) => row[id]}
      density="standard"
      loading={isLoading}
      hideFooterPagination={isPagination}
    />
  );
};
export default Table;
