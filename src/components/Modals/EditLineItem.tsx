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
import { useCustomerItems, useUnits, useUpdateSalesOrderItem } from "@/app/api";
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
  const [search, setSearch] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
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
    id: string;
    name: string;
    description: string;
    uom: string;
    quantity: string;
    price: string;
  }>({
    line_item_id: "",
    id: "",
    name: "",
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
  const {
    data: items,
    isFetching: itemsLoading,
    refetch: itemsRefetch,
  } = useCustomerItems(customerId, debouncedValue);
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
    if (debouncedValue) itemsRefetch();
  }, [debouncedValue]);
  const handleUpdate = () => {
    if (salesOrderId)
      updateSalesOrderItem(
        {
          data: {
            line_item_id: salesOrder.line_item_id,
            item_id: salesOrder.id,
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
    setSalesOrder((prev) => ({
      ...(prev as typeof salesOrder),
      [name]: value,
    }));
  };
  useEffect(() => {
    if (data && unitsSuccess) {
      setSalesOrder({ ...data, id: data.item_id, name: data.description });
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
                options={items?.data || []}
                getOptionLabel={(option) => option?.name}
                isOptionEqualToValue={(option, value) =>
                  option?.id === value?.id
                }
                value={salesOrder as any}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Item Description"
                    size="small"
                    onChange={(e) => setSearch(e.target.value)}
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {itemsLoading ? <Spinner size="sm" /> : null}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    }}
                  />
                )}
                onChange={(_e, newValue) => {
                  if (newValue) {
                    setSalesOrder((prev) => ({
                      ...prev,
                      name: newValue.name,
                      description: newValue.description,
                      id: newValue.id,
                      price: newValue?.price.toString(),
                      uom: newValue.uom,
                    }));
                  }
                }}
                disableClearable
                loading={itemsLoading}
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
              {!salesOrder.id && (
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
