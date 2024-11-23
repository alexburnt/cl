import Stack from "@mui/material/Stack";
import { useEffect, useState } from "react";
import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalContent,
} from "@nextui-org/modal";
import { Button } from "@nextui-org/button";
import { SalesOrder, SalesOrderItem } from "@/app/types";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { useUnits, useUpdateSalesOrderItem } from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import { InputLabel, Typography } from "@mui/material";
import { Spinner } from "@nextui-org/spinner";
import { toast } from "sonner";

interface EditItemProps {
  customerId: string;
  salesOrderId: string;
  data?: SalesOrder["line_items"][number];
  onClose: () => void;
}

const EditLineItem = ({
  customerId,
  salesOrderId,
  data,
  onClose,
}: EditItemProps) => {
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const { data: units, isSuccess: unitsSuccess } = useUnits({
    id: customerId,
    enabled: !!customerId,
  });
  const [salesOrder, setSalesOrder] = useState<{
    line_item_id: string;
    item_id: string;
    description: string;
    uom: string;
    quantity: string;
    price: string;
  }>({
    line_item_id: "",
    item_id: "",
    description: "",
    quantity: "",
    price: "",
    uom: "",
  });
  const {
    mutate: updateSalesOrderItem,
    isPending: updatingSalesOrderItem,
    isSuccess: updatedSalesOrderItem,
  } = useUpdateSalesOrderItem();

  const handleUpdate = () => {
    if (salesOrderId)
      updateSalesOrderItem(
        {
          data: {
            line_item_id: salesOrder.line_item_id,
            item_id: salesOrder.item_id,
            uom: salesOrder.uom,
            quantity: salesOrder.quantity,
          },
          salesOrderId,
        },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
          },
          onError: (error) => {
            toast.error(
              (error as any).display_message || (error as any).internal_message
            );
            console.error("Failed to update sales order item", error);
          },
        }
      );
  };
  useEffect(() => {
    if (updatedSalesOrderItem) {
      onClose();
    }
  }, [updatedSalesOrderItem]);

  const handleValueChange = (
    e:
      | React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
      | SelectChangeEvent
  ) => {
    const { name, value } = e.target;
    setSalesOrder((prev) => ({ ...(prev as SalesOrderItem), [name]: value }));
  };
  useEffect(() => {
    if (data && unitsSuccess) {
      setSalesOrder(data);
    }
  }, [data, unitsSuccess]);
  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex items-center gap-1">
            Update Item
          </ModalHeader>
          <ModalBody>
            <Stack gap={2}>
              <Autocomplete
                size="small"
                options={data?.line_item_suggestions || []}
                getOptionLabel={(option) => option.description}
                isOptionEqualToValue={(option, value) =>
                  option.item_id === value.item_id
                }
                value={salesOrder}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Item Description"
                    size="small"
                  />
                )}
                onChange={(_e, newValue) => {
                  if (newValue) {
                    setSalesOrder((prev) => ({
                      ...prev,
                      description: newValue.description,
                      item_id: newValue.item_id,
                      price: newValue.price,
                      uom: newValue.uom,
                    }));
                  }
                }}
                disableClearable
              />
              <FormControl variant="outlined" size="small">
                <InputLabel size="small" sx={{ fontSize: 14 }}>
                  UOM
                </InputLabel>
                <Select
                  variant="outlined"
                  size="small"
                  label="UOM"
                  sx={{
                    minHeight: 40,
                    fontSize: 14,
                  }}
                  name="uom"
                  value={salesOrder?.uom || ""}
                  onChange={handleValueChange}
                >
                  {units?.data?.map((unit: string) => (
                    <MenuItem key={unit} value={unit}>
                      {unit}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                type="number"
                size="small"
                label="Quantity"
                name="quantity"
                variant="outlined"
                sx={{ minHeight: 40 }}
                inputProps={{ style: { fontSize: 14 }, pattern: "^d*.?d*$" }}
                value={salesOrder?.quantity}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d*\.?\d{0,3}$/.test(val) && !!val)
                    handleValueChange(e);
                }}
              />
              <Stack
                direction={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Stack>
                  <Typography fontWeight={600}>Total</Typography>
                  <Typography variant="caption" fontWeight={300}>
                    (Per item: {currency}
                    {salesOrder?.price})
                  </Typography>
                </Stack>
                <Typography fontWeight={600}>
                  {currency}
                  {(Number(salesOrder?.quantity) || 0) *
                    (Number(salesOrder?.price) || 0)}
                </Typography>
              </Stack>
            </Stack>
          </ModalBody>
          <ModalFooter className="pt-0 justify-between">
            <div>
              {!salesOrder.item_id && (
                <Spinner
                  classNames={{
                    circle2: "border-b-secondary-light",
                    circle1: "border-b-secondary-light",
                  }}
                  size="md"
                />
              )}
            </div>
            <div className="flex gap-2">
              <Button className="border bg-transparent" onPress={onClose}>
                Cancel
              </Button>
              <Button
                className="bg-primary-main text-white"
                onPress={handleUpdate}
                isLoading={updatingSalesOrderItem}
              >
                Update
              </Button>
            </div>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  );
};

export { EditLineItem };
