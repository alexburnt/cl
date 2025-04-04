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
import { Customer, SalesOrder } from "@/app/types";
import { Select, SelectItem } from "@heroui/select";
import { DatePicker } from "@heroui/date-picker";
import {
  CalendarDate,
  getLocalTimeZone,
  parseDate,
} from "@internationalized/date";
import { format, parse } from "date-fns";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface ChangeCustomerDetailsProps {
  onClose: () => void;
  order?: SalesOrder;
  type: "name" | "address" | "deliverydate";
}

const ChangeCustomerDetails = ({
  order,
  onClose,
  type,
}: ChangeCustomerDetailsProps) => {
  const router = useRouter();
  const [customer, setCustomer] = useState<Customer["id"]>(
    order?.customer_id || ""
  );
  const [address, setAddress] = useState<string>();
  const [deliveryDate, setDeliveryDate] = useState<CalendarDate>(
    parseDate(
      format(
        parse(order?.delivery_date || "", "dd/MM/yy", new Date()),
        "yyyy-MM-dd"
      )
    )
  );

  const {
    data: customerAddress,
    refetch: getCustomerAddress,
    isSuccess: addressSuccess,
    isFetching: addressFetching,
  } = useCustomersAddress(customer || "");
  const {
    mutate: changeCustomer,
    isPending: changingCustomer,
    isSuccess: changedCustomer,
  } = useChangeSalesOrderCustomer();

  const handleSubmit = () => {
    const params = new URLSearchParams();
    const date = format(deliveryDate.toDate(getLocalTimeZone()), "dd-MM-yyyy");
    const salesOrderId = order?.id || "";
    const data =
      type === "name"
        ? {
            customer_id: customer,
            shipping_address_id: address,
            delivery_date: date,
          }
        : type === "address"
        ? {
            shipping_address_id: address,
            delivery_date: date,
          }
        : {
            delivery_date: date,
          };
    changeCustomer(
      {
        salesOrderId,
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
    );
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
          order?.customer_id === customer && !!order?.shipping_address
            ? value.find(
                (val) =>
                  val.customer_shipping_address === order.shipping_address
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
            Change customer
          </ModalHeader>
          <ModalBody className="py-0">
            <Stack gap={2}>
              {type !== "deliverydate" && (
                <>
                  <CustomersAutocomplete
                    props={{
                      label: "Customer",
                      value: order?.customer_name || "",
                      onSelectionChange: setCustomer,
                      size: "sm",
                      isDisabled: type !== "name",
                      selectedKey: customer || "",
                      customerName: order?.customer_name || "",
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
              isLoading={changingCustomer}
              isDisabled={
                type === "deliverydate" ? false : !customer || !address
              }
            >
              Update{type === "name" ? " and reprocess" : ""}
            </Button>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  );
};

export { ChangeCustomerDetails };
