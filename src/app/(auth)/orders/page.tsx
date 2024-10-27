"use client";
import Table from "@/components/Table";
import { Stack, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { Add } from "@mui/icons-material";
import { Status } from "@/app/utils/constants";
import StatusChip from "@/components/StatusChip";
import { formatDate } from "@/components/date";
import { useCustomers, useSalesOrders } from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import { Button } from "@nextui-org/button";
import { useEffect, useState } from "react";
import { Select, SelectItem } from "@nextui-org/select";
import { DateRangePicker } from "@nextui-org/date-picker";
import { getLocalTimeZone, today } from "@internationalized/date";
import { format } from "date-fns";
import OrdersHeader from "@/components/OrdersHeader";

type Filters = {
  page?: string;
  status?: keyof typeof Status;
  customer_id?: string;
  start_date?: string;
  end_date?: string;
};

export default function Orders() {
  const router = useRouter();
  const [date, setDate] = useState<any>(null);
  const [dateRangeOpen, setDateRangeOpen] = useState(false);
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const [filters, setFilters] = useState<Filters>({
    page: "0",
  });

  const { data, isLoading, refetch } = useSalesOrders(filters);
  const { data: customers, isLoading: customerLoading } = useCustomers();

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
      field: "sales_order_date",
      headerName: "Sales order date",
      headerStyles: { textAlign: "center" },
      renderCell: ({ row }: { row: any }) =>
        formatDate(row?.sales_order_date, "center", false),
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
          {currency}
          {row?.price_details?.total}
        </Typography>
      ),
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
  ];
  const handleChangePage = (
    _event: React.ChangeEvent<unknown>,
    newPage: number
  ) => {
    setFilters((prev) => ({ ...prev, page: (newPage - 1).toString() }));
  };
  const handleDateRangeReset = () => {
    setDate(null);
    setDateRangeOpen(false);
  };
  const clearAllFilters = () => {
    setDate(null);
    setFilters({ page: "0" });
  };

  useEffect(() => {
    refetch();
  }, [filters]);

  useEffect(() => {
    if (!!date?.start && !!date?.end)
      setFilters((prev) => ({
        ...prev,
        start_date: format(date.start.toDate(getLocalTimeZone()), "dd-MM-yyyy"),
        end_date: format(date.end.toDate(getLocalTimeZone()), "dd-MM-yyyy"),
      }));
    else
      setFilters((prev) => ({
        ...prev,
        start_date: "",
        end_date: "",
      }));
  }, [date]);

  return (
    <>
      <OrdersHeader label="Sales orders" />
      <Stack>
        <Stack direction="row" justifyContent={"space-between"} mb={1.5}>
          <Stack direction="row" alignItems="center" flex={0.85} gap={2}>
            {/* customers */}
            <Select
              size="sm"
              aria-label="customer"
              placeholder="Customer"
              classNames={{ trigger: "bg-transparent border" }}
              className="w-full flex-1"
              selectedKeys={[filters.customer_id || ""]}
              renderValue={(items) => (
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography
                    variant="body2"
                    color={(theme) => theme.palette.text.secondary}
                  >
                    Customer
                  </Typography>
                  {items.map((item) => (
                    <Typography
                      variant="body2"
                      key={item.key}
                      className="capitalize"
                    >
                      {item.textValue}
                    </Typography>
                  ))}
                </Stack>
              )}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, customer_id: e.target.value }))
              }
              disabled={customerLoading}
            >
              {customers?.data?.map((customer) => (
                <SelectItem
                  key={customer.id}
                  classNames={{
                    base: [
                      "data-[hover=true]:bg-secondary-light",
                      "data-[selectable=true]:focus:bg-secondary-light",
                    ],
                  }}
                >
                  {customer.name}
                </SelectItem>
              )) ?? []}
            </Select>
            {/* status */}
            <Select
              size="sm"
              aria-label="status"
              classNames={{ trigger: "bg-transparent border" }}
              className="w-full flex-1"
              placeholder="Status"
              selectedKeys={[filters.status || ""]}
              renderValue={(items) => (
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography
                    variant="body2"
                    color={(theme) => theme.palette.text.secondary}
                  >
                    Status
                  </Typography>
                  {items.map((item) => (
                    <Typography
                      variant="body2"
                      key={item.key}
                      className="capitalize"
                    >
                      {item.textValue}
                    </Typography>
                  ))}
                </Stack>
              )}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  status: e.target.value as Filters["status"],
                }))
              }
            >
              {Object.entries(Status).map(([key, status]) => (
                <SelectItem
                  key={key}
                  className="capitalize"
                  classNames={{
                    base: [
                      "data-[hover=true]:bg-secondary-light",
                      "data-[selectable=true]:focus:bg-secondary-light",
                    ],
                  }}
                >
                  {status}
                </SelectItem>
              ))}
            </Select>
            {/* date */}
            <DateRangePicker
              isOpen={dateRangeOpen}
              onOpenChange={setDateRangeOpen}
              size="sm"
              aria-label="order date"
              value={date}
              classNames={{
                inputWrapper: "bg-transparent border",
              }}
              calendarProps={{
                classNames: {
                  cellButton: [
                    "data-[selected=true]:data-[selection-start=true]:bg-primary-main",
                    "data-[selected=true]:data-[range-selection=true]:before:bg-secondary-light",
                    "data-[selected=true]:data-[selection-end=true]:bg-primary-main",
                  ],
                },
              }}
              CalendarBottomContent={
                <Stack
                  direction="row"
                  alignContent="center"
                  justifyContent="space-between"
                  p={2}
                  boxSizing="border-box"
                >
                  <Stack></Stack>
                  <Typography
                    variant="body2"
                    className="text-blue-600 cursor-pointer"
                    onClick={handleDateRangeReset}
                  >
                    Reset
                  </Typography>
                </Stack>
              }
              className="max-w-xs"
              onChange={setDate}
              maxValue={today(getLocalTimeZone())}
            />
            <Typography
              variant="caption"
              className="text-slate-500 underline cursor-pointer"
              onClick={clearAllFilters}
            >
              Clear All
            </Typography>
          </Stack>
          <Stack direction={"row"} gap={1} alignItems={"center"}>
            <Typography variant="body2">Create sales order</Typography>
            <Button
              size="sm"
              isIconOnly
              radius="full"
              className="bg-primary-light"
              onPress={() => router.push("/orders/entry")}
            >
              <Add fontSize="small" className="text-primary-dark" />
            </Button>
          </Stack>
        </Stack>
        <Table
          key={Math.random()}
          headers={headers}
          isLoading={isLoading}
          data={data?.data?.content}
          getRowClasses={(row) =>
            row.status === "PROCESSING"
              ? ""
              : `hover:bg-primary-light cursor-pointer`
          }
          onRowClick={(row, i) =>
            row.status !== "PROCESSING" &&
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
          totalPages={data?.data?.totalPages}
          page={data?.data?.pageable?.pageNumber + 1}
          handleChangePage={handleChangePage}
        />
      </Stack>
    </>
  );
}
