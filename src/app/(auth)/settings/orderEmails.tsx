import React, { useState } from "react";
import { Stack, Typography, Box, Divider, TextField } from "@mui/material";
import {
  useAddOrderDeskEmail,
  useDeleteOrderDeskEmail,
  useDeleteRestrictedOrderDeskEmail,
  useGetOrderDeskEmails,
  useGetRestrictedOrderDeskEmails,
  useRequestChange,
  useRestrictedEmail,
} from "@/app/api";
import { Button } from "@nextui-org/button";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@nextui-org/modal";
import { Spinner } from "@nextui-org/spinner";
import { toast } from "sonner";
import { Block, Call, WhatsApp } from "@mui/icons-material";

const OrderEmails = () => {
  const [newEmail, setNewEmail] = useState("");
  const [restrictedEmail, setRestrictedEmail] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { mutate: requestChange, isPending: requestingChange } =
    useRequestChange();
  const [emailToDelete, setEmailToDelete] = useState<{
    id?: string;
    email: string;
  } | null>(null);
  const {
    data: orderDeskEmails,
    isLoading: orderDeskEmailsLoading,
    refetch,
  } = useGetOrderDeskEmails();
  const { mutate: addOrderDeskEmail, isPending: addingEmail } =
    useAddOrderDeskEmail();
  const { mutate: deleteOrderDeskEmail, isPending: deletingEmail } =
    useDeleteOrderDeskEmail();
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

  const handleAddEmail = () => {
    if (newEmail) {
      addOrderDeskEmail(
        { data: { email: newEmail } },
        {
          onSuccess: ({ data }) => {
            const parseData = JSON.parse(data || {});
            const loginWindow = window.open(
              parseData?.redirect_url,
              "nylas_login",
              "location=0, height=900, width=400"
            );
            var timer = setInterval(function () {
              if (loginWindow?.closed) {
                clearInterval(timer);
                refetch();
              }
            }, 100);
            setNewEmail("");
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to add order desk email", error);
          },
        }
      );
    }
  };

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

  const handleDelete = () => {
    if (emailToDelete && emailToDelete?.id) {
      deleteOrderDeskEmail(
        { id: emailToDelete.id },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setEmailToDelete(null);
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to delete order desk email", error);
          },
          onSettled: () => {
            onClose();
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

  const handleDeleteClick = (id: string, email: string) => {
    setEmailToDelete({ id, email });
    onOpen();
  };

  const handleRestrictEmailDeleteClick = (email: string) => {
    setEmailToDelete({ email });
    onOpen();
  };

  return (
    <Stack width={"100%"} gap={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h6">Order desk emails</Typography>
        {orderDeskEmailsLoading && (
          <Spinner
            classNames={{
              circle2: "border-b-secondary-light",
              circle1: "border-b-secondary-light",
            }}
            size="md"
          />
        )}
      </Stack>
      <Stack direction="row" gap={2} mb={2}>
        <TextField
          placeholder="Add emails customers send orders to"
          size="small"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          sx={{ flexGrow: 1 }}
        />
        <Button
          style={{ minWidth: 120 }}
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          isDisabled={!newEmail}
          isLoading={addingEmail}
          onPress={handleAddEmail}
        >
          {addingEmail ? "Connecting..." : "Connect"}
        </Button>
      </Stack>
      {orderDeskEmails?.data?.order_desk_emails?.map(({ id, email }) => (
        <React.Fragment key={id}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography>{email}</Typography>
            <Box display="flex" alignItems="center">
              <Typography color="success.main" mr={1}>
                Connected
              </Typography>
              <Button
                size="sm"
                radius="full"
                className="border p-1 bg-transparent"
                onClick={() => handleDeleteClick(id, email)}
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
          <Divider />
        </React.Fragment>
      ))}
      {/* Whatsapp provisioned */}
      <Stack direction="row" alignItems="center" gap={1} py={1}>
        <WhatsApp color="success" />
        <Typography variant="h6">Provisioned WhatsApp number</Typography>
      </Stack>
      <Stack gap={2}>
        {orderDeskEmails?.data?.order_desk_phone?.map(({ id, type, phone }) => (
          <Stack
            key={id}
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            gap={4}
            maxWidth="35%"
          >
            <Typography
              variant="body1"
              display="flex"
              alignItems="center"
              gap={1}
            >
              <Call fontSize="small" color="success" /> {type}
            </Typography>
            <Typography variant="body1">{phone}</Typography>
          </Stack>
        ))}
        <Stack
          direction="row"
          gap={2}
          alignItems="center"
          justifyContent="flex-end"
        >
          <Button
            variant="solid"
            className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
            isLoading={requestingChange}
            onPress={() =>
              requestChange(undefined, {
                onSuccess: ({ display_message }) =>
                  toast.success(display_message),
                onError: (error) => {
                  console.error("Failed to request phone number change", error);
                  toast.error(
                    (error as any).display_message ||
                      (error as any).internal_message
                  );
                },
              })
            }
          >
            Request change
          </Button>
        </Stack>
      </Stack>
      <Divider />
      {/* Restricted Emails */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row" alignItems="center" gap={1} py={1}>
          <Block color="warning" />
          <Typography variant="h6">Restricted emails</Typography>
        </Stack>
        {restrictedOrderDeskEmailsLoading && (
          <Spinner
            classNames={{
              circle2: "border-b-secondary-light",
              circle1: "border-b-secondary-light",
            }}
            size="md"
          />
        )}
      </Stack>
      <Stack gap={2}>
        <Stack direction="row" gap={2} mb={2}>
          <TextField
            placeholder="Emails that should not be processed as orders"
            size="small"
            value={restrictedEmail}
            onChange={(e) => setRestrictedEmail(e.target.value)}
            sx={{ flexGrow: 1 }}
          />
          <Button
            style={{ minWidth: 120 }}
            className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
            isDisabled={!restrictedEmail}
            isLoading={restrictingEmail}
            onPress={handleRestrictEmail}
          >
            {restrictingEmail ? "Restricting..." : "Restrict"}
          </Button>
        </Stack>
        {restrictedOrderDeskEmails?.data?.blocked_emails?.map((email) => (
          <React.Fragment key={email}>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Typography>{email}</Typography>
              <Box display="flex" alignItems="center">
                <Typography color="warning.main" mr={1}>
                  Restricted
                </Typography>
                <Button
                  size="sm"
                  radius="full"
                  className="border p-1 bg-transparent"
                  onClick={() => handleRestrictEmailDeleteClick(email)}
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
            <Divider />
          </React.Fragment>
        ))}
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
                  onPress={
                    !!emailToDelete?.id ? handleDelete : handleRestrictedDelete
                  }
                  isLoading={deletingEmail}
                >
                  {deletingEmail || deletingRestrictedEmail
                    ? "Deleting..."
                    : "Yes, Delete"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </Stack>
  );
};

export default OrderEmails;
