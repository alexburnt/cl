import React, { useState } from "react";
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

const Details = () => {
  const [{ salesOrder, isSalesOrderPristine }] = useAppContext();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editType, setEditType] = useState<
    "name" | "address" | "deliverydate" | "purchaseorder"
  >();
  const [proceedToChangeCustomer, setProceedToChangeCustomer] = useState(false);

  const handleDiscardChanges = () => {
    setProceedToChangeCustomer(true);
    // discard state changes and reset sales order
  };
  return (
    <Stack overflow="hidden">
      <Typography
        variant="body1"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, fontSize: 18 }}
      >
        Order Details
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, my: 1 }}
      >
        Customer
      </Typography>
      <Stack sx={{ overflowY: "scroll" }}>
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
        <Stack gap={0.5} my={2}>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            Account Number
          </Typography>

          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {salesOrder?.customer_account_number}
          </Typography>
          <Stack gap={0.5}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
                Purchase Order Number
              </Typography>
              {salesOrder?.status !== "CANCELLED" && (
                <Button
                  className="bg-white"
                  isIconOnly
                  size="sm"
                  radius="full"
                  onPress={() => {
                    setEditType("purchaseorder");
                    onOpen();
                  }}
                >
                  <Edit className="text-primary-main" fontSize="small" />
                </Button>
              )}
            </Stack>

            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              {salesOrder?.purchase_order_number || "-"}
            </Typography>
          </Stack>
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
        </Stack>
        <hr />
        {/* shipping address */}
        <Stack gap={0.5} my={2}>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Typography variant="body2" sx={{ color: COLORS.LIGHT_BLUE_COLOR }}>
              Shipping Address
            </Typography>
            {salesOrder?.status !== "CANCELLED" && (
              <Button
                className="bg-white"
                isIconOnly
                size="sm"
                radius="full"
                onPress={() => {
                  setEditType("address");
                  onOpen();
                }}
              >
                <Edit className="text-primary-main" fontSize="small" />
              </Button>
            )}
          </Stack>
          <Typography
            variant="body2"
            sx={{ color: COLORS.DARK_GREY, whiteSpace: "normal" }}
            maxWidth={200}
          >
            {salesOrder?.shipping_address}
          </Typography>
        </Stack>
        <hr />
        <Stack gap={1.5} my={2}>
          <Typography variant="body2" sx={{ color: COLORS.LIGHT_BLUE_COLOR }}>
            Delivery Details
          </Typography>

          <Stack gap={0.5}>
            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              Order Date
            </Typography>

            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              {salesOrder?.sales_order_date?.split("T")?.[0]}
            </Typography>
          </Stack>
          <Stack gap={0.5}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
                Delivery Date
              </Typography>
              {salesOrder?.status !== "CANCELLED" && (
                <Button
                  className="bg-white"
                  isIconOnly
                  size="sm"
                  radius="full"
                  onPress={() => {
                    setEditType("deliverydate");
                    onOpen();
                  }}
                >
                  <Edit className="text-primary-main" fontSize="small" />
                </Button>
              )}
            </Stack>

            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              {salesOrder?.delivery_date}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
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
