import { Modal, ModalProps } from "@nextui-org/modal";
import { ReactNode } from "react";

const ModalDialog = ({
  open,
  onClose,
  isDismissable = false,
  handleOpenChange,
  children,
  size,
  ...props
}: Partial<ModalProps> & {
  open: boolean;
  onClose: () => void;
  isDismissable?: boolean;
  handleOpenChange?: (isOpen: boolean) => void;
  children: ReactNode;
  size?:
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "full"
    | undefined;
}) => {
  return (
    <Modal
      isOpen={open}
      size={size}
      onOpenChange={handleOpenChange}
      onClose={onClose}
      isKeyboardDismissDisabled={!isDismissable}
      isDismissable={isDismissable}
      {...props}
    >
      {children}
    </Modal>
  );
};

export { ModalDialog };
