import Check from "@mui/icons-material/Check";
import Close from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import React from "react";

const PasswordRules = ({ newPassword }: { newPassword: string }) => {
  return (
    <>
      <Typography variant="h6" fontWeight={500}>
        Password Requirements
      </Typography>
      <Typography
        variant="body2"
        sx={{
          display: "flex",
          alignItems: "center",
          color: newPassword.length > 7 ? "success.main" : "error.main",
        }}
      >
        {newPassword.length > 7 ? (
          <Check fontSize="small" />
        ) : (
          <Close fontSize="small" />
        )}
        Minimum 8 Characters
      </Typography>
      <Typography
        variant="body2"
        sx={{
          display: "flex",
          alignItems: "center",
          color: newPassword.match(/[0-9]/) ? "success.main" : "error.main",
        }}
      >
        {newPassword.match(/[0-9]/) ? (
          <Check fontSize="small" />
        ) : (
          <Close fontSize="small" />
        )}
        Contains At Least 1 Number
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
        Contains At Least 1 Special Character
      </Typography>
      <Typography
        variant="body2"
        sx={{
          display: "flex",
          alignItems: "center",
          color: newPassword.match(/[A-Z]/) ? "success.main" : "error.main",
        }}
      >
        {newPassword.match(/[A-Z]/) ? (
          <Check fontSize="small" />
        ) : (
          <Close fontSize="small" />
        )}
        Contains At Least 1 Uppercase Letter
      </Typography>
      <Typography
        variant="body2"
        sx={{
          display: "flex",
          alignItems: "center",
          color: newPassword.match(/[a-z]/) ? "success.main" : "error.main",
        }}
      >
        {newPassword.match(/[a-z]/) ? (
          <Check fontSize="small" />
        ) : (
          <Close fontSize="small" />
        )}
        Contains At Least 1 Lowercase Letter
      </Typography>
    </>
  );
};

export default PasswordRules;

interface ValidatePasswordParams {
  newPassword: string;
  confirmPassword: string;
}

const validatePassword = ({
  newPassword,
  confirmPassword,
}: ValidatePasswordParams): string => {
  if (newPassword !== confirmPassword) {
    return "Passwords do not match";
  }
  if (newPassword.length < 8) {
    return "Password must be at least 8 characters long";
  }
  if (!/[0-9]/.test(newPassword)) {
    return "Password must contain at least 1 number";
  }
  if (!/[a-z]/.test(newPassword)) {
    return "Password must contain at least 1 lowercase letter";
  }
  if (!/[A-Z]/.test(newPassword)) {
    return "Password must contain at least 1 uppercase letter";
  }
  if (!/[^a-zA-Z0-9]/.test(newPassword)) {
    return "Password must contain at least 1 special character";
  }
  return "";
};
export { validatePassword };
