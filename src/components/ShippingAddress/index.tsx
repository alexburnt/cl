import { useCustomersAddress } from "@/app/api";
import { CustomerAddress } from "@/app/types";
import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import Typography from "@mui/material/Typography";
import React, { useEffect, useState } from "react";

const ShippingAddress = ({
  customerId,
  ...props
}: {
  customerId?: string;
  onSelectionChange?: (e: string) => void;
  onSelectChangeWithFullObject?: (e: {
    customer_shipping_address_id: string;
    customer_shipping_address: string;
  }) => void;
  selectedKey?: string;
  label?: string;
}) => {
  const [addresses, setAddresses] = useState<CustomerAddress[]>([]);
  const [isSetDefaultValue, setIsSetDefaultValue] = useState<boolean>(false);
  const {
    data: customerAddress,
    refetch: getCustomerAddress,
    isSuccess: addressSuccess,
    isFetching: addressFetching,
  } = useCustomersAddress(customerId || "");
  const onSearchChange = (searchText: string) => {
    const filteredAddresses = customerAddress?.data?.filter(
      (address: CustomerAddress) =>
        address?.customer_shipping_address
          ?.toLowerCase()
          ?.includes(searchText.toLowerCase())
    );
    setAddresses(filteredAddresses || []);
  };

  useEffect(() => {
    if (customerId) {
      getCustomerAddress();
      //   setIsSetDefaultValue(true);
    }
  }, [customerId, getCustomerAddress]);
  useEffect(() => {
    if (addressSuccess && customerAddress) {
      setAddresses(
        customerAddress?.data
        // .filter((address: CustomerAddress) =>
        //   address?.customer_shipping_address_id
        //     ?.toLowerCase()
        //     ?.includes(props?.selectedKey?.toLowerCase())
        // ) || []
      );
    }
  }, [addressSuccess, customerAddress, addressFetching]);
  //   useEffect(() => {
  //     if (isSetDefaultValue && addresses.length > 0) {
  //       setValue(addresses[0]?.customer_shipping_address_id || "");
  //       setIsSetDefaultValue(false);
  //     }
  //   }, [isSetDefaultValue, addresses]);
  return (
    <Autocomplete
      inputProps={{
        classNames: { inputWrapper: "bg-transparent shadow-none border" },
      }}
      listboxProps={{
        emptyContent: "No results found. Try different keyword.",
      }}
      label={props?.label}
      aria-label="customer address autocomplete"
      items={addresses}
      isLoading={addressFetching}
      onInputChange={onSearchChange}
      selectedKey={props?.selectedKey}
      onSelectionChange={(e) => {
        props?.onSelectionChange?.(e as string);
        props?.onSelectChangeWithFullObject?.({
          customer_shipping_address_id: e as string,
          customer_shipping_address:
            addresses.find(
              (address) => address.customer_shipping_address_id === e
            )?.customer_shipping_address || "",
        });
      }}
      itemHeight={52}
    >
      {(customer: CustomerAddress) => (
        <AutocompleteItem
          key={customer.customer_shipping_address_id}
          textValue={customer.customer_shipping_address}
        >
          <Typography variant="body2">
            {customer.customer_shipping_address}
          </Typography>
        </AutocompleteItem>
      )}
    </Autocomplete>
  );
};

export default ShippingAddress;
