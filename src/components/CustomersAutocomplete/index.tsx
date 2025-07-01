import React, { useEffect, useState } from "react";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { useCustomers } from "@/app/api";
import { Customer } from "@/app/types";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";

interface ICustomerAutocomplete {
  props?: any;
}

const CustomersAutocomplete = ({ props }: ICustomerAutocomplete) => {
  const [search, setSearch] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
  const {
    data: customers,
    isFetching,
    refetch,
  } = useCustomers(encodeURIComponent(debouncedValue));
  let timer: NodeJS.Timeout | undefined;

  useEffect(() => {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      setDebouncedValue(search);
    }, 500);
    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  useEffect(() => {
    if (debouncedValue) {
      props?.onOptionsChange?.(debouncedValue);
      refetch();
    }
  }, [debouncedValue]);

  useEffect(() => {
    if (!!props?.selectedKey && !debouncedValue && !!props?.customerName) {
      setDebouncedValue(props?.customerName);
    }
  }, [props?.selectedKey]);
  return (
    <Autocomplete
      inputProps={{
        classNames: { inputWrapper: "bg-transparent shadow-none border" },
      }}
      listboxProps={{
        emptyContent: "No results found. Try different keyword.",
      }}
      aria-label="customer autocomplete"
      items={customers?.data || []}
      onInputChange={setSearch}
      isLoading={isFetching}
      {...props}
      onSelectionChange={(e) => {
        props?.onChangeWithFullCustomerDetails?.(
          customers?.data?.find((cust) => cust.id === e)
        );
        props?.onSelectionChange?.(e);
      }}
      itemHeight={52}
    >
      {(customer: Customer) => (
        <AutocompleteItem key={customer.id} textValue={customer.name}>
          <Stack flex={1} alignItems="flex-start">
            <Typography variant="body2">{customer.name}</Typography>
            <Typography variant="caption" sx={{ color: COLORS.GREY_TEXT }}>
              {customer.name_with_account_number}
            </Typography>
          </Stack>
        </AutocompleteItem>
      )}
    </Autocomplete>
  );
};

export default CustomersAutocomplete;
