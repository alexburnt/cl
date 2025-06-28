import Stack from "@mui/material/Stack";
import { useEffect, useState } from "react";
import {
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalContent,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { SalesOrder } from "@/app/types";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import { SelectChangeEvent } from "@mui/material/Select";
import {
  useCustomerItems,
  useSalesOrder,
  useUpdateSalesOrderItem,
} from "@/app/api";
import { useAppContext } from "@/app/hooks/useAppContext";
import {
  Box,
  FormControlLabel,
  InputAdornment,
  Typography,
} from "@mui/material";
import { Spinner } from "@heroui/spinner";
import { toast } from "sonner";
import { COLORS, theme } from "@/app/Theme";
import Switch from "../Switch";
import { Bookmark } from "@mui/icons-material";

interface EditItemProps {
  customerId: string;
  salesOrderId: string;
  shippingAddressId: string;
  data?: SalesOrder["line_items"][number];
  onClose: () => void;
  onAction?: (
    props: Partial<SalesOrder["line_items"][number]> & { updated: boolean }
  ) => void;
}

const EditLineItem = ({
  customerId,
  salesOrderId,
  shippingAddressId,
  data,
  onAction,
  onClose,
}: EditItemProps) => {
  const [search, setSearch] = useState("");
  const [customerPriceBook, setCustomerPriceBook] = useState(true);
  const [debouncedValue, setDebouncedValue] = useState("");
  const [
    {
      activeCompany: { currency },
    },
  ] = useAppContext();
  const [salesOrder, setSalesOrder] = useState<{
    code: string;
    line_item_id: string;
    id: string;
    name: string;
    description: string;
    uom: string;
    quantity: string;
    weight: string;
    price: string;
    total: number;
    updated?: number;
  }>({
    code: "",
    line_item_id: "",
    id: "",
    name: "",
    description: "",
    quantity: "",
    weight: "",
    price: "",
    uom: "",
    total: 0,
  });
  const { refetch } = useSalesOrder(salesOrderId, false);
  const {
    mutate: updateSalesOrderItem,
    isPending: updatingSalesOrderItem,
    isSuccess: updatedSalesOrderItem,
  } = useUpdateSalesOrderItem();
  const {
    data: items,
    isFetching: itemsLoading,
    refetch: itemsRefetch,
  } = useCustomerItems(
    customerId,
    encodeURIComponent(debouncedValue),
    customerPriceBook,
    shippingAddressId
  );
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
    const payload = {
      line_item_id: salesOrder.line_item_id,
      item_id: salesOrder.id,
      code: salesOrder.code,
      uom: salesOrder.uom,
      quantity: salesOrder?.quantity,
      weight: salesOrder?.weight,
    };
    if (salesOrderId)
      onAction
        ? onAction({
            ...salesOrder,
            item_id: salesOrder.id,
            total:
              (Number(salesOrder?.quantity) ||
                Number(salesOrder?.weight) ||
                0) * (Number(salesOrder?.price) || 0),
            updated: true,
          })
        : updateSalesOrderItem(
            {
              data: payload,
              salesOrderId,
            },
            {
              onSuccess: ({ display_message }) => {
                toast.success(display_message);
                refetch();
              },
              onError: (error) => {
                toast.error(
                  (error as any).display_message ||
                    (error as any).internal_message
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
    if (data) {
      setSalesOrder({ ...data, id: data.item_id, name: data.description });
      setDebouncedValue(data.description);
    }
  }, [data]);
  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex items-center gap-1 pb-2">
            Update Item
          </ModalHeader>
          <ModalBody>
            <Stack gap={2}>
              <Stack>
                <Box display="flex" justifyContent="flex-end" mb={1}>
                  <FormControlLabel
                    sx={{
                      mr: 0,
                      gap: 1,
                      "& .MuiTypography-root": {
                        fontSize: 14,
                        color: customerPriceBook
                          ? COLORS.GREY_TEXT
                          : COLORS.DARK_GREY,
                      },
                    }}
                    labelPlacement="start"
                    control={
                      <Switch
                        size="small"
                        checked={customerPriceBook}
                        onChange={() => setCustomerPriceBook((prev) => !prev)}
                        sx={{
                          width: 24,
                          height: 12,
                          "& .MuiSwitch-thumb": {
                            width: 8,
                            height: 8,
                          },
                        }}
                      />
                    }
                    label="Customer price book"
                  />
                </Box>
                <Autocomplete
                  size="small"
                  options={items?.data || []}
                  filterOptions={(x) => x}
                  getOptionLabel={(option) => option?.name}
                  isOptionEqualToValue={(option, value) =>
                    option?.id === value?.id
                  }
                  value={salesOrder as any}
                  onBlur={() => {
                    setDebouncedValue(salesOrder ? salesOrder.name : "");
                  }}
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
                            {itemsLoading ? (
                              <Spinner size="sm" color="current" />
                            ) : null}
                            {params.InputProps.endAdornment}
                          </>
                        ),
                      }}
                    />
                  )}
                  renderOption={(props, option) => (
                    <Box component="li" {...props} key={option.id}>
                      <Stack direction="row" alignItems="flex-start" gap={0.5}>
                        {customerPriceBook && (
                          <Bookmark
                            sx={{ fontSize: 14, mt: 0.5 }}
                            color="info"
                          />
                        )}
                        <Stack flex={1} alignItems="flex-start">
                          <Typography variant="body2">{option.name}</Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: COLORS.GREY_TEXT }}
                          >
                            {option.code}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Box>
                  )}
                  onChange={(_e, newValue) => {
                    if (newValue) {
                      setSalesOrder((prev) => ({
                        ...prev,
                        name: newValue.name,
                        description: newValue.name,
                        id: newValue.id,
                        price: newValue?.price,
                        uom: newValue.uom,
                        code: newValue.code,
                      }));
                    }
                  }}
                  disableClearable
                  loading={itemsLoading}
                />
              </Stack>
              <TextField
                variant="outlined"
                size="small"
                sx={{ minHeight: 40, fontSize: 14 }}
                InputLabelProps={{ style: { fontSize: 14 } }}
                inputProps={{
                  style: { fontSize: 14 },
                }}
                label="Unit"
                name="uom"
                value={salesOrder?.uom || ""}
                disabled
              />
              <Stack>
                <Stack direction="row" alignItems="center" gap={1}>
                  <TextField
                    type="number"
                    size="small"
                    label="Quantity"
                    name="quantity"
                    variant="outlined"
                    sx={{ minHeight: 40 }}
                    inputProps={{
                      style: { fontSize: 14 },
                      pattern: "^d*.?d*$",
                      min: 0,
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Box
                            component="img"
                            src={"/images/activity/quantity.png"}
                            sx={{ width: 10, marginRight: 2 }}
                          />
                        </InputAdornment>
                      ),
                    }}
                    value={salesOrder?.quantity}
                    onChange={(e) => {
                      // const val = e.target.value;
                      // if (/^\d*\.?\d{0,3}$/.test(val) && !!val)
                      handleValueChange(e);
                    }}
                    disabled={Number(salesOrder?.weight) > 0}
                  />
                  <Typography
                    sx={{
                      color: COLORS.LIGHT_BLUE_COLOR,
                      fontWeight: 200,
                      fontSize: 12,
                    }}
                  >
                    OR
                  </Typography>
                  <TextField
                    type="number"
                    size="small"
                    label="Weight"
                    name="weight"
                    variant="outlined"
                    sx={{ minHeight: 40 }}
                    inputProps={{
                      style: { fontSize: 14 },
                      pattern: "^d*.?d*$",
                      min: 0,
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Box
                            component="img"
                            src={"/images/activity/weight.png"}
                            sx={{ width: 10, marginRight: 2 }}
                          />
                        </InputAdornment>
                      ),
                    }}
                    value={salesOrder?.weight}
                    onChange={(e) => {
                      // const val = e.target.value;
                      // if (/^\d*\.?\d{0,3}$/.test(val) && !!val)
                      handleValueChange(e);
                    }}
                    disabled={Number(salesOrder?.quantity) > 0}
                  />
                </Stack>
                {Number(salesOrder?.quantity) > 0 &&
                Number(salesOrder?.weight) > 0 ? (
                  <Typography
                    sx={{
                      color: COLORS.ORANGE_COLOR,
                      fontSize: 12,
                      fontWeight: 300,
                      fontStyle: "italic",
                    }}
                  >
                    Select Either Weight <strong>OR</strong> Quantity To
                    Continue.
                  </Typography>
                ) : (
                  ""
                )}
              </Stack>
              <Stack
                direction={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <Stack>
                  <Typography fontWeight={600}>Total</Typography>
                  <Typography variant="caption" fontWeight={300}>
                    (Per Item: {currency}
                    {salesOrder?.price})
                  </Typography>
                </Stack>
                <Typography fontWeight={600}>
                  {currency}
                  {(
                    (Number(salesOrder?.quantity) ||
                      Number(salesOrder?.weight) ||
                      0) * (Number(salesOrder?.price) || 0)
                  ).toFixed(2)}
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
                isDisabled={
                  Number(salesOrder?.quantity) <= 0 &&
                  Number(salesOrder?.weight) <= 0
                }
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
