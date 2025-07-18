import { Button } from "@heroui/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { useMemo, useState } from "react";
import { useChangeSalesOrderCustomer } from "@/app/api";
import Stack from "@mui/material/Stack";
import CustomersAutocomplete from "../CustomersAutocomplete";
import { Customer } from "@/app/types";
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
import TextField from "@mui/material/TextField";
import ShippingAddress from "../ShippingAddress";

interface ChangeCustomerDetailsProps {
  onClose: () => void;
  type: "name" | "address" | "deliverydate" | "purchaseorder";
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
  const [address, setAddress] = useState({
    shipping_address_id: salesOrder?.shipping_address_id || "",
    shipping_address: salesOrder?.shipping_address || "",
  });
  const [deliveryDate, setDeliveryDate] = useState<CalendarDate>(
    parseDate(
      format(
        parse(salesOrder?.delivery_date || "", "dd/MM/yy", new Date()),
        "yyyy-MM-dd"
      )
    )
  );
  const [purchaseOrderNumber, setPurchaseOrderNumber] = useState(
    salesOrder?.purchase_order_number
  );
  const {
    mutate: changeCustomer,
    isPending: changingCustomer,
    isSuccess: changedCustomer,
  } = useChangeSalesOrderCustomer();

  const handleSubmit = () => {
    const date = format(deliveryDate.toDate(getLocalTimeZone()), "dd/MM/yy");
    const data =
      type === "name"
        ? {
            customer_id: customer,
            customer_account_number: fullCustomer?.customer_account_number,
            customer_name: fullCustomer?.name,
            shipping_address_id: address.shipping_address_id,
            shipping_address: address.shipping_address,
            delivery_date: format(
              deliveryDate.toDate(getLocalTimeZone()),
              "dd-MM-yyyy"
            ),
          }
        : type === "address"
        ? {
            shipping_address_id: address.shipping_address_id,
            shipping_address: address.shipping_address,
            delivery_date: date,
          }
        : type === "deliverydate"
        ? {
            delivery_date: date,
          }
        : { purchase_order_number: purchaseOrderNumber };
    if (type === "name") {
      changeCustomer(
        {
          salesOrderId: salesOrder.id || "",
          data,
        },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            router.push("/orders?" + params.toString());
            onClose();
          },
        }
      );
    } else {
      dispatch({
        type: "UPDATE_SALES_ORDER",
        payload: data,
      });
      onClose();
    }
  };

  const title = useMemo(
    () =>
      type === "name"
        ? "customer"
        : type === "address"
        ? "address"
        : type === "deliverydate"
        ? "delivery date"
        : "purchase order number",
    [type]
  );

  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">
            Change {title}
          </ModalHeader>
          <ModalBody className="py-0">
            {type === "purchaseorder" ? (
              <Stack>
                <TextField
                  variant="outlined"
                  size="small"
                  sx={{ minHeight: 40, fontSize: 14 }}
                  InputLabelProps={{ style: { fontSize: 14 } }}
                  inputProps={{
                    style: { fontSize: 14 },
                  }}
                  value={purchaseOrderNumber}
                  onChange={(e) => setPurchaseOrderNumber(e.target.value)}
                />
              </Stack>
            ) : (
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
                    <ShippingAddress
                      customerId={customer}
                      onSelectChangeWithFullObject={(e: any) =>
                        setAddress((prevValue) => ({
                          ...prevValue,
                          shipping_address: e.customer_shipping_address,
                          shipping_address_id: e.customer_shipping_address_id,
                        }))
                      }
                      selectedKey={address?.shipping_address_id}
                      label="Shipping Address"
                    />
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
            )}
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
