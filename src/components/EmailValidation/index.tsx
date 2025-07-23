import { COLORS } from "@/app/Theme";
import { Button } from "@heroui/button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import React from "react";
import { useRouter } from "next/navigation";
import { useSendCodeToEmail } from "@/app/api";
import { toast } from "sonner";
import { useAppContext } from "@/app/hooks/useAppContext";

const EmailValidation = ({ onSuccess }: { onSuccess: () => void }) => {
  const router = useRouter();
  const [, dispatch] = useAppContext();
  const [email, setEmail] = React.useState("");
  const {
    mutate: sendCode,
    isPending: sendingCode,
    isSuccess: sentCode,
  } = useSendCodeToEmail();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }
    sendCode(email, {
      onSuccess: ({ display_message, data }) => {
        toast.success(display_message || "Code sent to email successfully");
        dispatch({
          type: "METADATA",
          payload: {
            access_token: "",
            user: {
              email,
              id: "",
              first_name: "",
              last_name: "",
              full_name: data?.user?.full_name,
              verified: false,
              temp_password: false,
              tenants: [],
            },
          },
        });
        setEmail("");
        onSuccess();
      },
      onError: (error) => {
        toast.error(
          (error as any).display_message ||
            (error as any).internal_message ||
            "Failed to send code"
        );
        console.error("Failed to send code to email", error);
      },
    });
  };
  return (
    <Stack gap={1} maxWidth={"60%"} mx={"auto"}>
      <Stack mb={1}>
        <Typography variant="h5" fontWeight={500}>
          Reset Password
        </Typography>
        <Typography variant="body1" sx={{ color: COLORS.DARK_GREY }}>
          Let’s get you back in!
        </Typography>
      </Stack>
      <Typography variant="body2" maxWidth={"60%"}>
        Enter the email associated with your account and check your inbox for a
        reset code.
      </Typography>
      <Stack
        direction="row"
        alignItems="center"
        gap={2}
        sx={{ mt: 2 }}
        component={"form"}
        onSubmit={handleSubmit}
      >
        <TextField
          type="email"
          size="small"
          placeholder="Enter your email"
          sx={{
            flex: 1,
          }}
          InputProps={{
            style: {
              borderRadius: "50px",
              border: `1px solid ${COLORS.GREEN_COLOR}`,
            },
          }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          type="submit"
          size="md"
          radius="full"
          className="bg-primary-dark text-white disabled:opacity-20 disabled:hover:opacity-20"
          variant="solid"
          disabled={!email}
          isLoading={sendingCode}
        >
          Send Code
        </Button>
      </Stack>
      <Typography
        variant="body2"
        className="cursor-pointer hover:underline"
        sx={{ mt: 2, color: COLORS.DARK_GREY }}
        onClick={() => {
          router.push("/login");
        }}
      >
        Back to sign in
      </Typography>
    </Stack>
  );
};

export default EmailValidation;
