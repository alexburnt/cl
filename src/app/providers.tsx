"use client";
import React from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@mui/material/styles";
import { theme } from "./Theme";
import { QueryClient } from "@tanstack/react-query";
import { HeroUIProvider } from "@heroui/system";
import { AppProvider } from "./hooks/useAppContext";
import { IntercomProvider } from "react-use-intercom";

const queryClient = new QueryClient();
const Providers = ({ children }: { children: React.ReactNode }) => {
  let locale = "en-US";
  if (typeof window !== "undefined") {
    locale =
      JSON.parse(
        localStorage.getItem("activeCompany") || "null"
      )?.locale?.replace("_", "-") || "en-US";
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <AppProvider>
          <HeroUIProvider className="h-full" locale={locale}>
            <IntercomProvider
              appId={process.env.NEXT_PUBLIC_INTERCOM_APP_ID || ""}
            >
              <main
                className="light"
                style={{ display: "flex", height: "100%" }}
              >
                {children}
              </main>
            </IntercomProvider>
          </HeroUIProvider>
        </AppProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default Providers;
