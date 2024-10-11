"use client";
import Table from "@/components/Table";
import { Fab, IconButton, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { Add, ArrowForwardIos } from "@mui/icons-material";
import { Status } from "@/app/utils/constants";
import StatusChip from "@/components/StatusChip";
import { formatDate } from "@/components/date";
import { useSalesOrders } from "@/app/api";
import { SalesOrder } from "@/app/types";
import { useLocalStorage } from "@/app/hooks/useLocalStorage";
import { useAppContext } from "@/app/hooks/useAppContext";

export default function Orders() {
  const router = useRouter();
  const [{ currency }] = useAppContext();
  const { data, isLoading, isError, error } = useSalesOrders();

  const headers = [
    {
      field: "customer_name",
      headerName: "Customer",
      renderCell: ({ row }: { row: any }) => (
        <Typography
          gap={0.5}
          variant="body2"
          fontWeight={500}
          display={"flex"}
          alignItems={"center"}
          height={"100%"}
        >
          {row?.customer_name}
        </Typography>
      ),
    },
    {
      field: "sales_order_number",
      headerName: "Sales order number",
      headerStyles: { textAlign: "center" },
      renderCell: ({ row }: { row: any }) => (
        <Typography
          gap={0.5}
          variant="body2"
          fontWeight={500}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          height={"100%"}
        >
          {row?.sales_order_number}
        </Typography>
      ),
    },
    {
      field: "total",
      headerName: "Total",
      headerStyles: { textAlign: "center" },
      renderCell: ({ row }: { row: any }) => (
        <Typography
          gap={0.5}
          variant="body2"
          fontWeight={500}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
          height={"100%"}
        >
          {currency} {row?.price_details?.total}
        </Typography>
      ),
    },
    {
      field: "sales_order_date",
      headerName: "Sales order date",
      headerStyles: { textAlign: "center" },
      renderCell: ({ row }: { row: any }) =>
        formatDate(row?.sales_order_date, "center", false),
    },
    {
      field: "status",
      headerName: "Status",
      headerStyles: { textAlign: "center" },
      styles: { textAlign: "center" },
      width: 250,
      renderCell: ({ row }: { row: any }) => (
        <StatusChip status={row.status as keyof typeof Status} />
      ),
    },
    {
      field: ".",
      headerName: "",
      width: 50,
      renderCell: ({ row }: { row: SalesOrder }) =>
        row?.status?.toLocaleLowerCase() !== Status.PROCESSING ? (
          <IconButton
            size="small"
            sx={{
              backgroundColor: (theme) => theme.palette.primary.light,
            }}
            onClick={() =>
              router.push(
                `/orders/${row.id}/${
                  Status[row?.status as keyof typeof Status] ===
                  Status.VALIDATION_NEEDED
                    ? "validate"
                    : Status[row?.status as keyof typeof Status] ===
                      Status.CUSTOMER_VALIDATION_NEEDED
                    ? "customer-validation"
                    : ""
                }`
              )
            }
          >
            <ArrowForwardIos
              fontSize="small"
              sx={{
                width: 14,
                height: 14,
                color: (theme) => theme.palette.primary.dark,
              }}
            />
          </IconButton>
        ) : null,
    },
  ];

  return (
    <>
      {/* {isLoading && <Loader />} */}
      <Table
        key={Math.random()}
        headers={headers}
        isLoading={isLoading}
        data={data?.data?.content}
        totalPages={data?.data?.totalPages}
        page={data?.data?.pageable?.pageNumber + 1}
        handleChangePage={() => {}}
      />
      <Fab
        size="medium"
        sx={{
          position: "fixed",
          bottom: 40,
          right: 40,
          backgroundColor: (theme) => theme.palette.primary.dark,
          "&:hover": {
            backgroundColor: (theme) => theme.palette.primary.main,
          },
        }}
        onClick={() => router.push("/orders/entry")}
      >
        <Add
          fontSize="medium"
          sx={{ color: (theme) => theme.palette.common.white }}
        />
      </Fab>
    </>
  );
}
