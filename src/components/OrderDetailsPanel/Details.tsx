import React, { useEffect, useState } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";
import { Button } from "@heroui/button";
import { useDisclosure } from "@heroui/modal";
import { ChangeCustomerDetails } from "../Modals/ChangeCustomer";
import { ModalDialog } from "../Modals/ModalDialog";
import { Edit } from "@mui/icons-material";
import { useAppContext } from "@/app/hooks/useAppContext";
import UnsavedChanges from "../Modals/UnsavedChanges";
import { TextField } from "@mui/material";
import { DatePicker } from "@heroui/date-picker";
import { getLocalTimeZone, parseDate } from "@internationalized/date";
import { format, parse } from "date-fns";
import { Select, SelectItem } from "@heroui/select";
import { useCustomersAddress } from "@/app/api";

const Details = () => {
  const [{ salesOrder, isSalesOrderPristine }, dispatch] = useAppContext();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isEdit, setIsEdit] = useState(false);
  const [editedValue, setEditedValue] = useState({
    purchase_order_number: salesOrder.purchase_order_number || "",
    shipping_address: salesOrder.shipping_address,
    delivery_date: !!salesOrder?.delivery_date
      ? parseDate(
          format(
            parse(salesOrder?.delivery_date, "dd/MM/yy", new Date()),
            "yyyy-MM-dd"
          )
        )
      : null,
  });
  const [editType, setEditType] = useState<
    "name" | "address" | "deliverydate" | "purchaseorder"
  >();
  const [proceedToChangeCustomer, setProceedToChangeCustomer] = useState(false);

  const handleDiscardChanges = () => {
    setProceedToChangeCustomer(true);
    // discard state changes and reset sales order
  };
  const handleEditChange = (e: any) => {
    const name = e.target.name;
    const value = e.target.value;
    setEditedValue((prevValue) => ({ ...prevValue, [name]: value }));
  };
  const handleSubmit = () => {
    const date = !!editedValue.delivery_date
      ? format(editedValue.delivery_date.toDate(getLocalTimeZone()), "dd/MM/yy")
      : "";
    const shipping_address = customerAddress?.data?.find(
      (addr) =>
        addr.customer_shipping_address_id === editedValue.shipping_address
    )?.customer_shipping_address;
    const data = {
      shipping_address_id: editedValue.shipping_address,
      shipping_address,
      delivery_date: date,
      purchase_order_number: editedValue.purchase_order_number,
    };
    dispatch({
      type: "UPDATE_SALES_ORDER",
      payload: data,
    });
    setIsEdit(false);
  };

  const {
    data: customerAddress,
    refetch: getCustomerAddress,
    isSuccess: addressSuccess,
    isFetching: addressFetching,
  } = useCustomersAddress(salesOrder.customer_id || "");

  useEffect(() => {
    if (salesOrder.customer_id) {
      getCustomerAddress();
    }
  }, [salesOrder.customer_id]);
  useEffect(() => {
    if (addressSuccess) {
      const value = customerAddress?.data;
      if (!!salesOrder.customer_id)
        setEditedValue((prevValue) => ({
          ...prevValue,
          shipping_address: value.find(
            (val) =>
              val.customer_shipping_address === salesOrder.shipping_address
          )?.customer_shipping_address_id,
        }));
    }
  }, [addressFetching, addressSuccess]);
  return (
    <Stack overflow="hidden" flex={1}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography
          variant="body1"
          sx={{ color: COLORS.LIGHT_BLUE_COLOR, fontSize: 18 }}
        >
          Order Details
        </Typography>
      </Stack>
      <Typography
        variant="body2"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, my: 1 }}
      >
        Customer
      </Typography>
      <Stack gap={1} flex={1} sx={{ overflowY: "scroll" }}>
        {/* customer details */}
        <Stack gap={0.5}>
          <Typography
            variant="body2"
            sx={{ color: (theme) => theme.palette.text.primary }}
          >
            {salesOrder?.customer_name}
          </Typography>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {salesOrder?.customer_email?.[0]}
          </Typography>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {salesOrder?.customer_phone?.[0]}
          </Typography>
        </Stack>
        <Stack gap={0.5}>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            Account Number
          </Typography>

          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {salesOrder?.customer_account_number}
          </Typography>
        </Stack>
        <Stack gap={0.5}>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            Order Date
          </Typography>

          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {salesOrder?.sales_order_date?.split("T")?.[0]}
          </Typography>
        </Stack>
        <hr />
        <Stack gap={0.5}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="body2" sx={{ color: COLORS.LIGHT_BLUE_COLOR }}>
              Purchase Order Number
            </Typography>
            {!isEdit ? (
              <Button
                className="bg-white"
                isIconOnly
                size="sm"
                radius="full"
                onPress={() => {
                  setIsEdit(true);
                }}
              >
                <Edit
                  className="text-primary-main"
                  fontSize="small"
                  sx={{ width: 14, height: 14 }}
                />
              </Button>
            ) : null}
          </Stack>

          {isEdit ? (
            <TextField
              size="small"
              value={editedValue?.purchase_order_number}
              name="purchase_order_number"
              onChange={handleEditChange}
              inputProps={{
                sx: {
                  paddingTop: 0.5,
                  paddingBottom: 0.5,
                },
              }}
            />
          ) : (
            <Typography
              variant="body2"
              sx={{ color: (theme) => theme.palette.text.primary }}
            >
              {salesOrder?.purchase_order_number || "-"}
            </Typography>
          )}
        </Stack>
        {/* shipping address */}
        <Stack gap={0.5}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="body2" sx={{ color: COLORS.LIGHT_BLUE_COLOR }}>
              Shipping Address
            </Typography>
          </Stack>
          {isEdit ? (
            /* address */
            <Select
              aria-label="status"
              classNames={{ trigger: "bg-transparent border" }}
              className="w-full flex-1"
              size="sm"
              name="shipping_address"
              selectedKeys={[editedValue.shipping_address || ""]}
              onChange={handleEditChange}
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
                      title: "whitespace-normal",
                    }}
                  >
                    {customer_shipping_address}
                  </SelectItem>
                )
              ) ?? []}
            </Select>
          ) : (
            <Typography
              variant="body2"
              sx={{
                color: (theme) => theme.palette.text.primary,
                whiteSpace: "normal",
              }}
              maxWidth={200}
            >
              {salesOrder?.shipping_address}
            </Typography>
          )}
        </Stack>
        {/* Delivery Date */}
        <Stack gap={1.5} my={2}>
          <Stack gap={0.5}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography
                variant="body2"
                sx={{ color: COLORS.LIGHT_BLUE_COLOR }}
              >
                Delivery Date
              </Typography>
            </Stack>

            {isEdit ? (
              <DatePicker
                size="sm"
                value={editedValue.delivery_date}
                classNames={{
                  inputWrapper: "bg-transparent shadow-none border",
                  calendar: "data-[selected=true]:bg-primary-main",
                }}
                name="delivery_date"
                onChange={(date) => {
                  setEditedValue((prevValue) => ({
                    ...prevValue,
                    delivery_date: date!,
                  }));
                }}
              />
            ) : (
              <Typography
                variant="body2"
                sx={{ color: (theme) => theme.palette.text.primary }}
              >
                {salesOrder?.delivery_date}
              </Typography>
            )}
          </Stack>
        </Stack>
        {isEdit && (
          <Stack direction={"row"} justifyContent={"flex-end"} gap={0.5}>
            <Button
              className="bg-primary-light border"
              size="md"
              radius="md"
              onPress={() => setIsEdit(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-primary-main border text-white"
              size="md"
              radius="md"
              onPress={handleSubmit}
            >
              Save
            </Button>
          </Stack>
        )}
      </Stack>
      {!isEdit && (
        <Stack alignItems="flex-end">
          {salesOrder?.status !== "CANCELLED" && (
            <Button
              variant="bordered"
              className="border"
              onPress={() => {
                setEditType("name");
                onOpen();
              }}
            >
              Change Customer
            </Button>
          )}
        </Stack>
      )}
      <ModalDialog
        open={isOpen}
        onClose={onClose}
        classNames={{ wrapper: "z-[1201]" }}
      >
        {editType === "name" &&
        !isSalesOrderPristine &&
        !proceedToChangeCustomer ? (
          <UnsavedChanges onAction={handleDiscardChanges} />
        ) : (
          <ChangeCustomerDetails
            {...{
              onClose,
              type: editType || "address",
            }}
          />
        )}
      </ModalDialog>
    </Stack>
  );
};

export default Details;
