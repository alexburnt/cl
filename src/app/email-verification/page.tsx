"use client";
import { Stack, TextField, Typography } from "@mui/material";
import React, { useState } from "react";
import { Button } from "@nextui-org/button";
import { toast } from "sonner";
import { useAppContext } from "../hooks/useAppContext";
import { COLORS } from "@/app/Theme";
import { useVerifyEmail } from "@/app/api";
import { useRouter } from "next/navigation";

const EmailVerification = () => {
  const router = useRouter();
  const [
    {
      user: { email },
      activeCompany: { tenant_id },
    },
  ] = useAppContext();
  const [verificationCode, setVerificationCode] = useState(Array(6).fill(""));
  const { mutate: verifyEmail, isPending: verifyingEmail } = useVerifyEmail();

  const handleChange = (index: number, value: string) => {
    if (/^[0-9]$/.test(value) || value === "") {
      const newCode = [...verificationCode];
      newCode[index] = value;
      setVerificationCode(newCode);
    }
  };

  const handleVerify = () => {
    const code = verificationCode.join("");
    if (code.length === 6) {
      verifyEmail(
        { email, verificationCode: parseInt(code), tenantId: tenant_id },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            router.push("/");
          },
          onError: (error) => {
            console.log(error);
            toast.error((error as any)?.display_message);
          },
        }
      );
    } else {
      toast.error("Please enter a valid 6-digit code.");
    }
  };

  return (
    <Stack gap={2} sx={{ maxWidth: 424 }}>
      <Typography variant="h5" fontWeight={500} textAlign="center">
        Check your inbox!
      </Typography>
      <Typography variant="body2" fontWeight={500} textAlign="center">
        Please enter the code we sent to{" "}
        <span className="text-blue-600">{email}.</span>
      </Typography>
      <Stack className="my-2">
        <Stack direction="row" justifyContent="center" gap={2}>
          {Array.from({ length: 6 }).map((_, index) => (
            <TextField
              key={index}
              type="text"
              className="w-14 h-14 shadow-md rounded-xl"
              sx={{ fieldset: { borderColor: COLORS.GREEN_COLOR } }}
              InputProps={{
                style: {
                  borderRadius: "0.75rem",
                },
              }}
              inputProps={{
                maxLength: 1,
                style: {
                  textAlign: "center",
                  fontSize: 24,
                  padding: 14,
                  height: 56,
                  boxSizing: "border-box",
                },
                onKeyUp: (e) => {
                  if (e.key === "Backspace" && index > 0) {
                    const prevInput = document.getElementById(
                      `code-input-${index - 1}`
                    );
                    if (prevInput) prevInput.focus();
                  } else if (
                    e.key !== "Backspace" &&
                    !isNaN(Number(e.key)) &&
                    index < verificationCode.length - 1
                  ) {
                    const nextInput = document.getElementById(
                      `code-input-${index + 1}`
                    );
                    if (nextInput) nextInput.focus();
                  }
                },
              }}
              id={`code-input-${index}`}
              onChange={(e) => handleChange(index, e.target.value)}
              value={verificationCode[index]}
              disabled={verifyingEmail}
            />
          ))}
        </Stack>
        <Typography
          variant="body2"
          className="text-blue-600 cursor-pointer hover:underline"
          sx={{ my: 2 }}
        >
          Resend code
        </Typography>
        <Button
          className="bg-primary-dark text-white text-md my-4"
          onPress={handleVerify}
          isLoading={verifyingEmail}
        >
          {verifyingEmail ? "Verifying..." : "Verify email"}
        </Button>
      </Stack>
    </Stack>
  );
};

export default EmailVerification;
