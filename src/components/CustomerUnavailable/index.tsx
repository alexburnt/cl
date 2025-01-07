import {
  useCustomerConfirm,
  useCustomersAddress,
  useRefreshCustomers,
} from "@/app/api";
import { COLORS } from "@/app/Theme";
import { Customer } from "@/app/types";
import { Refresh } from "@mui/icons-material";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Button } from "@nextui-org/button";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import CustomersAutocomplete from "../CustomersAutocomplete";
import { Select, SelectItem } from "@nextui-org/select";

const CustomerUnavailable = ({
  salesOrder_id,
  style,
}: {
  salesOrder_id: string;
  style: any;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryParams = new URLSearchParams(searchParams.toString());
  const { mutate: refresh, isPending: refreshingCustomers } =
    useRefreshCustomers();
  const [customer, setCustomer] = useState<string>();
  const {
    mutate: confirm,
    isPending: confirming,
    isSuccess: confirmed,
  } = useCustomerConfirm();
  const [address, setAddress] = useState<string>();
  const {
    data: customerAddress,
    refetch: getCustomerAddress,
    isSuccess: addressSuccess,
    isFetching: addressFetching,
  } = useCustomersAddress(customer || "");
  const handleRefresh = () => {
    refresh(undefined, {
      onSuccess: ({ display_message }) => {
        toast.success(display_message);
      },
      onError: (error) => {
        toast.error(
          (error as any).display_message || (error as any).internal_message
        );
        console.error("Failed to refresh customers", error);
      },
    });
  };
  const handleSubmit = () => {
    if (customer) {
      confirm(
        {
          salesOrder_id,
          customer_id: customer,
          customer_shipping_address_id: address || "",
        },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
          },
          onError: (error) => {
            toast.error(
              (error as any).display_message || (error as any).internal_message
            );
            console.error("Failed to confirm customer", error);
          },
        }
      );
    }
  };
  useEffect(() => {
    if (confirmed) {
      router.push(`/orders?${queryParams}`);
    }
  }, [confirmed]);

  useEffect(() => {
    if (customer) {
      setAddress("");
      getCustomerAddress();
    }
  }, [customer]);
  useEffect(() => {
    if (addressSuccess) {
      const value = customerAddress?.data;
      if (value?.length === 1 && !!customer)
        setAddress(value[0]?.customer_shipping_address_id);
    }
  }, [addressFetching, addressSuccess]);
  return (
    <Stack gap={2} sx={style}>
      <Typography variant="h6">
        burnt was unable to detect the customer.
      </Typography>
      <Typography variant="body1" sx={{ color: COLORS.DARK_GREY }}>
        Please assign a customer to this email from the drop down below.
      </Typography>
      <Typography variant="body1" sx={{ color: COLORS.DARK_GREY }}>
        If the customer you&apos;re searching for is not listed, kindly verify
        their presence in the ERP system, then return and refresh the page.
      </Typography>
      <Stack direction="row" gap={1}>
        <CustomersAutocomplete
          props={{
            label: "Customer",
            size: "sm",
            defaultInputValue: customer,
            onSelectionChange: (value: string) => setCustomer(value),
          }}
        />
        <Button
          isIconOnly
          className="rounded-full bg-primary-light"
          onClick={handleRefresh}
          title="Refresh list"
          isLoading={refreshingCustomers}
        >
          <Refresh className="hover:rotate-180 !transition-transform ease-linear" />
        </Button>
      </Stack>
      {/* address */}
      <Select
        aria-label="status"
        classNames={{ trigger: "bg-transparent border" }}
        className="w-full flex-1"
        placeholder="Address"
        selectedKeys={[address || ""]}
        onChange={(e) => setAddress(e.target.value)}
        isLoading={addressFetching}
      >
        {customerAddress?.data?.map(
          ({ customer_shipping_address, customer_shipping_address_id }) => (
            <SelectItem
              key={customer_shipping_address_id}
              className="capitalize"
              classNames={{
                base: [
                  "data-[hover=true]:bg-secondary-light",
                  "data-[selectable=true]:focus:bg-secondary-light",
                ],
              }}
            >
              {customer_shipping_address}
            </SelectItem>
          )
        ) ?? []}
      </Select>
      <Stack
        direction={"row"}
        justifyContent={"flex-end"}
        gap={1}
        alignItems={"center"}
        py={2}
      >
        <Button
          variant="solid"
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          onClick={handleSubmit}
          isLoading={confirming}
          isDisabled={!customer || !address}
        >
          Confirm
        </Button>
      </Stack>
    </Stack>
  );
};

export default CustomerUnavailable;
