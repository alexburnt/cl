import { useCustomers } from "@/app/api";
import {
  useDeleteValidateCustomer,
  useGetValidateCustomers,
  useUpdateValidateAllCustomer,
  useValidateCustomer,
} from "@/app/apis/settings";
import ListItem from "@/app/lib/ListItem";
import ListWithAdder from "@/app/lib/ListWithAdder";
import { COLORS } from "@/app/Theme";
import Switch from "@/components/Switch";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { AnimatePresence, motion } from "framer-motion";
import React, { ChangeEvent, useEffect, useState } from "react";
import { toast } from "sonner";

const SelectiveOrderValidation = () => {
  const [validateCustomer, setValidateCustomer] = useState({
    id: "0",
    name: "",
    account_number: "",
    name_with_account_number: "",
  });

  const { data: validateCustomers, isFetching: validateCustomersLoading } =
    useGetValidateCustomers();
  const { mutate: addValidateCustomer, isPending: addingValidateCustomer } =
    useValidateCustomer();
  const {
    mutate: deleteValidatedCustomer,
    isPending: deletingValidatedCustomer,
  } = useDeleteValidateCustomer();
  const {
    mutate: updateValidateCustomer,
    isPending: updatingValidateCustomer,
  } = useUpdateValidateAllCustomer();

  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const {
    data: customers,
    isFetching: searching,
    refetch,
  } = useCustomers(encodeURIComponent(debouncedSearchTerm));
  const [typingTimeout, setTypingTimeout] = useState<NodeJS.Timeout | null>(
    null
  );

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    if (typingTimeout) {
      clearTimeout(typingTimeout);
    }
    setTypingTimeout(
      setTimeout(() => {
        setDebouncedSearchTerm(e.target.value);
      }, 1000)
    );
  };

  const handleOptionSelect = (option: any) => {
    setValidateCustomer(option);
  };

  const handleValidateCustomer = () => {
    if (validateCustomer) {
      addValidateCustomer(
        { id: validateCustomer.id },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setValidateCustomer({
              id: "0",
              name: "",
              account_number: "",
              name_with_account_number: "",
            });
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to add customer to always validate", error);
          },
        }
      );
    }
  };

  const handleCustomerDelete = (onClose: () => void, id: string) => {
    if (id) {
      deleteValidatedCustomer(
        { id },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error(
              "Failed to delete customer from always validate",
              error
            );
          },
          onSettled: () => {
            onClose();
          },
        }
      );
    }
  };

  const blockedSettings = {
      buttonProps: { isDisabled: true },
      inputProps: {
        disabled: true,
        value: `Disable "Validate all orders" to configure selective validation`,
        InputProps: {
          sx: {
            "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
              borderColor: COLORS.ORANGE_COLOR,
              backgroundColor: alpha(COLORS.ORANGE_COLOR, 0.07),
            },
          },
          startAdornment: (
            <Box
              component="img"
              src={"/images/warning.png"}
              sx={{ objectFit: "contain", height: 20, width: 20, mx: 1 }}
            />
          ),
        },
        inputProps: {
          style: {
            WebkitTextFillColor: COLORS.ORANGE_COLOR,
            fontWeight: 300,
            paddingTop: "2.5px",
            paddingBottom: "2.5px",
          },
        },
      },
    },
    defaultSettings = {
      inputProps: {
        // value: validateCustomer?.name,
        onChange: handleSearchChange,
      },
      buttonProps: {
        isDisabled: !validateCustomer,
        isLoading: addingValidateCustomer,
        onPress: handleValidateCustomer,
      },
    };

  useEffect(() => {
    if (debouncedSearchTerm) {
      refetch();
    }
  }, [debouncedSearchTerm]);
  return (
    <>
      <Stack>
        <Box
          display="flex"
          alignItems={"center"}
          justifyContent={"space-between"}
          className="bg-zinc-100 p-2 rounded-md"
        >
          <Box display="flex" alignItems={"center"} gap={2}>
            <Box
              component="img"
              src={"/images/validation.png"}
              sx={{ objectFit: "contain", height: 16, width: 16 }}
            />
            <Typography>Validate All Orders</Typography>
          </Box>
          <Switch
            checked={validateCustomers?.data?.is_validate_all_orders}
            onChange={() =>
              updateValidateCustomer({
                status: !validateCustomers?.data?.is_validate_all_orders,
              })
            }
            disabled={updatingValidateCustomer || validateCustomersLoading}
          />
        </Box>
        <AnimatePresence mode="wait">
          {validateCustomers?.data?.is_validate_all_orders && (
            <motion.div
              key="validate-all-message"
              layout
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              style={{
                color: COLORS.GREEN_COLOR,
                textAlign: "right",
                fontWeight: 300,
              }}
            >
              All orders are currently being validated
            </motion.div>
          )}
        </AnimatePresence>
      </Stack>
      <Stack my={2} gap={2}>
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <Box
            component="img"
            src="/images/salesrep_ai.png"
            sx={{ width: 18, height: 18, objectFit: "contain" }}
          />
          <Typography sx={{ fontWeight: 600 }}>
            Selective order validation
          </Typography>
        </Stack>
        <ListWithAdder
          buttonLabel="Add"
          searchComponent={
            <Autocomplete
              size="small"
              sx={{ height: 40, flex: 1 }}
              renderInput={(params) => (
                <TextField
                  sx={{ flexGrow: 1 }}
                  placeholder="Search by customer name or account number"
                  {...params}
                  {...(validateCustomers?.data?.is_validate_all_orders
                    ? blockedSettings.inputProps
                    : defaultSettings.inputProps)}
                />
              )}
              aria-label="customer autocomplete"
              options={customers?.data || []}
              onInputChange={(_, newInputValue) => {
                setSearchTerm(newInputValue);
              }}
              loading={searching}
              // {...props}
              value={validateCustomer}
              onChange={(_, option) => handleOptionSelect(option)}
              getOptionLabel={(customer: any) =>
                customer?.name_with_account_number
              }
            />
          }
          list={validateCustomers?.data?.selective_validate_customers || []}
          {...(validateCustomers?.data?.is_validate_all_orders
            ? blockedSettings
            : defaultSettings)}
          renderListItem={({ id, name }) => (
            <React.Fragment key={id}>
              <ListItem
                name={name}
                description="Validate always"
                disabled={validateCustomers?.data?.is_validate_all_orders}
                deleteModalDescription={`Are you sure you want to delete the customer ${name}? This action cannot be undone.`}
                handleDeleteConfirm={(onClose) =>
                  handleCustomerDelete(onClose, id)
                }
                isDeleting={deletingValidatedCustomer}
              />
            </React.Fragment>
          )}
        />
      </Stack>
    </>
  );
};

export default SelectiveOrderValidation;
