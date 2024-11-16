import { Button } from "@nextui-org/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@nextui-org/modal";
import { useEffect } from "react";
import { useDeleteSalesOrder } from "@/app/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface DeleteItemProps {
  onClose: () => void;
  salesOrderId: string;
}

const DeleteSalesOrder = ({ salesOrderId, onClose }: DeleteItemProps) => {
  const router = useRouter();
  const {
    mutate: deleteSalesOrder,
    isPending: deletingOrder,
    isSuccess: deletedOrder,
  } = useDeleteSalesOrder();
  const handleDelete = () => {
    deleteSalesOrder(
      { salesOrderId },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
        },
        onError: (error) => {
          toast.error(
            (error as any).display_message || (error as any).internal_message
          );
          console.error("Failed to delete sales order", error);
        },
      }
    );
  };
  useEffect(() => {
    if (deletedOrder) {
      router.push("/");
      onClose();
    }
  }, [deletedOrder]);
  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">
            Delete Order
          </ModalHeader>
          <ModalBody>Are you sure you want to delete this order?</ModalBody>
          <ModalFooter>
            <Button className="border bg-transparent" onPress={onClose}>
              Cancel
            </Button>
            <Button
              className="bg-red-400 text-white"
              onPress={handleDelete}
              isLoading={deletingOrder}
            >
              Yes, Delete
            </Button>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  );
};

export { DeleteSalesOrder };
