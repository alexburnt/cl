import {
  useDeleteRestrictedOrderDeskEmail,
  useGetRestrictedOrderDeskEmails,
  useRestrictedEmail,
} from "@/app/apis/settings";
import ListItem from "@/app/lib/ListItem";
import ListWithAdder from "@/app/lib/ListWithAdder";
import { Block } from "@mui/icons-material";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React, { useState } from "react";
import { toast } from "sonner";

const RestrictEmails = () => {
  const [restrictedEmail, setRestrictedEmail] = useState("");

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
  const handleRestrictedDelete = (onClose: () => void, email: string) => {
    if (email) {
      deleteRestrictedOrderDeskEmail(
        { email },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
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
              <ListItem
                name={email}
                description="Restricted"
                isDeleting={deletingRestrictedEmail}
                disabled={restrictedOrderDeskEmailsLoading}
                deleteModalDescription={`Are you sure you want to delete the restricted email ${email}? This action cannot be undone.`}
                handleDeleteConfirm={(onClose) =>
                  handleRestrictedDelete(onClose, email)
                }
              />
            </React.Fragment>
          )}
        />
      </Stack>
    </>
  );
};

export default RestrictEmails;
