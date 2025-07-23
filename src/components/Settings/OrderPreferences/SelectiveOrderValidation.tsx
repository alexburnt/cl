import {
  useDeleteValidateCustomer,
  useGetValidateCustomers,
  useValidateCustomer,
} from "@/app/apis/settings";
import ListWithAdder from "@/app/lib/ListWithAdder";
import { COLORS } from "@/app/Theme";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import { Button } from "@heroui/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import { alpha } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import React, { ChangeEvent, useState } from "react";
import { toast } from "sonner";

interface ISelectiveOrderValidation {
  blocked: boolean;
}

const SelectiveOrderValidation = ({ blocked }: ISelectiveOrderValidation) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [validateCustomer, setValidateCustomer] = useState<{
    code: string;
    name: string;
  } | null>({
    name: "",
    code: "",
  });
  const [customerToDelete, setCustomerToDelete] = useState<{
    code: string;
    name: string;
  } | null>(null);

  const { data: validateCustomers, isLoading: validateCustomersLoading } =
    useGetValidateCustomers();
  const { mutate: addValidateCustomer, isPending: addingValidateCustomer } =
    useValidateCustomer();
  const {
    mutate: deleteValidatedCustomer,
    isPending: deletingValidatedCustomer,
  } = useDeleteValidateCustomer();
  const handleValidateCustomer = () => {
    if (validateCustomer) {
      addValidateCustomer(
        { data: { code: validateCustomer?.code } },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setValidateCustomer(null);
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to add customer to always validate", error);
          },
        }
      );
    }
  };
  const handleCustomerDelete = () => {
    if (customerToDelete) {
      deleteValidatedCustomer(
        { code: customerToDelete.code },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setCustomerToDelete(null);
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
  const handleCustomerDeleteClick = (customer: {
    code: string;
    name: string;
  }) => {
    setCustomerToDelete(customer);
    onOpen();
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
              sx={{ objectFit: "contain", height: 20, width: 20, mr: 2 }}
            />
          ),
        },
        inputProps: {
          style: {
            WebkitTextFillColor: COLORS.ORANGE_COLOR,
            fontWeight: 300,
          },
        },
      },
    },
    defaultSettings = {
      inputProps: {
        value: validateCustomer?.name,
        onChange: (e: ChangeEvent<HTMLInputElement>) =>
          setValidateCustomer({ code: e.target.value, name: e.target.value }),
      },
      buttonProps: {
        isDisabled: !validateCustomer,
        isLoading: addingValidateCustomer,
        onPress: handleValidateCustomer,
      },
    };

  return (
    <>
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
          placeholderText="Search by customer account code"
          buttonLabel="Add"
          list={[
            {
              code: "1",
              name: "Leonardo;s kitchen",
            },
            { code: "2", name: "news" },
          ]}
          {...(blocked ? blockedSettings : defaultSettings)}
          renderListItem={({ code, name }) => (
            <React.Fragment key={code}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography color={blocked ? "text.disabled" : "text.main"}>
                  {name}
                </Typography>
                <Box display="flex" alignItems="center">
                  <Typography
                    variant="body2"
                    color={blocked ? "text.disabled" : "warning.light"}
                    mr={1}
                  >
                    Validate always
                  </Typography>
                  <Button
                    size="sm"
                    radius="full"
                    className="border p-1 bg-transparent"
                    onPress={() => handleCustomerDeleteClick({ code, name })}
                    isIconOnly
                    isDisabled={blocked}
                  >
                    <Box
                      component="img"
                      src="/icons/trash.png"
                      sx={{ width: 18, height: 18, objectFit: "contain" }}
                    />
                  </Button>
                </Box>
              </Box>
            </React.Fragment>
          )}
        />
      </Stack>

      {/* Delete email modal */}
      <ModalDialog open={isOpen} onClose={onClose} isDismissable={true}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center gap-1">
                Delete Confirmation
              </ModalHeader>
              <ModalBody>
                <Typography>
                  Are you sure you want to delete the customer{" "}
                  <strong>{customerToDelete?.name}</strong>?
                </Typography>
              </ModalBody>
              <ModalFooter className="pt-0 gap-2">
                <Button
                  variant="bordered"
                  className="bg-transparent"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-red-400 text-white"
                  onPress={handleCustomerDelete}
                  isLoading={deletingValidatedCustomer}
                >
                  {deletingValidatedCustomer ? "Deleting..." : "Yes, Delete"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </>
  );
};

export default SelectiveOrderValidation;
