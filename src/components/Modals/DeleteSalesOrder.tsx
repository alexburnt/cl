import { Button } from "@nextui-org/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@nextui-org/modal";
import { ChangeEvent, useEffect, useState } from "react";
import { useCancelSalesOrder } from "@/app/api";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import Stack from "@mui/material/Stack";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import { COLORS } from "@/app/Theme";

interface DeleteItemProps {
  onClose: () => void;
  salesOrderId: string;
}

const DeleteSalesOrder = ({ salesOrderId, onClose }: DeleteItemProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState("Customers request");
  const [reason, setReason] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };
  const handleOtherReason = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setReason(e.target.value);
  };
  const {
    mutate: cancelSalesOrder,
    isPending: cancellingOrder,
    isSuccess: cancelledOrder,
  } = useCancelSalesOrder();
  const handleCancel = () => {
    cancelSalesOrder(
      { salesOrderId, reason: value === "other" ? reason : value },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
        },
        onError: (error) => {
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
          console.error("Failed to cancel sales order", error);
        },
      }
    );
  };
  useEffect(() => {
    if (cancelledOrder) {
      router.push(`/orders/${salesOrderId}` + "?" + searchParams.toString());
      onClose();
    }
  }, [cancelledOrder]);
  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">
            Cancel order
          </ModalHeader>
          <ModalBody className="py-0">
            <Stack>
              <FormControl>
                <FormLabel
                  id="radio-buttons-group-label"
                  sx={{ color: COLORS.GREY_TEXT }}
                  disabled
                >
                  Reason for cancellation (please pick one)
                </FormLabel>
                <RadioGroup
                  aria-labelledby="radio-buttons-group-label"
                  value={value}
                  onChange={handleChange}
                  name="radio-buttons-group"
                >
                  <FormControlLabel
                    value="Customers request"
                    control={<Radio sx={{ py: 1 }} size="small" />}
                    label="Customers request"
                  />
                  <FormControlLabel
                    value="Duplicate order"
                    control={<Radio sx={{ py: 1 }} size="small" />}
                    label="Duplicate order"
                  />
                  <FormControlLabel
                    value="Not an order"
                    control={<Radio sx={{ py: 1 }} size="small" />}
                    label="Not an order"
                  />
                  <FormControlLabel
                    value="other"
                    control={<Radio sx={{ py: 1 }} size="small" />}
                    label="Other"
                  />
                </RadioGroup>
              </FormControl>
              {value === "other" && (
                <TextField
                  sx={{ mt: 1 }}
                  placeholder="Please let us know the reason for cancellation."
                  helperText="Max. 200 chars."
                  rows={3}
                  multiline
                  inputProps={{ maxLength: 200 }}
                  value={reason}
                  onChange={handleOtherReason}
                />
              )}
            </Stack>
          </ModalBody>
          <ModalFooter>
            <Button className="border bg-transparent" onPress={onClose}>
              No, don&apos;t cancel
            </Button>
            <Button
              className="bg-red-400 text-white"
              onPress={handleCancel}
              isLoading={cancellingOrder}
              isDisabled={value === "other" && !reason}
            >
              Yes, cancel order
            </Button>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  );
};

export { DeleteSalesOrder };
