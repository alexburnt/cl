"use client";
import { createTheme, ThemeOptions } from "@mui/material";

export const theme: ThemeOptions = createTheme({
  palette: {
    primary: {
      light: "#EEF0EB",
      dark: "#142F08",
      main: "#819876",
    },
    secondary: {
      light: "#d6dace",
      main: "#4F6346",
    },
  },
  typography: {
    fontFamily: "Clash Display, sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          backgroundColor: "#142F08",
          borderRadius: "50px",
          "&:active": {
            backgroundColor: "#142F08",
            opacity: 0.6,
          },
          "&:hover": {
            backgroundColor: "#142F08",
            opacity: 0.9,
          },
        },
        outlinedPrimary: {
          borderColor: "#142F08",
          color: "#142F08",
          borderRadius: "50px",
          "&:active": {
            borderColor: "#142F08",
            opacity: 0.6,
          },
          "&:hover": {
            borderColor: "#142F08",
            opacity: 0.9,
          },
        },
        textPrimary: {
          color: "#142F08",
          borderRadius: "50px",
          "&:active": {
            color: "#142F08",
            opacity: 0.6,
          },
          "&:hover": {
            color: "#142F08",
            opacity: 0.9,
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 50,
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#efefef",
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          color: "black",
          "&:hover": {
            color: "black",
          },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "#142F0810",
          },
          "&:active": {
            backgroundColor: "#142F0810",
          },
          "&.Mui-selected": {
            backgroundColor: "#142F08",
            "&:hover": {
              backgroundColor: "#142F0810",
            },
          },
        },
      },
    },
    MuiCssBaseline: {},
  },
});
export const COLORS = {
  SELECTED_LISTITEM_BACKGROUND: "#D9D9D9",
  SELECTED_CARD: "#d5dacd",
  TABLE_PILL_BACKGROUND: "#f7f7f7",
  GREY_TEXT: "#6A6A6A",
  INVENTORY_CARDS: "#D1D6C85E",
  ORANGE_COLOR: "#F15723",
  GREEN_COLOR: "#559F32",
};
