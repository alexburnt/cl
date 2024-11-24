import {
  useCustomerConfirm,
  useCustomers,
  useRefreshCustomers,
} from "@/app/api";
import { COLORS } from "@/app/Theme";
import { Customer } from "@/app/types";
import { Refresh } from "@mui/icons-material";
import Autocomplete from "@mui/material/Autocomplete";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Button } from "@nextui-org/button";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const CustomerUnavailable = ({
  salesOrder_id,
  style,
}: {
  salesOrder_id: string;
  style: any;
}) => {
  const router = useRouter();
  const { mutate: refresh, isPending: refreshingCustomers } =
    useRefreshCustomers();
  const [customer, setCustomer] = useState<Customer>();
  const { data, isLoading: customerLoading } = useCustomers();
  const {
    mutate: confirm,
    isPending: confirming,
    isSuccess: confirmed,
  } = useCustomerConfirm();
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
        { salesOrder_id, customer_id: customer.id },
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
      router.push("/");
    }
  }, [confirmed]);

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
        <Autocomplete
          sx={{ flex: 1 }}
          size="small"
          value={customer}
          options={data?.data || []}
          getOptionLabel={(option) => option.name}
          renderInput={(params) => <TextField {...params} label="Customer" />}
          onChange={(_e, newValue) => {
            if (newValue) {
              setCustomer(newValue);
            }
          }}
          disabled={customerLoading}
          disableClearable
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
          isDisabled={!customer}
        >
          Confirm
        </Button>
      </Stack>
    </Stack>
  );
};

export default CustomerUnavailable;
