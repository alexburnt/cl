import React, { useState } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/app/Theme";
import { SalesOrder } from "@/app/types";
import { Button } from "@nextui-org/button";
import { useDisclosure } from "@nextui-org/modal";
import { ChangeCustomerDetails } from "../Modals/ChangeCustomer";
import { ModalDialog } from "../Modals/ModalDialog";
import { Edit } from "@mui/icons-material";

const Details = ({ order }: { order?: SalesOrder }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editType, setEditType] = useState<
    "name" | "address" | "deliverydate"
  >();
  return (
    <Stack overflow="hidden">
      <Typography
        variant="body1"
        sx={{ color: COLORS.LIGHT_BLUE_COLOR, fontSize: 18 }}
      >
        Order details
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
            {order?.customer_name}
          </Typography>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {order?.customer_email?.[0]}
          </Typography>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {order?.customer_phone?.[0]}
          </Typography>
        </Stack>
        <Stack gap={0.5} my={2}>
          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            Account number
          </Typography>

          <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
            {order?.customer_account_number}
          </Typography>
          <Stack alignItems="flex-end">
            <Button
              variant="bordered"
              className="border"
              onPress={() => {
                setEditType("name");
                onOpen();
              }}
            >
              Change customer
            </Button>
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
              Shipping address
            </Typography>
            <Button
              className="bg-white border"
              isIconOnly
              size="sm"
              radius="full"
              onClick={() => {
                setEditType("address");
                onOpen();
              }}
            >
              <Edit className="text-primary-main" fontSize="small" />
            </Button>
          </Stack>
          <Typography
            variant="body2"
            sx={{ color: COLORS.DARK_GREY, whiteSpace: "normal" }}
            maxWidth={200}
          >
            {order?.shipping_address}
          </Typography>
        </Stack>
        <hr />
        <Stack gap={1.5} my={2}>
          <Typography variant="body2" sx={{ color: COLORS.LIGHT_BLUE_COLOR }}>
            Delivery details
          </Typography>

          <Stack gap={0.5}>
            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              Order date
            </Typography>

            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              {order?.sales_order_date?.split(" ")?.[0]}
            </Typography>
          </Stack>
          <Stack gap={0.5}>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
                Delivery date
              </Typography>
              <Button
                className="bg-white border"
                isIconOnly
                size="sm"
                radius="full"
                onClick={() => {
                  setEditType("deliverydate");
                  onOpen();
                }}
              >
                <Edit className="text-primary-main" fontSize="small" />
              </Button>
            </Stack>

            <Typography variant="body2" sx={{ color: COLORS.DARK_GREY }}>
              {order?.delivery_date}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
      <ModalDialog
        open={isOpen}
        onClose={onClose}
        classNames={{ wrapper: "z-[1201]" }}
      >
        <ChangeCustomerDetails
          {...{
            onClose,
            order,
            type: editType || "address",
          }}
        />
      </ModalDialog>
    </Stack>
  );
};

export default Details;
