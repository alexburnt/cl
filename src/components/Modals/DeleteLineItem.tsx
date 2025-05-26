import { Button } from "@heroui/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { useEffect } from "react";
import { useDeleteSalesOrderItem, useSalesOrder } from "@/app/api";
import { toast } from "sonner";

interface DeleteItemProps {
  onClose: () => void;
  line_item_id: string;
  salesOrderId: string;
  onAction?: (line_item_id: string) => void;
}

const DeleteLineItem = ({
  line_item_id,
  salesOrderId,
  onAction,
  onClose,
}: DeleteItemProps) => {
  const { refetch } = useSalesOrder(salesOrderId, false);
  const {
    mutate: deleteLineItem,
    isPending: deletingLineItem,
    isSuccess: deletedLineItem,
  } = useDeleteSalesOrderItem();
  const handleDelete = () => {
    onAction
      ? onAction(line_item_id)
      : deleteLineItem(
          { salesOrderId, line_item_id },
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
          <ModalBody>Are You Sure You Want To Delete This Item?</ModalBody>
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
