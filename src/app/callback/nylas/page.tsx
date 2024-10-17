"use client";
import { useNylasCallback } from "@/app/api";
import { Typography } from "@mui/material";
import { useEffect, useState } from "react";

const Page = () => {
  const [search, setSearch] = useState("");
  const { refetch, isSuccess } = useNylasCallback(search);
  useEffect(() => {
    if (window) {
      const path = new URL(window.location.href);
      setSearch(path.search);
    }
  }, []);
  useEffect(() => {
    if (search) {
      refetch();
    }
  }, [search]);
  useEffect(() => {
    if (isSuccess) window.close();
  }, [isSuccess]);
  return <Typography variant="h4">Connecting to Email...</Typography>;
};

export default Page;
