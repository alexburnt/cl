import React, { useState } from "react";
import {
  Stack,
  TextField,
  Button,
  Typography,
  Divider,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Check, Close, Visibility, VisibilityOff } from "@mui/icons-material";
type User = {
  firstName: string;
  lastName: string;
  email: string;
};
const Profile = (props: User) => {
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  // Add state for password visibility
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [firstName, setFirstName] = useState(props?.firstName || "");
  const [lastName, setLastName] = useState(props?.lastName || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // Add toggle function for password visibility
  const togglePasswordVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSavePassword = () => {
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
  };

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
        <Button
          variant="contained"
          sx={{ minWidth: 150 }}
          disabled={
            (firstName === props?.firstName && lastName === props?.lastName) ||
            !firstName ||
            !lastName
          }
        >
          Save Changes
        </Button>
      </Stack>
      <Stack direction="row" gap={1} alignItems="center">
        <Typography variant="body1" sx={{ flex: 0.125 }} fontWeight={600}>
          Email
        </Typography>
        <Typography variant="body1" sx={{ flex: 1 }}>
          {props?.email}
        </Typography>
      </Stack>
      <Divider />
      {!showPasswordChange ? (
        <Stack direction="row" justifyContent="flex-end">
          <Button
            variant="outlined"
            sx={{ minWidth: 150 }}
            onClick={() => setShowPasswordChange(true)}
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
                helperText={
                  currentPassword.length > 0 && currentPassword.length < 8
                    ? "Incorrect password"
                    : ""
                }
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
              variant="outlined"
              sx={{ minWidth: 100 }}
              onClick={() => setShowPasswordChange(false)}
            >
              Cancel
            </Button>
            <Button
              sx={{ minWidth: 100 }}
              variant="contained"
              onClick={handleSavePassword}
              disabled={!currentPassword || !newPassword || !confirmPassword}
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
