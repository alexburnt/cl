import { Button } from "@heroui/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { useEffect, useState } from "react";
import { useChangeSalesOrderCustomer, useCustomersAddress } from "@/app/api";
import Stack from "@mui/material/Stack";
import CustomersAutocomplete from "../CustomersAutocomplete";
import { Customer } from "@/app/types";
import { Select, SelectItem } from "@heroui/select";
import { DatePicker } from "@heroui/date-picker";
import {
  CalendarDate,
  getLocalTimeZone,
  parseDate,
} from "@internationalized/date";
import { format, parse } from "date-fns";
import { useParams, useRouter } from "next/navigation";
import { useAppContext } from "@/app/hooks/useAppContext";
import { toast } from "sonner";

interface ChangeCustomerDetailsProps {
  onClose: () => void;
  type: "name" | "address" | "deliverydate";
}

const ChangeCustomerDetails = ({
  onClose,
  type,
}: ChangeCustomerDetailsProps) => {
  const router = useRouter();
  const params = useParams();
  const [{ salesOrder }, dispatch] = useAppContext();
  const [customer, setCustomer] = useState<Customer["id"]>(
    salesOrder?.customer_id || ""
  );
  const [fullCustomer, setFullCustomer] = useState<{
    customer_account_number: string;
    external_id: string;
    id: string;
    name: string;
    name_with_account_number: string;
  }>();
  const [address, setAddress] = useState<string>();
  const [deliveryDate, setDeliveryDate] = useState<CalendarDate>(
    parseDate(
      format(
        parse(salesOrder?.delivery_date || "", "dd/MM/yy", new Date()),
        "yyyy-MM-dd"
      )
    )
  );
  const {
    mutate: changeCustomer,
    isPending: changingCustomer,
    isSuccess: changedCustomer,
  } = useChangeSalesOrderCustomer();
  const {
    data: customerAddress,
    refetch: getCustomerAddress,
    isSuccess: addressSuccess,
    isFetching: addressFetching,
  } = useCustomersAddress(customer || "");

  const handleSubmit = () => {
    const date = format(deliveryDate.toDate(getLocalTimeZone()), "dd/MM/yy");
    const shipping_address = customerAddress?.data?.find(
      (addr) => addr.customer_shipping_address_id === address
    )?.customer_shipping_address;
    const data =
      type === "name"
        ? {
            customer_id: customer,
            customer_account_number: fullCustomer?.customer_account_number,
            customer_name: fullCustomer?.name,
            shipping_address_id: address,
            shipping_address,
            delivery_date: date,
          }
        : type === "address"
        ? {
            shipping_address_id: address,
            shipping_address,
            delivery_date: date,
          }
        : {
            delivery_date: date,
          };
    type === "name"
      ? changeCustomer(
          {
            salesOrderId: salesOrder.id || "",
            data,
          },
          {
            onSuccess: ({ display_message }) => {
              toast.success(display_message);
              if (type === "name") {
                router.push("/orders?" + params.toString());
              }
              onClose();
            },
          }
        )
      : dispatch({
          type: "UPDATE_SALES_ORDER",
          payload: data,
        });
    onClose();
  };

  useEffect(() => {
    if (customer) {
      setAddress("");
      getCustomerAddress();
    }
  }, [customer]);
  useEffect(() => {
    if (addressSuccess) {
      const value = customerAddress?.data;
      if (!!customer)
        setAddress(
          salesOrder?.customer_id === customer && !!salesOrder?.shipping_address
            ? value.find(
                (val) =>
                  val.customer_shipping_address === salesOrder.shipping_address
              )?.customer_shipping_address_id
            : value[0]?.customer_shipping_address_id
        );
    }
  }, [addressFetching, addressSuccess]);

  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">
            Change Customer
          </ModalHeader>
          <ModalBody className="py-0">
            <Stack gap={2}>
              {type !== "deliverydate" && (
                <>
                  <CustomersAutocomplete
                    props={{
                      label: "Customer",
                      value: salesOrder?.customer_name || "",
                      onSelectionChange: setCustomer,
                      onChangeWithFullCustomerDetails: setFullCustomer,
                      size: "sm",
                      isDisabled: type !== "name",
                      selectedKey: customer || "",
                      customerName: salesOrder?.customer_name || "",
                    }}
                  />
                  {/* address */}
                  <Select
                    aria-label="status"
                    classNames={{ trigger: "bg-transparent border" }}
                    className="w-full flex-1"
                    label="Address"
                    size="sm"
                    selectedKeys={[address || ""]}
                    onChange={(e) => setAddress(e.target.value)}
                    isLoading={addressFetching}
                  >
                    {customerAddress?.data?.map(
                      ({
                        customer_shipping_address,
                        customer_shipping_address_id,
                      }) => (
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
                </>
              )}

              <DatePicker
                label="Delivery Date"
                value={deliveryDate}
                classNames={{
                  inputWrapper: "bg-transparent shadow-none border",
                  calendar: "data-[selected=true]:bg-primary-main",
                }}
                onChange={(date) => date && setDeliveryDate(date)}
              />
            </Stack>
          </ModalBody>
          <ModalFooter>
            <Button className="border bg-transparent" onPress={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-primary-main text-white"
              onPress={handleSubmit}
              isDisabled={
                type === "deliverydate" ? false : !customer || !address
              }
            >
              Update{type === "name" ? " And Reprocess" : ""}
            </Button>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  );
};

export { ChangeCustomerDetails };
