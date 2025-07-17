import { useCustomerConfirm, useRefreshCustomers } from "@/app/api";
import { COLORS } from "@/app/Theme";
import { Refresh } from "@mui/icons-material";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Button } from "@heroui/button";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import CustomersAutocomplete from "../CustomersAutocomplete";
import ShippingAddress from "../ShippingAddress";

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

  return (
    <Stack gap={2} sx={style}>
      <Typography variant="h6">
        Burnt Was Unable To Detect The Customer.
      </Typography>
      <Typography variant="body1" sx={{ color: COLORS.DARK_GREY }}>
        Please Assign A Customer To This Email From The Drop Down Below.
      </Typography>
      <Typography variant="body1" sx={{ color: COLORS.DARK_GREY }}>
        If The Customer You&apos;re Searching For Is Not Listed, Kindly Verify
        Their Presence In The ERP System, Then Return And Refresh The Page.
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
          onPress={handleRefresh}
          title="Refresh list"
          isLoading={refreshingCustomers}
        >
          <Refresh className="hover:rotate-180 !transition-transform ease-linear" />
        </Button>
      </Stack>
      {/* address */}
      <ShippingAddress
        customerId={customer}
        onSelectionChange={(e: string) => setAddress(e)}
        selectedKey={address}
        label="Shipping Address"
      />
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
