import { FilterList } from "@mui/icons-material";
import { Button } from "@nextui-org/button";
import { Popover, PopoverContent, PopoverTrigger } from "@nextui-org/popover";
import { useCustomers, useSalesOrderStatuses } from "@/app/api";
import React, { useEffect, useState } from "react";
import { Select, SelectItem } from "@nextui-org/select";
import { Status } from "@/app/utils/constants";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DateRangePicker } from "@nextui-org/date-picker";
import { format } from "date-fns";
import { getLocalTimeZone, today } from "@internationalized/date";
import { Badge, Divider } from "@mui/material";
import { useAppContext } from "@/app/hooks/useAppContext";

type Filters = {
  status?: keyof typeof Status;
  customer_id?: string;
  start_date?: string;
  end_date?: string;
};

const Filter = ({ onChange }: { onChange: (filters: Filters) => void }) => {
  const [{ activeCompany }] = useAppContext();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<any>(null);
  const [dateRangeOpen, setDateRangeOpen] = useState(false);
  const [apiFilters, setApiFilters] = useState<Filters>({});
  const [filters, setFilters] = useState<Filters>({});
  const {
    data: customers,
    isLoading: customerLoading,
    refetch: refetchCustomers,
  } = useCustomers();
  const { data: statuses } = useSalesOrderStatuses();
  const handleDateRangeReset = () => {
    setDate(null);
    setDateRangeOpen(false);
  };
  useEffect(() => {
    refetchCustomers();
  }, [activeCompany]);

  const clearAllFilters = () => {
    setDate(null);
    setFilters({});
    setOpen(false);
    setApiFilters({});
    onChange({});
  };
  const applyFilters = () => {
    setOpen(false);
    setApiFilters(filters);
    onChange(filters);
  };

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
    <Popover placement="bottom-end" isOpen={open} onOpenChange={setOpen}>
      <Badge
        badgeContent={Object.values(apiFilters)?.length > 1 ? 1 : 0}
        overlap="circular"
        variant="dot"
        color="error"
        slotProps={{
          badge: {
            style: { zIndex: 12 },
          },
        }}
      >
        <PopoverTrigger>
          <Button
            isIconOnly
            size="sm"
            radius="full"
            className="bg-primary-light border"
          >
            <FilterList fontSize="small" />
          </Button>
        </PopoverTrigger>
      </Badge>
      <PopoverContent className="min-w-60">
        <Stack gap={2} p={2}>
          <Typography fontWeight={600}>Filters</Typography>
          {/* customers */}
          <Select
            size="sm"
            aria-label="customer"
            placeholder="Customer"
            classNames={{ trigger: "bg-transparent border shadow-none" }}
            className="w-full flex-1"
            selectedKeys={[filters.customer_id || ""]}
            renderValue={(items) => (
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                gap={1}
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
          <Divider />
          {/* status */}
          <Select
            size="sm"
            aria-label="status"
            classNames={{ trigger: "bg-transparent border shadow-none" }}
            className="w-full flex-1"
            placeholder="Status"
            selectedKeys={[filters.status || ""]}
            renderValue={(items) => (
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                gap={1}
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
            {statuses?.data?.map(({ key, label }) => (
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
                {label}
              </SelectItem>
            )) ?? []}
          </Select>
          {/* date */}
          <DateRangePicker
            isOpen={dateRangeOpen}
            onOpenChange={setDateRangeOpen}
            size="sm"
            aria-label="order date"
            value={date}
            classNames={{
              inputWrapper:
                "bg-transparent border shadow-none hover:bg-primary-light",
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
          <Stack direction="row" justifyContent="space-between" mt={1}>
            <Button
              className="text-md"
              size="sm"
              variant="flat"
              onPress={clearAllFilters}
            >
              Clear
            </Button>
            <Button
              className="bg-primary-main text-white text-md"
              size="sm"
              onPress={applyFilters}
            >
              Apply
            </Button>
          </Stack>
        </Stack>
      </PopoverContent>
    </Popover>
  );
};

export default Filter;
