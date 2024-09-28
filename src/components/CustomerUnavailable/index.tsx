import { useCustomers } from "@/app/api";
import { COLORS } from "@/app/Theme";
import { Refresh } from "@mui/icons-material";
import Autocomplete from "@mui/material/Autocomplete";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Button } from "@nextui-org/button";
import React from "react";

const CustomerUnavailable = ({
  handleSubmit,
  handleRefresh,
  style,
}: {
  handleSubmit: () => void;
  handleRefresh: () => void;
  style: any;
}) => {
  const { data } = useCustomers();
  return (
    <Stack gap={2} sx={style}>
      <Typography variant="h6">
        Ozai was unable to detect the customer.
      </Typography>
      <Typography variant="body1" sx={{ color: COLORS.DARK_GREY }}>
        Please assign a customer to this email from the drop down below.
      </Typography>
      <Typography variant="body1" sx={{ color: COLORS.DARK_GREY }}>
        If the customer you&apos;re searching for is not listed, kindly verify
        their presence in the ERP system, then return and refresh the page.
      </Typography>
      <Stack direction="row" gap={1}>
        <Autocomplete
          sx={{ flex: 1 }}
          size="small"
          options={data?.data}
          renderInput={(params) => <TextField {...params} label="Customer" />}
        />
        <Button
          isIconOnly
          className="rounded-full bg-primary-light"
          onClick={handleRefresh}
          title="Refresh list"
        >
          <Refresh className="hover:rotate-180 !transition-transform ease-linear" />
        </Button>
      </Stack>
      <Stack
        direction={"row"}
        justifyContent={"flex-end"}
        gap={1}
        alignItems={"center"}
        py={2}
      >
        <Button
          variant="solid"
          className="bg-primary-dark text-white"
          onClick={handleSubmit}
        >
          Confirm
        </Button>
      </Stack>
    </Stack>
  );
};

export default CustomerUnavailable;
