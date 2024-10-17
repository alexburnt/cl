"use client";
import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./Theme";
import { QueryClient } from "@tanstack/react-query";
import { NextUIProvider } from "@nextui-org/system";
import { AppProvider } from "./hooks/useAppContext";

const queryClient = new QueryClient();

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <AppProvider>
          <NextUIProvider className="h-full">
            <main className="light" style={{ display: "flex", height: "100%" }}>
              {children}
            </main>
          </NextUIProvider>
        </AppProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default Providers;
