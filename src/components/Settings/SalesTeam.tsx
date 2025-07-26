import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import React, { useState } from "react";
import {
  useAddSalesTeamMember,
  useDeleteSalesTeamMember,
  useGetSalesTeamMembers,
} from "@/app/apis/settings";
import { toast } from "sonner";
import ListWithAdder from "@/app/lib/ListWithAdder";
import ListItem from "@/app/lib/ListItem";
import Typography from "@mui/material/Typography";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const SalesTeam = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [countryCode, setCountryCode] = useState("+1");

  const { data: salesTeamMembers, isLoading: salesTeamMembersLoading } =
    useGetSalesTeamMembers();

  const { mutate: addSalesTeamMember, isPending: updatingUser } =
    useAddSalesTeamMember();
  const { mutate: deleteUser, isPending: deletingUser } =
    useDeleteSalesTeamMember();

  const onDelete = (onClose: () => void, id: string) => {
    deleteUser(
      { id },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
        },
        onError: (error) => {
          console.error(error);
          toast.error((error as any).display_message);
        },
        onSettled() {
          onClose();
        },
      }
    );
  };
  const validatePhoneNumber = (number: string) => {
    const regex = /^[0-9]*$/;
    if (!regex.test(number)) {
      setPhoneError("Phone number must contain only digits.");
      return false;
    }
    setPhoneError("");
    return true;
  };
  const handleSaveChanges = () => {
    addSalesTeamMember(
      {
        data: {
          firstName,
          lastName,
          phoneWithCountryCode: `${countryCode}${phoneNumber}`,
        },
      },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
          setFirstName("");
          setLastName("");
          setPhoneNumber("");
          setCountryCode("+1");
        },
        onError: (error) => {
          console.error(error);
          toast.error((error as any).display_message);
        },
      }
    );
  };

  return (
    <Stack gap={1}>
      <Typography variant="h6">Associated sales team</Typography>
      <Stack>
        <ListWithAdder
          buttonLabel="Add"
          validationError={phoneError}
          searchComponent={
            <Stack flex={1} direction="row" gap={2} alignItems="center">
              <TextField
                sx={{ flex: 1 }}
                label="First Name"
                variant="outlined"
                size="small"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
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
                        minWidth: 72,
                        padding: 0,
                        " fieldset": {
                          border: "none !important",
                          outline: "none !important",
                        },
                        "& .MuiOutlinedInput-input.MuiInputBase-input": {
                          padding: 1,
                        },
                        " .MuiOutlinedInput-notchedOutline": {
                          paddingRight: 0,
                        },
                      }}
                      variant="outlined"
                    >
                      <MenuItem value="+1">+1</MenuItem>
                      <MenuItem value="+44">+44 </MenuItem>
                      <MenuItem value="+91">+91</MenuItem>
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
              />
            </Stack>
          }
          list={salesTeamMembers?.data || []}
          buttonProps={{
            style: { minWidth: 100 },
            isDisabled:
              !firstName ||
              !lastName ||
              !phoneNumber ||
              !!phoneError ||
              salesTeamMembersLoading,
            isLoading: updatingUser,
            onPress: handleSaveChanges,
          }}
          renderListItem={({
            id,
            firstName,
            lastName,
            phoneWithCountryCode,
          }) => (
            <React.Fragment key={id}>
              <ListItem
                name={firstName + " " + lastName}
                description=""
                subTitle={phoneWithCountryCode}
                deleteModalDescription={`Are you sure you want to delete ${
                  firstName + " " + lastName
                }? This action cannot be undone.`}
                handleDeleteConfirm={(onClose) => onDelete(onClose, id)}
                isDeleting={deletingUser}
              />
            </React.Fragment>
          )}
        />
      </Stack>
    </Stack>
  );
};

export default SalesTeam;
