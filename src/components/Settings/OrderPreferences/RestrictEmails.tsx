import {
  useDeleteRestrictedOrderDeskEmail,
  useGetRestrictedOrderDeskEmails,
  useRestrictedEmail,
} from "@/app/apis/settings";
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
import { Block } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useState } from "react";
import { toast } from "sonner";

const RestrictEmails = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [restrictedEmail, setRestrictedEmail] = useState("");
  const [emailToDelete, setEmailToDelete] = useState<{
    id?: string;
    email: string;
  } | null>(null);

  const {
    data: restrictedOrderDeskEmails,
    isLoading: restrictedOrderDeskEmailsLoading,
  } = useGetRestrictedOrderDeskEmails();
  const { mutate: restrictOrderDeskEmail, isPending: restrictingEmail } =
    useRestrictedEmail();
  const {
    mutate: deleteRestrictedOrderDeskEmail,
    isPending: deletingRestrictedEmail,
  } = useDeleteRestrictedOrderDeskEmail();
  const handleRestrictEmail = () => {
    if (restrictedEmail) {
      restrictOrderDeskEmail(
        { data: { email: restrictedEmail } },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setRestrictedEmail("");
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to add order desk email", error);
          },
        }
      );
    }
  };
  const handleRestrictedDelete = () => {
    if (emailToDelete) {
      deleteRestrictedOrderDeskEmail(
        { email: emailToDelete.email },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setEmailToDelete(null);
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error(
              "Failed to delete restricted order desk email",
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
  const handleRestrictEmailDeleteClick = (email: string) => {
    setEmailToDelete({ email });
    onOpen();
  };
  return (
    <>
      <Stack my={2} gap={2}>
        <Stack direction={"row"} alignItems={"center"} gap={1}>
          <Block color="warning" />
          <Typography sx={{ fontWeight: 600 }}>Restricted emails</Typography>
        </Stack>
        <ListWithAdder
          placeholderText="Emails that should not be processed as orders"
          buttonLabel="Restrict"
          list={restrictedOrderDeskEmails?.data?.blocked_emails || []}
          inputProps={{
            value: restrictedEmail,
            onChange: (e) => setRestrictedEmail(e.target.value),
          }}
          buttonProps={{
            isDisabled: !restrictedEmail,
            isLoading: restrictingEmail,
            onPress: handleRestrictEmail,
          }}
          renderListItem={(email) => (
            <React.Fragment key={email}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography color={"text.main"}>{email}</Typography>
                <Box display="flex" alignItems="center">
                  <Typography variant="body2" color={"warning.light"} mr={1}>
                    Restricted
                  </Typography>
                  <Button
                    size="sm"
                    radius="full"
                    className="border p-1 bg-transparent"
                    onPress={() => handleRestrictEmailDeleteClick(email)}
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
                  <strong>{emailToDelete?.email}</strong>?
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
                  onPress={handleRestrictedDelete}
                  isLoading={deletingRestrictedEmail}
                >
                  {deletingRestrictedEmail ? "Deleting..." : "Yes, Delete"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </>
  );
};

export default RestrictEmails;
