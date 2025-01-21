import { Button } from "@nextui-org/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@nextui-org/modal";
import { useEffect } from "react";
import { useDeleteSalesOrderItem, useSalesOrder } from "@/app/api";
import { toast } from "sonner";

interface DeleteItemProps {
  onClose: () => void;
  line_item_id: string;
  salesOrderId: string;
}

const DeleteLineItem = ({
  line_item_id,
  salesOrderId,
  onClose,
}: DeleteItemProps) => {
  const { refetch } = useSalesOrder(salesOrderId, false);
  const {
    mutate: deleteLineItem,
    isPending: deletingLineItem,
    isSuccess: deletedLineItem,
  } = useDeleteSalesOrderItem();
  const handleDelete = () => {
    deleteLineItem(
      { salesOrderId, line_item_id },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
          refetch();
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
    if (deletedLineItem) {
      onClose();
    }
  }, [deletedLineItem]);
  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">Delete Item</ModalHeader>
          <ModalBody>Are you sure you want to delete this item?</ModalBody>
          <ModalFooter>
            <Button className="border bg-transparent" onPress={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-red-400 text-white"
              onPress={handleDelete}
              isLoading={deletingLineItem}
            >
              Yes, Delete
            </Button>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  );
};

export { DeleteLineItem };
