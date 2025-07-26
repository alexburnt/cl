"use client";
import React, { FormEvent, useState } from "react";
import Image from "next/image";
import { Stack, TextField, useTheme, Typography, alpha } from "@mui/material";
import { useLogin } from "../api";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/button";
import { ActionNeeded } from "../utils/constants";
import { COLORS } from "../Theme";

const Login = () => {
  const theme = useTheme();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { mutate: login, isPending, isSuccess, error } = useLogin();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (!!email && !!password)
      login(
        { email, password },
        {
          onSuccess: ({ data }) => {
            const action = data?.action_needed;
            switch (action) {
              case ActionNeeded.PASSWORD_CHANGE_NEEDED:
                router.push("/change-password");
                break;
              case ActionNeeded.EMAIL_VERIFICATION_NEEDED:
                router.push("/email-verification");
                break;
              default:
                const route = sessionStorage.getItem("redirectPath");
                sessionStorage.removeItem("redirectPath");
                router.push(route || "/");
                break;
            }
          },
          onError: (err) => {
            setSubmitted(false);
          },
        }
      );
  };
  return (
    <Stack direction={"row"} flex={1} sx={{ overflow: "hidden" }}>
      {/* Left side - Image section */}
      <Stack
        p={2}
        flex={1}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ overflow: "hidden" }}
      >
        <Stack
          width={"100%"}
          flex={1}
          borderRadius={4}
          sx={{
            backgroundImage: `url(/images/login.png)`,
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "bottom",
          }}
        ></Stack>
      </Stack>

      {/* Right side - Form and logo section */}
      <Stack flex={1} justifyContent="flex-start" alignItems={"center"}>
        <Stack
          component={"form"}
          py={8}
          px={5}
          borderRadius={4}
          sx={{
            border: (theme) => `1px solid ${theme.palette.primary.main}`,
          }}
          minHeight={700}
          minWidth={490}
          gap={4}
          mt={-5}
          justifyContent="space-evenly"
          onSubmit={handleSubmit}
        >
          {/* Logo section */}
          <Stack direction="row" justifyContent="center" alignItems="center">
            <Image
              src="/images/burnt.png"
              alt="Logo"
              width={200}
              height={150}
              style={{ objectFit: "contain" }}
            />
          </Stack>
          <Stack gap={4}>
            {/* Email input */}
            <TextField
              label="Email"
              variant="outlined"
              fullWidth
              autoComplete="new-email"
              className="!mt-0"
              sx={{
                backgroundColor: theme.palette.primary.light,
                borderRadius: 3,
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
              onChange={handleEmailChange}
              disabled={isPending}
              error={submitted && !email}
              helperText={submitted && !email ? "Please enter an email" : ""}
            />

            {/* Password input */}
            <Stack className="!mt-0">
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
                disabled={isPending}
                error={submitted && !password}
                helperText={
                  submitted && !password ? "Please enter a password" : ""
                }
              />

              {/* Remember me and Forgot password */}
              <Stack
                direction="row"
                justifyContent="flex-end"
                alignItems="center"
                mt={1}
              >
                {/* <FormControlLabel
                control={<Checkbox size="small" />}
                label="Remember me"
              /> */}
                <Typography
                  component="button"
                  type="button"
                  onClick={() => router.push("/reset-password")}
                  variant="body2"
                  sx={{
                    color: COLORS.BLUE_COLOR,
                    textTransform: "none",
                    padding: "0 5px",
                    "&:hover": {
                      backgroundColor: alpha(COLORS.BLUE_COLOR, 0.1),
                      borderRadius: "50px",
                    },
                  }}
                >
                  Forgot password?
                </Typography>
              </Stack>
            </Stack>

            {/* Sign In and Sign Up buttons */}
            <Stack gap={1} className="!mt-0">
              {!!error && (
                <Typography color="error" variant="body2" textAlign={"center"}>
                  {(error as any)?.display_message}
                </Typography>
              )}
              <Button
                type="submit"
                isLoading={isPending}
                variant="solid"
                size="md"
                className="bg-primary-dark text-white min-h-11 disabled:opacity-50"
                isDisabled={submitted && isSuccess}
              >
                {submitted && isSuccess ? "Welcome Back!" : "Sign In"}
              </Button>
              {/* <Button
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
            </Button> */}
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Login;
