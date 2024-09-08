"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  MenuItem,
  FormControl,
  Select,
  TextField,
  Button,
  Typography,
  SelectChangeEvent,
  Stack,
  InputLabel,
} from "@mui/material";
import { useRouter } from "next/navigation";
import { Loader } from "@/components/Loader";

const OrderEntry: React.FC = () => {
  const router = useRouter();
  const [option, setOption] = useState<string>("");
  const [textValue, setTextValue] = useState<string>("");
  const [fileValue, setFileValue] = useState<File | null>(null);
  const [customers, setCustomers] = useState<any>([]);
  const [customer, setCustomer] = useState<any>("");
  const [loading, setLoading] = useState(true);
  const postData = async (input: string | File) => {
    setLoading(true);
    try {
      let response;

      if (option === "text") {
        // If the input type is text, send it as JSON
        response = await fetch(
          `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/${customer}/create/text`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ input: input }),
          }
        );
      } else if (option === "audio") {
        // If the input type is audio or file, send it as multipart/form-data
        const formData = new FormData();
        formData.append("file", fileValue as File); // Ensure input is treated as File

        response = await fetch(
          `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/${customer}/create/speech`,
          {
            method: "POST",
            body: formData,
          }
        );
      } else if (option === "file") {
        // If the input type is audio or file, send it as multipart/form-data
        const formData = new FormData();
        formData.append("file", fileValue as File); // Ensure input is treated as File

        response = await fetch(
          `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/orders/${customer}/create/invoice-pdf`,
          {
            method: "POST",
            body: formData,
          }
        );
      }

      if (!response?.ok) {
        throw new Error(`Error: ${response?.statusText}`);
      }
      console.log("Successfully posted data:");
    } catch (error) {
      console.error("Error posting data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionChange = (event: SelectChangeEvent) => {
    setOption(event.target.value as string);
    setTextValue("");
    setFileValue(null);
  };

  const handleCustomerChange = (event: SelectChangeEvent) => {
    setCustomer(event.target.value as string);
  };

  const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTextValue(event.target.value);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFileValue(event.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (option === "text") {
      postData(textValue).then(() => router.push("/orders"));
    } else if (option === "audio" || option === "file") {
      postData(fileValue?.name as any).then(() => router.push("/orders"));
    }
  };
  useEffect(() => {
    const fetchCustmomers = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          "https://c1f2-106-222-198-170.ngrok-free.app/api/v1/customers",
          {
            headers: {
              "ngrok-skip-browser-warning": "69420",
              "Access-Control-Allow-Origin": "*",
            },
          }
        );
        const data = await res.json();
        setCustomers(data?.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCustmomers();
  }, []);

  return (
    <>
      {loading && <Loader />}
      <Box sx={{ width: "500px", margin: "auto", mt: 5 }}>
        <Stack direction={"row"} alignItems={"center"} gap={2}>
          <FormControl fullWidth>
            <InputLabel>Select Type</InputLabel>
            <Select
              value={option}
              onChange={handleOptionChange}
              label="Select Type"
              sx={{ borderRadius: "50px" }}
            >
              <MenuItem value="text">Text</MenuItem>
              <MenuItem value="audio">Audio</MenuItem>
              <MenuItem value="file">File</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth>
            <InputLabel>Select Customer</InputLabel>
            <Select
              value={customer}
              onChange={handleCustomerChange}
              label="Select Customer"
              sx={{ borderRadius: "50px" }}
            >
              {customers?.map(
                (customer: { customerId: string; customerName: string }) => (
                  <MenuItem
                    key={customer.customerId}
                    value={customer.customerId}
                  >
                    {customer.customerName}
                  </MenuItem>
                )
              )}
            </Select>
          </FormControl>
        </Stack>

        {option === "text" && (
          <TextField
            label="Enter Text"
            value={textValue}
            onChange={handleTextChange}
            fullWidth
            margin="normal"
          />
        )}

        {(option === "audio" || option === "file") && (
          <Box mt={2}>
            <Button variant="outlined" component="label">
              Upload {option}
              <input
                type="file"
                accept={option === "audio" ? "audio/*" : "*"}
                hidden
                onChange={handleFileChange}
              />
            </Button>
            {fileValue && (
              <Typography mt={1}>Selected: {fileValue.name}</Typography>
            )}
          </Box>
        )}

        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          disabled={!textValue && !fileValue}
          sx={{ mt: 3 }}
        >
          Submit
        </Button>
      </Box>
    </>
  );
};

export default OrderEntry;
