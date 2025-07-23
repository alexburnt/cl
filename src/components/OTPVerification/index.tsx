"use client";
import { Stack, TextField, Typography } from "@mui/material";
import React, { KeyboardEvent, useCallback, useEffect, useState } from "react";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import { COLORS } from "@/app/Theme";
import {
  useSendCodeToEmail,
  useVerifyEmail,
  useVerifyPasswordReset,
} from "@/app/api";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/app/hooks/useAppContext";

const OTPLength = 6;
const EmailVerification = ({
  onSuccess,
  isResetFlow,
}: {
  onSuccess?: () => void;
  isResetFlow?: boolean;
}) => {
  const router = useRouter();
  const [
    {
      user: { email },
      activeCompany: { tenant_id },
    },
  ] = useAppContext();
  const [verificationCode, setVerificationCode] = useState(
    Array(OTPLength).fill("")
  );
  const [cooldown, setCooldown] = useState(0);
  const [activeBox, setActiveBox] = useState(0);
  const { mutate: verifyEmail, isPending: verifyingEmail } = useVerifyEmail();
  const { mutate: verifyOTP, isPending: verifyingOTP } =
    useVerifyPasswordReset();
  const {
    mutate: sendCode,
    isPending: sendingCode,
    isSuccess: sentCode,
  } = useSendCodeToEmail();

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
            onSuccess ? onSuccess() : router.push("/");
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
  const handleOTPVerify = () => {
    const code = verificationCode.join("");
    if (code.length === 6) {
      verifyOTP(
        { email, code: parseInt(code) },
        {
          onSuccess: ({ display_message }) => {
            toast.success(display_message);
            onSuccess ? onSuccess() : router.push("/");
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
  const handleOnKeyUp = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && activeBox > 0) {
      setActiveBox(activeBox - 1);
    } else if (
      e.key !== "Backspace" &&
      !isNaN(Number(e.key)) &&
      activeBox < verificationCode.length - 1
    ) {
      setActiveBox(activeBox + 1);
    }
  };
  const handleOnPaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedData = e.clipboardData
        .getData("text/plain")
        .trim()
        .slice(0, OTPLength - activeBox)
        .split("");
      if (pastedData) {
        const updatedOTPValues = [...verificationCode];
        let lastIndex = activeBox;
        updatedOTPValues.forEach((val, index) => {
          if (index >= activeBox) {
            let changedValue = pastedData.shift() || val;
            if (/^[0-9]$/.test(changedValue)) {
              updatedOTPValues[index] = changedValue;
              lastIndex = index;
            }
          }
        });
        setVerificationCode(updatedOTPValues);
        setActiveBox(lastIndex);
      }
    },
    [OTPLength, activeBox, verificationCode]
  );
  const handleResendCode = () => {
    if (cooldown === 0) {
      setCooldown(30); // start cooldown for 30 seconds
      sendCode(email, {
        onSuccess: ({ display_message }) => {
          toast.success(display_message || "Code sent to email successfully");
          setVerificationCode(Array(OTPLength).fill(""));
          setActiveBox(0);
        },
        onError: (error) => {
          console.error(error);
          toast.error(
            (error as any)?.display_message || "Failed to send code."
          );
        },
      });
    }
  };
  useEffect(() => {
    if (activeBox > -1 && activeBox < OTPLength) {
      const nextInput = document.getElementById(`code-input-${activeBox}`);
      if (nextInput) {
        nextInput.focus();
      }
    }
  }, [activeBox]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (sentCode) {
      setCooldown(30); // reset cooldown to 30 seconds
      timer = setInterval(() => {
        setCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0; // reset cooldown
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      clearInterval(timer);
    };
  }, [sentCode]);

  return (
    <Stack gap={2} sx={{ maxWidth: 424, mx: "auto" }}>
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
                onKeyUp: handleOnKeyUp,
              }}
              id={`code-input-${index}`}
              onChange={(e) => handleChange(index, e.target.value)}
              onFocus={(e) => e.target.select()}
              onPaste={handleOnPaste}
              value={verificationCode[index]}
              disabled={verifyingEmail}
            />
          ))}
        </Stack>
        <Typography
          variant="body2"
          className={`${
            cooldown === 0 ? "text-blue-600" : "text-gray-500"
          } cursor-pointer hover:underline`}
          sx={{ my: 2 }}
          onClick={handleResendCode}
        >
          Resend code
          {cooldown > 0 ? ` in ${cooldown}s` : ""}
        </Typography>
        <Button
          className="bg-primary-dark text-white text-md my-4"
          onPress={isResetFlow ? handleOTPVerify : handleVerify}
          isLoading={verifyingEmail || verifyingOTP}
        >
          {verifyingEmail ? "Verifying..." : "Verify email"}
        </Button>
      </Stack>
    </Stack>
  );
};

export default EmailVerification;
