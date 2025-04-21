import Stack from "@mui/material/Stack";
import React, { ChangeEvent, useEffect, useState } from "react";
import DeliveryDetails from "./deliveryDetails";
import Typography from "@mui/material/Typography";
import { Block } from "@mui/icons-material";
import {
  useCompany,
  useDeleteRestrictedOrderDeskEmail,
  useGetRestrictedOrderDeskEmails,
  useRestrictedEmail,
  useUpdateDeliveryDetails,
} from "@/app/api";
import { toast } from "sonner";
import { Spinner } from "@heroui/spinner";
import TextField from "@mui/material/TextField";
import { Button } from "@heroui/button";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import { ModalDialog } from "@/components/Modals/ModalDialog";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import Switch from "@/components/Switch";
import RadioGroup from "@mui/material/RadioGroup";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";

const Preferences = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [info, setInfo] = useState({ require_validation_always: false });
  const [isChanged, setIsChanged] = useState(false);
  const [validationRequiredConfirmation, setValidationRequiredConfirmation] =
    useState({
      active: false,
      data: null,
    });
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

  const onCheckValueChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isChanged) setIsChanged(!isChanged);
    setValidationRequiredConfirmation({
      active: true,
      data: {
        [e.target.name]: e.target.checked,
      },
    } as any);
    onOpen();
  };
  const handleCheckValueChange = () => {
    setInfo((prev) => ({
      ...(prev as any),
      ...(validationRequiredConfirmation?.data || {}),
    }));
    onClose();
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
    <Stack>
      <DeliveryDetails />
      {/* Order Preferences */}
      <Stack mt={2}>
        <Typography variant="h6">Order preferences</Typography>
        <Stack direction="row" gap={2} alignItems="center" my={2}>
          <Typography sx={{ minWidth: 200 }}>
            Require validation always
          </Typography>
          <Switch
            name="require_validation_always"
            checked={info?.require_validation_always}
            onChange={onCheckValueChange}
          />
        </Stack>
      </Stack>
      {/* Restricted Emails */}
      <>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Stack direction="row" alignItems="center" gap={1} py={1}>
            <Block color="warning" />
            <Typography variant="body2" fontWeight={600}>
              Restricted emails
            </Typography>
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
              variant="bordered"
              style={{ minWidth: 120 }}
              className="disabled:opacity-20 disabled:hover:opacity-20"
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
      <Divider sx={{ my: 2 }} />

      {/* Automation Performance Report */}
      <Typography variant="h6">Automation Performance Report</Typography>
      <>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="body2" fontWeight={600} py={1}>
            Recipients of the report
          </Typography>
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
        {/* Report Recipients */}
        <Stack gap={2}>
          <Stack direction="row" gap={2} mb={2}>
            <TextField
              placeholder="Emails that should receive the report"
              size="small"
              value={restrictedEmail}
              onChange={(e) => setRestrictedEmail(e.target.value)}
              sx={{ flexGrow: 1 }}
            />
            <Button
              variant="bordered"
              style={{ minWidth: 120 }}
              className="disabled:opacity-20 disabled:hover:opacity-20"
              isDisabled={!restrictedEmail}
              isLoading={restrictingEmail}
              onPress={handleRestrictEmail}
            >
              {restrictingEmail ? "Adding..." : "Add"}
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
            </React.Fragment>
          ))}
          <Stack direction="row" alignItems="center" gap={3}>
            <Typography variant="body2" fontWeight={600} mr={1} width={200}>
              Choose how often you’d like your AI performance updates
            </Typography>
            <FormControl>
              <RadioGroup
                row
                aria-labelledby="report-buttons-group-label"
                name="report-buttons-group"
                sx={{ gap: 2 }}
              >
                <FormControlLabel
                  value="Daily"
                  control={<Radio />}
                  label="Daily"
                />
                <FormControlLabel
                  value="Weekly (Sunday's)"
                  control={<Radio />}
                  label={
                    <Box display="flex">
                      <Typography>Weekly&nbsp;</Typography>
                      <Typography fontStyle="italic" fontWeight={100}>
                        (Sunday&apos;s)
                      </Typography>
                    </Box>
                  }
                />
              </RadioGroup>
            </FormControl>
          </Stack>
        </Stack>
        {/* Delete email modal */}
        <ModalDialog open={isOpen} onClose={onClose} isDismissable={true}>
          <ModalContent>
            {(onClose) => {
              return validationRequiredConfirmation.active ? (
                <>
                  <ModalHeader className="flex items-center gap-1">
                    Toggle Confirmation
                  </ModalHeader>
                  <ModalBody>
                    <Typography>Are you sure you want to enable?</Typography>
                  </ModalBody>
                  <ModalFooter className="pt-0 gap-2">
                    <Button
                      variant="bordered"
                      className="bg-transparent"
                      onPress={() => {
                        setValidationRequiredConfirmation({
                          active: false,
                          data: null,
                        });
                        onClose();
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      className="bg-red-400 text-white"
                      onPress={handleCheckValueChange}
                      isLoading={deletingRestrictedEmail}
                    >
                      {deletingRestrictedEmail ? "Deleting..." : "Yes, Delete"}
                    </Button>
                  </ModalFooter>
                </>
              ) : (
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
              );
            }}
          </ModalContent>
        </ModalDialog>
      </>
    </Stack>
  );
};

export default Preferences;
