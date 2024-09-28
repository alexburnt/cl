"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  Stack,
  Button,
  TextField,
  useTheme,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { COLORS } from "../Theme";
import { useLogin } from "../api";

const Login = () => {
  const theme = useTheme();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate: login } = useLogin();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = () => {
    login({ email, password });
  };

  return (
    <Stack direction={"row"} p={2} flex={1}>
      <Stack flex={1} justifyContent={"center"} alignItems={"center"}>
        <Image
          src="/images/login.png"
          alt="Login"
          width={0}
          height={0}
          sizes="100vw"
          style={{ objectFit: "contain", height: "100%", width: "100%" }}
        />
      </Stack>
      <Stack flex={1} justifyContent={"center"} alignItems={"center"}>
        <Stack
          py={8}
          px={5}
          borderRadius={4}
          spacing={2}
          sx={{
            border: (theme) => `1px solid ${theme.palette.primary.main}`,
          }}
          minHeight={700}
          minWidth={490}
          gap={4}
        >
          <Stack direction="row" justifyContent="center" alignItems="center">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={250}
              height={150}
              style={{ marginBottom: "20px", objectFit: "contain" }}
            />
          </Stack>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            autoComplete="new-email"
            sx={{
              backgroundColor: theme.palette.primary.light,
              borderRadius: 3,
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
            onChange={handleEmailChange}
          />
          <Stack>
            <TextField
              label="Password"
              type="password"
              variant="outlined"
              fullWidth
              autoComplete="new-password"
              sx={{
                backgroundColor: theme.palette.primary.light,
                borderRadius: 3,
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
              onChange={handlePasswordChange}
            />
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <FormControlLabel
                control={<Checkbox size="small" />}
                label="Remember me"
              />
              <Button
                sx={{
                  color: COLORS.BLUE_COLOR,
                  textTransform: "none",
                  padding: 0,
                  "&:hover": {
                    backgroundColor: "transparent",
                    textDecoration: "underline",
                  },
                }}
                disableRipple
              >
                Forgot password?
              </Button>
            </Stack>
          </Stack>
          <Stack gap={1} sx={{ mt: "0 !important" }}>
            <Button
              variant="contained"
              sx={{ borderRadius: 3, minWidth: 400, minHeight: 44 }}
              onClick={handleSubmit}
            >
              Sign in
            </Button>
            <Button
              sx={{
                justifyContent: "flex-start",
                color: COLORS.BLUE_COLOR,
                textTransform: "none",
                padding: 0,
                "&:hover": {
                  backgroundColor: "transparent",
                  textDecoration: "underline",
                },
              }}
              disableRipple
            >
              Sign up as an admin
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Login;
