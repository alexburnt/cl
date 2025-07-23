"use client";
import {
  Divider,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import Check from "@mui/icons-material/Check";
import Close from "@mui/icons-material/Close";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/app/hooks/useAppContext";
import { useChangeTempPassword, useResetPassword } from "@/app/api";

const ChangePassword = ({
  onSuccess,
  isResetFlow,
}: {
  onSuccess?: () => void;
  isResetFlow?: boolean;
}) => {
  const router = useRouter();
  const [
    {
      user: { email, full_name },
      activeCompany: { tenant_id },
    },
  ] = useAppContext();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPasswords, setShowPasswords] = useState({
    new: false,
    confirm: false,
  });
  const {
    mutate: changePassword,
    isPending: changingPassword,
    isSuccess: changePasswordSuccess,
  } = useChangeTempPassword();
  const {
    mutate: resetPassword,
    isPending: resetingPassword,
    isSuccess: resetPasswordSuccess,
  } = useResetPassword();
  const togglePasswordVisibility = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const validatePassword = () => {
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
  const handleSavePassword = () => {
    let errorMessage = validatePassword();

    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    changePassword(
      {
        email,
        new_password: newPassword,
        tenant_id,
      },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
          onSuccess ? onSuccess() : router.push("/email-verification");
        },
        onError: (error) => {
          toast.error((error as any)?.display_message);
          console.error("Failed to change user password", error);
        },
      }
    );
    setError("");
  };
  const handleResetPassword = () => {
    let errorMessage = validatePassword();
    if (errorMessage) {
      setError(errorMessage);
      return;
    }
    resetPassword(
      {
        email,
        newPassword,
      },
      {
        onSuccess: ({ display_message }) => {
          toast.success(display_message);
          onSuccess ? onSuccess() : router.push("/login");
        },
        onError: (error) => {
          toast.error((error as any)?.display_message);
          console.error("Failed to reset password", error);
        },
      }
    );
    setError("");
  };
  return (
    <Stack gap={2} sx={{ minWidth: "70%" }}>
      <Typography variant="h5" fontWeight={500}>
        Create Password
      </Typography>
      <Stack direction="row" gap={2}>
        <Stack flex={1} gap={3} className="py-6">
          <Stack gap={0.25}>
            <Typography variant="body1" fontWeight={600}>
              {full_name}
            </Typography>
            <Typography variant="body2">{email}</Typography>
          </Stack>

          <Stack gap={0.25}>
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
              Contains At Least 1 Uppercase Letter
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
              Contains At Least 1 Lowercase Letter
            </Typography>
          </Stack>
        </Stack>
        <Divider orientation="vertical" sx={{ mx: 5 }} flexItem />
        <Stack gap={2} flex={2} justifyContent={"center"} className="py-6">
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
                  {showPasswords.new ? (
                    <VisibilityOff
                      fontSize="small"
                      className="cursor-pointer"
                      onClick={() => togglePasswordVisibility("new")}
                    />
                  ) : (
                    <Visibility
                      fontSize="small"
                      className="cursor-pointer"
                      onClick={() => togglePasswordVisibility("new")}
                    />
                  )}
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
                  {showPasswords.confirm ? (
                    <VisibilityOff
                      fontSize="small"
                      className="cursor-pointer"
                      onClick={() => togglePasswordVisibility("confirm")}
                    />
                  ) : (
                    <Visibility
                      fontSize="small"
                      className="cursor-pointer"
                      onClick={() => togglePasswordVisibility("confirm")}
                    />
                  )}
                </InputAdornment>
              ),
            }}
            error={error.length > 0}
            helperText={error}
          />
          <Stack
            direction="row"
            justifyContent="flex-end"
            gap={1}
            className="my-2"
          >
            <Button
              style={{ minWidth: 100 }}
              className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
              onPress={isResetFlow ? handleResetPassword : handleSavePassword}
              isLoading={changingPassword || resetingPassword}
              isDisabled={
                !newPassword ||
                !confirmPassword ||
                resetPasswordSuccess ||
                changePasswordSuccess
              }
            >
              Change Password
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default ChangePassword;
