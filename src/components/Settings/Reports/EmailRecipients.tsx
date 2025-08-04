import ListWithAdder from "@/app/lib/ListWithAdder";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import React from "react";
import { toast } from "sonner";
import {
  useAddReportsRecipients,
  useDeleteReportsRecipients,
  useGetReportsRecipients,
} from "@/app/apis/settings";
import ListItem from "@/app/lib/ListItem";

const EmailRecipients = () => {
  const [email, setEmail] = React.useState("");
  const { data: reportsRecipients, isPending: loadingReportsRecipients } =
    useGetReportsRecipients();
  const {
    mutate: addReportsRecipients,
    isPending: loadingAddReportsRecipients,
  } = useAddReportsRecipients();
  const {
    mutate: deleteReportsRecipients,
    isPending: deletingReportsRecipients,
  } = useDeleteReportsRecipients();
  const handleEmailDelete = (onClose: () => void, email: string) => {
    if (email) {
      deleteReportsRecipients(
        { email },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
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
  const handleEmailAdd = (email: string) => {
    if (email) {
      addReportsRecipients(
        { email },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            setEmail("");
          },
          onError: (error) => {
            toast.error((error as any)?.display_message);
            console.error("Failed to add reports recipient", error);
          },
        }
      );
    }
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
          inputProps={{
            value: email,
            onChange: (e) => setEmail(e.target.value),
            type: "email",
          }}
          buttonProps={{
            isDisabled: loadingReportsRecipients,
            isLoading: loadingAddReportsRecipients,
            onPress: () => handleEmailAdd(email),
          }}
          list={reportsRecipients?.data?.emails || []}
          renderListItem={(email) => (
            <React.Fragment key={email}>
              <ListItem
                name={email}
                description=""
                deleteModalDescription={`Are you sure you want to delete the email ${email}? This action cannot be undone.`}
                handleDeleteConfirm={(onClose) =>
                  handleEmailDelete(onClose, email)
                }
                isDeleting={deletingReportsRecipients}
              />
            </React.Fragment>
          )}
        />
      </Stack>
    </>
  );
};

export default EmailRecipients;
