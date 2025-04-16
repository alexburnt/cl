import { Button } from "@heroui/button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import React, { useState } from "react";
import { Select, MenuItem, Typography, Box, Divider } from "@mui/material";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { motion } from "framer-motion";
import { ModalDialog } from "@/components/Modals/ModalDialog";

const SalesTeamMember = ({
  id,
  full_name,
  phone,
}: {
  id: string;
  full_name: string;
  phone: string;
}) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isHovered, setIsHovered] = useState(false);
  // const { mutate: deleteUser, isPending: deletingUser } = useDeleteUser();

  // const onDelete = () => {
  //   deleteUser(id, {
  //     onSuccess: ({ display_message }) => {
  //       toast.success(display_message);
  //     },
  //     onError: (error) => {
  //       console.error(error);
  //       toast.error((error as any).display_message);
  //     },
  //     onSettled() {
  //       onClose();
  //     },
  //   });
  // };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.div
          style={{ overflow: "hidden" }}
          initial={{ x: -10, width: 0 }}
          animate={{
            x: isHovered ? 0 : -10,
            width: isHovered ? "auto" : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <Button
            size="sm"
            radius="full"
            className="border p-1 bg-transparent mr-2"
            onClick={() => onOpen()}
            isIconOnly
          >
            <Box
              component="img"
              src="/icons/trash.png"
              sx={{ width: 18, height: 18, objectFit: "contain" }}
            />
          </Button>
        </motion.div>
        <Stack flex={1}>
          <Typography variant="subtitle1" fontWeight={600}>
            {full_name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {phone}
          </Typography>
        </Stack>
      </Box>
      {/* Delete Confirmation Modal */}
      <ModalDialog open={isOpen} onClose={onClose} isDismissable={true}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex items-center gap-1">
                Delete Confirmation
              </ModalHeader>
              <ModalBody>
                <Typography>
                  Are you sure you want to delete {full_name}?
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
                  // onPress={onDelete}
                  // isLoading={deletingUser}
                >
                  {/* {deletingUser ? "Deleting..." : "Yes, Delete"} */}
                  delete
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </ModalDialog>
    </>
  );
};

const SalesTeam = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [countryCode, setCountryCode] = useState("");

  const validatePhoneNumber = (number: string) => {
    const regex = /^[0-9]*$/;
    if (!regex.test(number)) {
      setPhoneError("Phone number must contain only digits.");
      return false;
    }
    setPhoneError("");
    return true;
  };

  return (
    <Stack gap={2}>
      <Typography variant="h6">Sales Team</Typography>
      <Stack direction="row" gap={2} alignItems="center">
        <TextField
          sx={{ flex: 1 }}
          label="First Name"
          variant="outlined"
          size="small"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          //   disabled={userLoading}
        />
        <TextField
          sx={{ flex: 1 }}
          label="Last Name"
          variant="outlined"
          size="small"
          autoComplete="off"
          name="last-name"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          //   disabled={userLoading}
        />
        <TextField
          sx={{ flex: 1 }}
          label="Phone"
          variant="outlined"
          size="small"
          autoComplete="off"
          name="phone-number"
          InputProps={{
            style: { padding: 0 },
            startAdornment: (
              <Select
                defaultValue="+1"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                sx={{
                  minWidth: 60,
                  padding: 0,
                  " fieldset": {
                    border: "none !important",
                    outline: "none !important",
                  },
                  "& .MuiOutlinedInput-input.MuiInputBase-input": {
                    padding: 1,
                  },
                  " .MuiOutlinedInput-notchedOutline": {
                    border: 0,
                    paddingRight: 0,
                  },
                }}
                variant="outlined"
              >
                <MenuItem value="+1">+1</MenuItem>
                <MenuItem value="+44">+44</MenuItem>
                <MenuItem value="+91">+91</MenuItem>
                {/* Add more country codes as needed */}
              </Select>
            ),
          }}
          value={phoneNumber}
          onChange={(e) => {
            const value = e.target.value;
            setPhoneNumber(value);
            validatePhoneNumber(value);
          }}
          error={!!phoneError}
          helperText={phoneError}
          //   disabled={userLoading}
        />
        <Button
          style={{ minWidth: 100 }}
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          //   isDisabled={
          //     (firstName === user?.data?.first_name &&
          //       lastName === user?.data?.last_name) ||
          //     !firstName ||
          //     !lastName
          //   }
          //   onPress={handleSaveChanges}
          //   isLoading={updatingUser}
        >
          Add
        </Button>
      </Stack>
      <Stack my={1.5} gap={1}>
        {[{ id: 1 }, { id: 2 }].map((v) => (
          <>
            <SalesTeamMember
              id="id"
              full_name="cool name"
              phone="90034434322"
            />
            <Divider />
          </>
        ))}
      </Stack>
    </Stack>
  );
};

export default SalesTeam;
