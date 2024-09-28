import React, { useState } from "react";
import {
  Stack,
  Typography,
  Box,
  IconButton,
  Divider,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";

const OrderEmails = ({
  emails,
  onDelete,
}: {
  emails: {
    id: string;
    email: string;
  }[];
  onDelete: (id: string) => void;
}) => {
  const [newEmail, setNewEmail] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [emailToDelete, setEmailToDelete] = useState<{
    id: string;
    email: string;
  } | null>(null);

  const handleDeleteClick = (id: string, email: string) => {
    setEmailToDelete({ id, email });
    setOpenModal(true);
  };

  const handleConfirmDelete = () => {
    if (emailToDelete) {
      onDelete(emailToDelete.id);
    }
    setOpenModal(false);
    setEmailToDelete(null);
  };
  const handleAddEmail = () => {
    if (newEmail) {
      // onAdd(newEmail);
      setNewEmail("");
    }
  };

  return (
    <Stack width={"100%"} gap={2}>
      <Typography variant="h6">Order desk emails</Typography>
      <Stack direction="row" gap={2} mb={2}>
        <TextField
          placeholder="Add emails customers send orders to"
          size="small"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          sx={{ flexGrow: 1 }}
        />
        <Button variant="contained" color="primary" sx={{ minWidth: 120 }}>
          Connect
        </Button>
      </Stack>
      {emails.map(({ id, email }, index) => (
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
              <IconButton
                size="small"
                sx={{
                  backgroundColor: (theme) => theme.palette.grey[100],
                  p: 1,
                }}
                onClick={() => handleDeleteClick(id, email)}
              >
                <Box
                  component="img"
                  src="/icons/trash.png"
                  sx={{ width: 18, height: 18, objectFit: "contain" }}
                />
              </IconButton>
            </Box>
          </Box>
          <Divider />
        </React.Fragment>
      ))}
      {/* Delete email modal */}
      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle>Delete email</DialogTitle>
        <DialogContent>
          Are you sure you want to delete{" "}
          <strong>{emailToDelete?.email}</strong>?
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={() => setOpenModal(false)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleConfirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};

export default OrderEmails;
