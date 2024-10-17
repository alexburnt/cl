import { Modal } from "@nextui-org/modal";
import { ReactNode } from "react";

const ModalDialog = ({
  open,
  onClose,
  isDismissable = false,
  handleOpenChange,
  children,
}: {
  open: boolean;
  onClose: () => void;
  isDismissable?: boolean;
  handleOpenChange?: (isOpen: boolean) => void;
  children: ReactNode;
}) => {
  return (
    <Modal
      isOpen={open}
      onOpenChange={handleOpenChange}
      onClose={onClose}
      isKeyboardDismissDisabled={!isDismissable}
      isDismissable={isDismissable}
    >
      {children}
    </Modal>
  );
};

export { ModalDialog };
