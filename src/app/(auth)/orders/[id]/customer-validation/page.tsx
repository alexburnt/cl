"use client";
import { Loader } from "@/components/Loader";
import { Box, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import { orderDetailsMock } from "@/app/utils/mocks";
import AudioViewer from "@/components/AudioViewer";
import CustomerUnavailable from "@/components/CustomerUnavailable";
import TextViewer from "@/components/TextViewer";
import PDFViewer from "@/components/PDFViewer";

const CustomerValidationPage = () => {
  const [loading, setLoading] = useState(false);
  useEffect(() => {}, []);

  return (
    <Stack flex={1}>
      {loading && <Loader />}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 2,
          mb: 4,
          gap: 4,
          flex: 1,
        }}
      >
        <Stack
          sx={{
            flex: 1.5,
            backgroundColor: (theme) => theme.palette.grey[100],
            borderRadius: 3,
            p: 4,
            height: "100%",
          }}
        >
          {/* <TextViewer text={orderDetailsMock.input_details.text} /> */}
          {/* <AudioViewer text={orderDetailsMock.input_details.text} /> */}
          <PDFViewer url={orderDetailsMock.input_details.file} />
        </Stack>
        <CustomerUnavailable
          handleSubmit={() => {}}
          handleRefresh={() => {}}
          style={{ flex: 2 }}
        />
      </Box>
    </Stack>
  );
};

export default CustomerValidationPage;
