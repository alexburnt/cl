const { nextui } = require("@nextui-org/theme");
/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: "#EEF0EB",
          dark: "#142F08",
          main: "#819876",
        },
        secondary: {
          light: "#d6dace",
          main: "#4F6346",
        },
        "green-bg": "#EAEDE35E",
        "green-active": "#E9F0DB",
      },
    },
  },
  darkMode: "false",
  plugins: [nextui()],
};
