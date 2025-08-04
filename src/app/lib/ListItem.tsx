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
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useState } from "react";

const ListItem = ({
  name,
  subTitle,
  description,
  disabled,
  isDeleting = false,
  deleteModalDescription = "This action cannot be undone.",
  handleDeleteConfirm,
}: {
  disabled?: boolean;
  name: string;
  subTitle?: string;
  description?: string;
  isDeleting?: boolean;
  deleteModalDescription?: string;
  handleDeleteConfirm: (onClose: () => void) => void;
}) => {
  const [hovered, setHovered] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const handleDeleteClick = () => {
    onOpen();
  };
  return (
    <>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        gap={3}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <Stack>
          <Typography color={disabled ? "text.disabled" : "text.main"}>
            {name}
          </Typography>

          {subTitle && (
            <Typography
              color={disabled ? "text.disabled" : "text.secondary"}
              variant="body2"
            >
              {subTitle}
            </Typography>
          )}
        </Stack>
        {hovered && <Divider sx={{ flex: 1 }} />}
        <Box display="flex" alignItems="center">
          <Typography
            variant="body2"
            color={disabled ? "text.disabled" : "warning.light"}
            mr={1}
          >
            {description}
          </Typography>
          <Button
            size="sm"
            radius="full"
            className="border p-1 bg-transparent"
            onPress={handleDeleteClick}
            isIconOnly
            isDisabled={disabled}
          >
            <Box
              component="img"
              src="/icons/trash.png"
              sx={{ width: 18, height: 18, objectFit: "contain" }}
            />
          </Button>
        </Box>
      </Box>
      {/* Delete email modal */}
      <ModalDialog open={isOpen} onClose={onClose} isDismissable>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center gap-1">
                Delete Confirmation
              </ModalHeader>
              <ModalBody>
                <Typography>{deleteModalDescription}</Typography>
              </ModalBody>
              <ModalFooter className="gap-2">
                <Button
                  variant="bordered"
                  className="bg-transparent"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  className="bg-red-400 text-white"
                  onPress={() => handleDeleteConfirm(onClose)}
                  isLoading={isDeleting}
                >
                  Yes, Delete
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </>
  );
};

export default ListItem;
