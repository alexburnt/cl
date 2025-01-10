import React, { useEffect, useState } from "react";
import {
  Stack,
  TextField,
  Typography,
  Divider,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Check, Close, Visibility, VisibilityOff } from "@mui/icons-material";
import { Button } from "@nextui-org/button";
import { useAppContext } from "@/app/hooks/useAppContext";
import {
  useChangeUserPassword,
  useUpdateUserDetails,
  useUserById,
} from "@/app/api";
import { toast } from "sonner";

const Profile = () => {
  const [
    {
      user: { id, email },
    },
  ] = useAppContext();
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  // Add state for password visibility
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const {
    data: user,
    isLoading: userLoading,
    isSuccess: userSuccess,
  } = useUserById(id);
  const { mutate: updateUser, isPending: updatingUser } =
    useUpdateUserDetails();
  const { mutate: updatePassword, isPending: updatingPassword } =
    useChangeUserPassword();

  // toggle function for password visibility
  const togglePasswordVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSaveChanges = () => {
    updateUser(
      {
        id,
        first_name: firstName,
        last_name: lastName,
      },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
        },
        onError: (error) => {
          toast.error((error as any)?.display_message);
          console.error("Failed to update user details", error);
        },
      }
    );
  };
  const handleSavePassword = () => {
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    updatePassword(
      {
        userId: id,
        data: {
          old_password: currentPassword,
          new_password: newPassword,
        },
      },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
          setShowPasswordChange(false);
          setCurrentPassword("");
          setNewPassword("");
          setConfirmPassword("");
        },
        onError: (error) => {
          toast.error((error as any)?.display_message);
          console.error("Failed to change user password", error);
        },
      }
    );
    setError("");
  };
  useEffect(() => {
    if (userSuccess) {
      setFirstName(user?.data?.first_name);
      setLastName(user?.data?.last_name);
    }
  }, [userSuccess]);
  useEffect(() => {
    setError("");
  }, [newPassword, confirmPassword]);
  return (
    <Stack width={"100%"} gap={4}>
      <Typography variant="h6">Profile</Typography>
      <Stack direction="row" gap={2} alignItems="center">
        <TextField
          sx={{ flex: 1 }}
          label="First Name"
          variant="outlined"
          size="small"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          disabled={userLoading}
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
          disabled={userLoading}
        />
        <Button
          style={{ minWidth: 150 }}
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          isDisabled={
            (firstName === user?.data?.first_name &&
              lastName === user?.data?.last_name) ||
            !firstName ||
            !lastName
          }
          onPress={handleSaveChanges}
          isLoading={updatingUser}
        >
          {updatingUser ? "Saving..." : "Save Changes"}
        </Button>
      </Stack>
      <Stack direction="row" gap={1} alignItems="center">
        <Typography variant="body1" sx={{ flex: 0.125 }} fontWeight={600}>
          Email
        </Typography>
        <Typography variant="body1" sx={{ flex: 1 }}>
          {email}
        </Typography>
      </Stack>
      <Divider />
      {!showPasswordChange ? (
        <Stack direction="row" justifyContent="flex-end">
          <Button
            variant="bordered"
            className="hover:bg-primary-main hover:text-white"
            style={{ minWidth: 150 }}
            onPress={() => setShowPasswordChange(true)}
          >
            Change Password
          </Button>
        </Stack>
      ) : (
        <Stack gap={2}>
          <Typography variant="h6" fontSize={18} fontWeight={500}>
            Change Password
          </Typography>

          <Stack direction="row" gap={2}>
            <Stack flex={1}>
              <Typography variant="body1" fontWeight={600}>
                Password requirements
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: newPassword.match(/[0-9]/)
                    ? "success.main"
                    : "error.main",
                }}
              >
                {newPassword.match(/[0-9]/) ? (
                  <Check fontSize="small" />
                ) : (
                  <Close fontSize="small" />
                )}
                Contains at least 1 number
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: newPassword.match(/[!@#$%^&*]/)
                    ? "success.main"
                    : "error.main",
                }}
              >
                {newPassword.match(/[!@#$%^&*]/) ? (
                  <Check fontSize="small" />
                ) : (
                  <Close fontSize="small" />
                )}
                Contains at least 1 special character
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: newPassword.match(/[A-Z]/)
                    ? "success.main"
                    : "error.main",
                }}
              >
                {newPassword.match(/[A-Z]/) ? (
                  <Check fontSize="small" />
                ) : (
                  <Close fontSize="small" />
                )}
                Contains at least 1 uppercase letter
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  color: newPassword.match(/[a-z]/)
                    ? "success.main"
                    : "error.main",
                }}
              >
                {newPassword.match(/[a-z]/) ? (
                  <Check fontSize="small" />
                ) : (
                  <Close fontSize="small" />
                )}
                Contains at least 1 lowercase letter
              </Typography>
            </Stack>
            <Divider orientation="vertical" flexItem />
            <Stack gap={2} flex={2}>
              <TextField
                label="Current Password"
                type={showPasswords.current ? "text" : "password"}
                size="small"
                fullWidth
                name="current-password"
                autoComplete="off"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => togglePasswordVisibility("current")}
                      >
                        {showPasswords.current ? (
                          <VisibilityOff fontSize="small" />
                        ) : (
                          <Visibility fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                // error={currentPassword.length > 0 && currentPassword.length < 8}
                helperText={false ? "Incorrect password" : ""}
              />
              <TextField
                label="New Password"
                type={showPasswords.new ? "text" : "password"}
                size="small"
                fullWidth
                name="new-password"
                autoComplete="off"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => togglePasswordVisibility("new")}
                      >
                        {showPasswords.new ? (
                          <VisibilityOff fontSize="small" />
                        ) : (
                          <Visibility fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                error={error.length > 0}
              />
              <TextField
                label="Confirm Password"
                type={showPasswords.confirm ? "text" : "password"}
                size="small"
                fullWidth
                name="confirm-password"
                autoComplete="off"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => togglePasswordVisibility("confirm")}
                      >
                        {showPasswords.confirm ? (
                          <VisibilityOff fontSize="small" />
                        ) : (
                          <Visibility fontSize="small" />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                error={error.length > 0}
                helperText={error}
              />
            </Stack>
          </Stack>
          <Stack direction="row" justifyContent="flex-end" gap={1}>
            <Button
              variant="bordered"
              style={{ minWidth: 100 }}
              onPress={() => setShowPasswordChange(false)}
            >
              Cancel
            </Button>
            <Button
              style={{ minWidth: 100 }}
              className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
              onPress={handleSavePassword}
              isLoading={updatingPassword}
              isDisabled={!currentPassword || !newPassword || !confirmPassword}
            >
              Update
            </Button>
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};

export default Profile;
