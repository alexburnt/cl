"use client";
import Table from "@/components/Table";
import {
  Box,
  Divider,
  SelectChangeEvent,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Add, Circle, ExpandLess, ExpandMore } from "@mui/icons-material";
import { Status } from "@/app/utils/constants";
import StatusChip from "@/components/StatusChip";
import { formatDate } from "@/components/date";
import { useHighlights, useSalesOrders } from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import { Button } from "@heroui/button";
import { Key, useCallback, useEffect, useState } from "react";
import OrdersHeader from "@/components/OrdersHeader";
import { motion } from "framer-motion";
import Filter from "@/components/Filter";
import { COLORS } from "@/app/Theme";
import { useHelpers } from "@/app/hooks/useHelpers";
import { SalesOrder, User } from "@/app/types";
import { AvatarGroup } from "@heroui/avatar";
import Avatar from "@/components/Avatar";
import { usePresence } from "@/app/hooks/usePresence";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

type Filters = {
  page?: string;
  size?: string;
  status?: keyof typeof Status;
  customer_id?: string;
  start_date?: string;
  end_date?: string;
};

export default function Orders() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams.toString());
  const { formatDecimal } = useHelpers();
  const [
    {
      activeCompany: { currency, tenant_id },
    },
  ] = useAppContext();
  const [filters, setFilters] = useState<Filters>({
    page: "0",
    size: "25",
    ...Array.from(searchParams.keys()).reduce(
      (a, v) => ({ ...a, [v]: searchParams.get(v) }),
      {}
    ),
  });
  const { data, isLoading, isFetching, refetch } = useSalesOrders(filters);
  const {
    data: highlights,
    refetch: highlightsRefetch,
    isFetching: highlightsLoading,
  } = useHighlights();

  const headers = [
    {
      field: "customer_account_number",
      headerName: "Account no.",
      renderCell: ({ row }: { row: any }) => (
        <Typography
          gap={0.5}
          variant="body2"
          fontWeight={500}
          display={"flex"}
          alignItems={"center"}
          height={"100%"}
          py={0.5}
        >
          {row?.customer_account_number}
        </Typography>
      ),
    },
    {
      field: "",
      width: 75,
      headerName: "",
      styles: { p: 0 },
      renderCell: ({ row }: { row: any }) => {
        return row?.multi_order_flag ? (
          <DotLottieReact
            src="/lottie/multiorders"
            style={{ height: 27 }}
            autoplay
            loop
          />
        ) : null;
      },
    },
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
          py={0.5}
        >
          {row?.customer_name}
        </Typography>
      ),
    },
    {
      field: "purchase_order_number",
      headerName: "Purchase order no.",
      width: 200,
      renderCell: ({ row }: { row: any }) => (
        <Typography
          gap={0.5}
          variant="body2"
          fontWeight={500}
          display={"flex"}
          alignItems={"center"}
          height={"100%"}
        >
          {row?.multi_order_flag ? "-" : row?.purchase_order_number}
        </Typography>
      ),
    },
    {
      width: 180,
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
        <>
          {row?.multi_order_flag ? (
            <Typography
              gap={0.5}
              variant="body2"
              fontWeight={500}
              display={"flex"}
              alignItems={"center"}
              justifyContent={"center"}
              height={"100%"}
            ></Typography>
          ) : (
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
              {formatDecimal(row?.price_details?.total)}
            </Typography>
          )}
        </>
      ),
    },
    {
      field: "status",
      headerName: "Status",
      headerStyles: { textAlign: "center" },
      styles: { textAlign: "center" },
      width: 200,
      renderCell: ({ row }: { row: any }) => {
        return row?.multi_order_flag ? (
          <Stack direction={"row"} justifyContent={"center"} gap={0.5} px={1.8}>
            {row?.sub_orders?.map(
              (order: { id: Key | null | undefined; status: string }) => (
                <StatusChip
                  key={order.id}
                  status={order.status as keyof typeof Status}
                  noLabel
                  styles={{ minWidth: 0, flex: 1 }}
                />
              )
            )}
          </Stack>
        ) : (
          <StatusChip status={row.status as keyof typeof Status} />
        );
      },
    },
    {
      field: "reviewed",
      width: 50,
      styles: { paddingLeft: 0 },
      renderCell: ({ row }: { row: SalesOrder & { open?: boolean } }) => {
        return row?.multi_order_flag
          ? null
          : row?.reviewed && (
              <Tooltip
                title={
                  row?.reviewed_by ? `Reviewed by ${row?.reviewed_by}` : ""
                }
              >
                <Box
                  component="img"
                  className="bg-white min-w-5 w-5 min-h-5 h-5 rounded-full"
                  src={`/icons/success.png`}
                  sx={{ objectFit: "contain" }}
                />
              </Tooltip>
            );
      },
    },
    {
      field: "presence",
      width: 50,
      styles: { paddingLeft: 0, paddingTop: 1, paddingBottom: 1 },
      renderCell: ({ row }: { row: SalesOrder & { open?: boolean } }) => {
        return row?.multi_order_flag ? (
          row.open ? (
            <ExpandLess />
          ) : (
            <ExpandMore />
          )
        ) : (
          <UserAvatarGroup salesOrderId={row?.id} />
        );
      },
    },
  ];
  const handleChangePage = (
    _event: React.ChangeEvent<unknown>,
    newPage: number
  ) => {
    setFilters((prev) => ({ ...prev, page: (newPage - 1).toString() }));
  };
  const handlePageSizeChange = (event: SelectChangeEvent) => {
    setFilters((prev) => ({ ...prev, size: event.target.value, page: "0" }));
  };

  const getFormattedAmount = useCallback(
    (value?: number, classNames?: string) => {
      const newValue = value?.toLocaleString(undefined, {
        minimumFractionDigits: 2,
      });
      const [number, decimal] = newValue?.split(".") || [""];
      return (
        <Stack direction="row" alignItems="center">
          <Circle sx={{ color: COLORS.BLUE_COLOR, fontSize: 16 }} />
          <Typography
            variant="h6"
            className={classNames}
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap={1}
          >
            {currency}
            {number}.
            {!!decimal && (
              <sup style={{ fontSize: 18, marginLeft: "-5px" }}>{decimal}</sup>
            )}
          </Typography>
        </Stack>
      );
    },
    [currency]
  );
  const updateQueryString = () => {
    const params = new URLSearchParams();
    Object.entries(filters).map(([name, value]) => {
      !!value && params.set(name, value);
    });
    router.push(pathname + "?" + params.toString());
  };
  const handleFilterChange = (newFilters: Filters) => {
    setFilters((prev) => ({ page: prev.page, size: prev.size, ...newFilters }));
  };
  useEffect(() => {
    refetch();
    updateQueryString();
  }, [filters, tenant_id]);
  useEffect(() => {
    highlightsRefetch();
  }, [tenant_id]);
  useEffect(() => {
    const queryFilters = Array.from(searchParams.keys()).reduce(
      (a, v) => ({ ...a, [v]: searchParams.get(v) }),
      {}
    );
    setFilters((prev) => ({
      page: prev.page,
      size: prev.size,
      ...queryFilters,
    }));
  }, [searchParams]);

  return (
    <>
      <OrdersHeader label="Sales orders" />
      <Stack gap={1}>
        {/* Highlights */}
        <Stack className="p-4">
          <Stack
            direction="row"
            justifyContent="space-between"
            className="mx-auto"
            sx={{ minWidth: "64rem" }}
          >
            {/* total order today */}
            <Stack>
              <Typography
                variant="h6"
                className="text-secondary-main text-center"
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={1}
              >
                {highlightsLoading ? (
                  <Skeleton variant="circular" width={20} height={20} />
                ) : (
                  <>
                    <Circle sx={{ color: COLORS.BLUE_COLOR, fontSize: 16 }} />
                    {highlights?.data?.total_orders_today}
                  </>
                )}
              </Typography>

              <Typography variant="caption">TOTAL ORDERS TODAY</Typography>
            </Stack>
            <Divider orientation="vertical" />
            {/* total order values today */}
            <Stack alignItems="center">
              {highlightsLoading ? (
                <Skeleton variant="circular" width={20} height={20} />
              ) : (
                getFormattedAmount(
                  highlights?.data?.total_orders_value_today,
                  "text-secondary-main text-center"
                )
              )}
              <Typography variant="caption">TOTAL ORDER VALUE TODAY</Typography>
            </Stack>
            <Divider orientation="vertical" />
            {/* average order value */}
            <Stack alignItems="center">
              {highlightsLoading ? (
                <Skeleton variant="circular" width={20} height={20} />
              ) : (
                getFormattedAmount(
                  highlights?.data?.average_order_value_this_week,
                  "text-secondary-main text-center"
                )
              )}
              <Typography variant="caption">AVERAGE ORDER VALUE</Typography>
              <Typography variant="caption" textAlign="center" lineHeight={1}>
                (Last 7 days)
              </Typography>
            </Stack>
            <Divider orientation="vertical" />
            {/* pending validation */}
            <Stack>
              <Typography
                variant="h6"
                display="flex"
                alignItems="center"
                justifyContent="center"
                gap={1}
                sx={{
                  color: (theme) =>
                    !highlights?.data?.pending_validation_orders_this_week
                      ? theme.palette.secondary.main
                      : COLORS.ORANGE_COLOR,
                }}
              >
                {highlightsLoading ? (
                  <Skeleton variant="circular" width={20} height={20} />
                ) : (
                  <>
                    <Circle
                      sx={{
                        color: !highlights?.data
                          ?.pending_validation_orders_this_week
                          ? COLORS.BLUE_COLOR
                          : COLORS.ORANGE_COLOR,
                        fontSize: 16,
                      }}
                    />
                    {highlights?.data?.pending_validation_orders_this_week}
                  </>
                )}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: (theme) =>
                    !highlights?.data?.pending_validation_orders_this_week
                      ? theme.palette.secondary.main
                      : COLORS.ORANGE_COLOR,
                }}
              >
                PENDING VALIDATION
              </Typography>
              <Typography
                variant="caption"
                textAlign="center"
                sx={{
                  color: (theme) =>
                    !highlights?.data?.pending_validation_orders_this_week
                      ? theme.palette.secondary.main
                      : COLORS.ORANGE_COLOR,
                  lineHeight: 1,
                }}
              >
                (Last 7 days)
              </Typography>
            </Stack>
          </Stack>
        </Stack>
        {/* filter and create order button */}
        <Stack direction="row" justifyContent={"space-between"}>
          <Stack
            direction="row"
            alignItems="center"
            flex={0.85}
            gap={2}
          ></Stack>
          <Stack direction={"row"} gap={1} alignItems={"center"}>
            <Filter appliedFilters={filters} onChange={handleFilterChange} />
            <motion.div
              className="bg-primary-light min-w-8 max-w-full rounded-full shadow-sm flex overflow-hidden"
              initial={{ width: "32px" }}
              whileHover={{ width: 140 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div whileHover="hover" className="flex-1">
                <Button
                  size="sm"
                  className="bg-primary-light w-full min-w-8 rounded-full shadow-sm"
                  onPress={() => router.push("/orders/entry")}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "4px",
                    padding: "0 6px",
                  }}
                >
                  <Add fontSize="small" className="text-primary-dark" />
                  <motion.p
                    variants={{
                      hover: {
                        opacity: 1,
                      },
                    }}
                    initial={{ opacity: 0 }}
                    transition={{ duration: 0.1 }}
                    style={{ whiteSpace: "nowrap", margin: 0 }}
                  >
                    Create Sales Order
                  </motion.p>
                </Button>
              </motion.div>
            </motion.div>
          </Stack>
        </Stack>
        <Table
          key={Math.random()}
          headers={headers}
          isLoading={isLoading || isFetching}
          data={isLoading || isFetching ? [] : data?.data?.content}
          getRowClasses={(row) =>
            row.status === "PROCESSING"
              ? ""
              : `hover:bg-primary-light cursor-pointer`
          }
          onRowClick={(row) =>
            row.status !== "PROCESSING" &&
            router.push(
              `/orders/${row.id}/${
                Status[row?.status as keyof typeof Status] ===
                Status.VALIDATION_NEEDED
                  ? "validate"
                  : Status[row?.status as keyof typeof Status] ===
                    Status.CUSTOMER_VALIDATION_NEEDED
                  ? "customer-validation"
                  : Status[row?.status as keyof typeof Status] === Status.FAILED
                  ? "failed"
                  : ""
              }?${params}`
            )
          }
          totalPages={data?.data?.totalPages}
          page={+(filters?.page || 0) + 1}
          pageSize={+(filters?.size || 25)}
          handleChangePage={handleChangePage}
          handlePageSizeChange={handlePageSizeChange}
          salesOrders
        />
        <Typography variant="caption">
          burnt average order entry speed :{" "}
          {highlights?.data?.order_processing_speed}s
        </Typography>
      </Stack>
    </>
  );
}

interface UserAvatarGroupProps {
  salesOrderId: string;
}

const UserAvatarGroup: React.FC<UserAvatarGroupProps> = ({ salesOrderId }) => {
  const [userAvatars, setUserAvatars] = useState([]);
  const [
    {
      activeCompany: { tenant_id },
    },
  ] = useAppContext();
  const { getSnapshot } = usePresence({ tenantId: tenant_id, salesOrderId });

  useEffect(() => {
    const unsubscribe = getSnapshot(setUserAvatars);
    return () => {
      unsubscribe?.();
    };
  }, []);

  return (
    <AvatarGroup
      max={1}
      total={userAvatars?.length - 1 || 0}
      isBordered={false}
      size="sm"
    >
      {userAvatars?.map((user: User) => (
        <Avatar
          classNames="w-6 h-6 text-tiny"
          key={user.id}
          fullName={user.full_name}
        />
      ))}
    </AvatarGroup>
  );
};
