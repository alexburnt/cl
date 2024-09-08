"use client";
import { useState } from "react";
import { Box, Button, MenuItem, Select, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import { Loader } from "@/components/Loader";

const Integration: React.FC = () => {
  const router = useRouter();
  const [selectedOption, setSelectedOption] = useState<string>("xero");
  const [clientId, setClientId] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const postData = async () => {
    setLoading(true);
    try {
      let response;

      response = await fetch(
        `https://c1f2-106-222-198-170.ngrok-free.app/api/v1/auth/xero`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ clientId }),
        }
      );

      if (!response?.ok) {
        throw new Error(`Error: ${response?.statusText}`);
      }
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error posting data:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleSubmit = () => {
    postData().then((data) => {
      if (data) {
        window.open(data as unknown as string, "_self");
      }
    });
  };
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
    >
      {loading && <Loader />}
      <Select
        value={selectedOption}
        size="small"
        onChange={(e) => setSelectedOption(e.target.value)}
        variant="outlined"
        style={{ marginBottom: "20px", width: "500px", borderRadius: "50px" }}
      >
        <MenuItem value="xero">Xero</MenuItem>
        {/* Add other options if needed */}
      </Select>

      <TextField
        label="Client ID"
        variant="outlined"
        size="small"
        value={clientId}
        onChange={(e) => setClientId(e.target.value)}
        style={{ marginBottom: "20px", width: "500px" }}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        disabled={!clientId}
      >
        Submit
      </Button>
    </Box>
  );
};

export default Integration;
