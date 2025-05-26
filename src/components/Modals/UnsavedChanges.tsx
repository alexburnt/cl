import { Button } from "@heroui/button";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { Typography } from "@mui/material";
import React from "react";

const UnsavedChanges = ({ onAction }: { onAction: () => void }) => {
  return (
    <ModalContent>
      {(onClose) => (
        <>
          <ModalHeader className="flex flex-col gap-1">
            Unsaved Changes
          </ModalHeader>
          <ModalBody className="py-0">
            <Typography>
              You have unsaved changes which will be discarded by this action.
              Do you want to continue?
            </Typography>
          </ModalBody>
          <ModalFooter>
            <Button className="border bg-transparent" onPress={onClose}>
              Cancel
            </Button>
            <Button className="bg-red-400 text-white" onPress={onAction}>
              Discard
            </Button>
          </ModalFooter>
        </>
      )}
    </ModalContent>
  );
};

export default UnsavedChanges;
