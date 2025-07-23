import ListWithAdder from "@/app/lib/ListWithAdder";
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
import Typography from "@mui/material/Typography";
import React from "react";
import { toast } from "sonner";
import { useDeleteReportsRecipients } from "@/app/apis/settings";

const EmailRecipients = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [emailToDelete, setEmailToDelete] = React.useState("");
  const {
    mutate: deleteReportsRecipients,
    isPending: deletingReportsRecipients,
  } = useDeleteReportsRecipients();
  const handleEmailDelete = () => {
    if (emailToDelete) {
      deleteReportsRecipients(
        { email: emailToDelete },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setEmailToDelete("");
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to delete reports recipient", error);
          },
          onSettled: () => {
            onClose();
          },
        }
      );
    }
  };
  const handleEmailDeleteClick = (email: string) => {
    setEmailToDelete(email);
    onOpen();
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
          <Typography sx={{ fontWeight: 600 }}>Recipients</Typography>
        </Stack>
        <ListWithAdder
          placeholderText="Add team member email"
          buttonLabel="Add"
          list={["email@email.com", "gmail@gmail.com"]}
          renderListItem={(email) => (
            <React.Fragment key={email}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography color={"text.main"}>{email}</Typography>
                <Box display="flex" alignItems="center">
                  <Button
                    size="sm"
                    radius="full"
                    className="border p-1 bg-transparent"
                    onPress={() => handleEmailDeleteClick(email)}
                    isIconOnly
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
                  Are you sure you want to delete the email{" "}
                  <strong>{emailToDelete}</strong>?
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
                  onPress={handleEmailDelete}
                  isLoading={deletingReportsRecipients}
                >
                  {deletingReportsRecipients ? "Deleting..." : "Yes, Delete"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </>
  );
};

export default EmailRecipients;
