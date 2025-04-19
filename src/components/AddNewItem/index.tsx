import React, { ChangeEvent, useEffect, useRef, useState } from "react";
import Stack from "@mui/material/Stack";
import Search from "@mui/icons-material/Search";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import { SelectChangeEvent } from "@mui/material/Select";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import {
  useCustomerItems,
  useDeleteSalesOrderMissingItem,
  useUpdateSalesOrderItem,
} from "@/app/api";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import { COLORS } from "@/app/Theme";
import {
  Box,
  CircularProgress,
  InputAdornment,
  Typography,
} from "@mui/material";

interface AddNewItemProps {
  customerId: string;
  handleClose: () => void;
  missingItemId?: string;
  inputItem?: string;
  validateReason?: string;
  handleNewItem?: (item: any) => void;
  orderRefetch?: () => void;
}
type Item = {
  item_id: string;
  quantity: string;
  weight: string;
  uom: string;
};
const AddNewItem = ({
  customerId,
  handleClose,
  missingItemId,
  inputItem,
  validateReason,
  handleNewItem,
  orderRefetch,
}: AddNewItemProps) => {
  const params = useParams();
  const ref = useRef<HTMLDivElement>(null);
  const [search, setSearch] = useState("");
  const [debouncedValue, setDebouncedValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const {
    data: items,
    isFetching: itemsLoading,
    refetch: itemsRefetch,
  } = useCustomerItems(customerId, encodeURIComponent(debouncedValue));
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

  const { mutate: deleteMissingItem, isPending: deletingMissingItem } =
    useDeleteSalesOrderMissingItem();
  const [product, setProduct] = useState<Item>({
    item_id: "",
    uom: "",
    quantity: "0",
    weight: "0",
  });
  const {
    mutate: addSalesOrderItem,
    isPending: addItemLoading,
    isSuccess: addItemSuccess,
  } = useUpdateSalesOrderItem();
  const handleValueChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent
  ) => {
    const value = e.target.value;
    const name = e.target.name;
    setProduct((prev) => ({ ...(prev as Item), [name]: value }));
  };
  const handleSubmit = () => {
    setSubmitted(true);
    if (
      !product.item_id ||
      !(product.quantity || product.weight) ||
      !product.uom
    )
      return;
    addSalesOrderItem(
      {
        salesOrderId: params.id as string,
        data: {
          ...product,
          ...(!!missingItemId && { missing_item_id: missingItemId }),
        },
      },
      {
        onSuccess: ({ display_message, data }) => {
          toast.success(display_message);
          if (!!missingItemId) {
            orderRefetch?.();
          } else handleNewItem?.({ ...data, new: true, newly_added: true });
        },
        onError: (error) => {
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
          console.error("Failed to add sales order item", error);
        },
      }
    );
  };
  const handleDeleteMissingItem = () => {
    deleteMissingItem(
      {
        salesOrderId: params.id as string,
        missing_item_id: missingItemId || "",
      },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
        },
        onError: (error) => {
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
          console.error("Failed to delete item", error);
        },
      }
    );
  };
  useEffect(() => {
    if (addItemSuccess) {
      handleClose();
    }
  }, [addItemSuccess]);
  useEffect(() => {
    if (ref.current && !missingItemId)
      ref.current.scrollIntoView({ behavior: "smooth" });
  }, []);
  return (
    <Stack>
      <Stack
        ref={ref}
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
        gap={2}
      >
        <span
          className={`relative flex ${!!missingItemId ? "h-2 w-2" : "h-3 w-3"}`}
        >
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
              missingItemId ? "" : "bg-green-700"
            } opacity-75`}
            style={{
              backgroundColor: !!missingItemId ? COLORS.ORANGE_COLOR : "",
            }}
          ></span>
          <span
            className={`relative inline-flex rounded-full ${
              !!missingItemId ? "h-2 w-2" : "h-3 w-3 bg-green-700"
            }`}
            style={{
              backgroundColor: !!missingItemId ? COLORS.ORANGE_COLOR : "",
            }}
          ></span>
        </span>
        <Autocomplete
          size="small"
          disablePortal
          options={items?.data || []}
          filterOptions={(x) => x}
          getOptionLabel={(row: any) => row?.name}
          sx={{
            flex: 1,
            fontSize: 12,
          }}
          renderOption={(props, option) => (
            <Box component="li" {...props} key={option.id}>
              <Stack flex={1} alignItems="flex-start">
                <Typography variant="body2">{option.name}</Typography>
                <Typography variant="caption" sx={{ color: COLORS.GREY_TEXT }}>
                  {option.code}
                </Typography>
              </Stack>
            </Box>
          )}
          renderInput={(params) => (
            <TextField
              placeholder={"Search Product Name"}
              {...params}
              InputProps={{
                ...params.InputProps,
                startAdornment: (
                  <Search
                    sx={{ color: (theme) => theme.palette.primary.light }}
                  />
                ),
                endAdornment: (
                  <>
                    {itemsLoading ? (
                      <CircularProgress color="inherit" size={20} />
                    ) : null}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
              inputProps={{
                ...params.inputProps,
                style: {
                  fontSize: 14,
                  padding: 0,
                },
              }}
              size="small"
              error={submitted && !product.item_id}
            />
          )}
          loading={itemsLoading}
          inputValue={search}
          onInputChange={(_, newValue) => setSearch(newValue)}
          onChange={(_, product) => {
            if (product)
              setProduct((prev) => ({
                ...(prev as Item),
                item_id: product.id,
                uom: product.uom,
              }));
            else setProduct({ item_id: "", uom: "", quantity: "", weight: "" });
          }}
        />
        <TextField
          variant="outlined"
          size="small"
          sx={{ width: 100 }}
          InputLabelProps={{ style: { fontSize: 12 } }}
          inputProps={{ style: { fontSize: 12 } }}
          label="Unit"
          name="uom"
          value={product?.uom || ""}
          disabled
        />

        <Stack direction="row" alignItems="center" gap={1}>
          <TextField
            type="number"
            size="small"
            label="Quantity"
            name="quantity"
            variant="outlined"
            sx={{ width: 100 }}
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
            InputLabelProps={{ style: { fontSize: 12 } }}
            inputProps={{ style: { fontSize: 12 }, min: 0 }}
            value={product?.quantity}
            onChange={(e) => {
              const val = e.target.value;
              if (/^\d*\.?\d{0,3}$/.test(val)) handleValueChange(e);
            }}
            error={submitted && !product.quantity && !product.weight}
            disabled={Number(product?.weight) > 0}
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
            name="weight"
            variant="outlined"
            sx={{ width: 100 }}
            InputLabelProps={{ style: { fontSize: 12 } }}
            inputProps={{ style: { fontSize: 12 }, min: 0 }}
            value={product?.weight}
            onChange={(e) => {
              const val = e.target.value;
              if (/^\d*\.?\d{0,3}$/.test(val)) handleValueChange(e);
            }}
            error={submitted && !product.weight && !product.quantity}
            disabled={Number(product?.quantity) > 0}
          />
        </Stack>

        <Stack direction={"row"} gap={0.5}>
          <Button
            className="bg-primary-main border"
            size="sm"
            radius="full"
            isIconOnly
            onPress={handleSubmit}
            isLoading={addItemLoading}
            isDisabled={
              Number(product?.quantity) > 0 && Number(product?.weight) > 0
            }
          >
            <CheckIcon className="text-white" fontSize="small" />
          </Button>
          <Button
            className="bg-primary-light border"
            size="sm"
            radius="full"
            isIconOnly
            onPress={() =>
              missingItemId ? handleDeleteMissingItem() : handleClose()
            }
            isLoading={deletingMissingItem}
          >
            <CloseIcon className="text-black" fontSize="small" />
          </Button>
        </Stack>
      </Stack>
      {!!missingItemId && (
        <Stack direction="row" justifyContent="space-between" gap={2}>
          <span className="w-2"></span>
          <Typography
            flex={1}
            variant="caption"
            className="italic"
            fontWeight={400}
            color="GrayText"
          >
            Ordered: {inputItem}
          </Typography>
          <Typography variant="caption" sx={{ color: COLORS.ORANGE_COLOR }}>
            {validateReason}
          </Typography>
          <span style={{ minWidth: 70 }}></span>
          <span style={{ minWidth: 100 }}></span>
          <span style={{ minWidth: 32 }}></span>
          <span style={{ minWidth: 32 }}></span>
        </Stack>
      )}
      {Number(product?.quantity) > 0 && Number(product?.weight) > 0 ? (
        <Stack direction="row" gap={2}>
          <span className="w-2"></span>
          <Typography
            sx={{
              color: COLORS.ORANGE_COLOR,
              fontSize: 12,
              fontWeight: 300,
              fontStyle: "italic",
            }}
          >
            Select Either Weight <strong>OR</strong> Quantity To Continue.
          </Typography>
        </Stack>
      ) : (
        ""
      )}
    </Stack>
  );
};

export default AddNewItem;
