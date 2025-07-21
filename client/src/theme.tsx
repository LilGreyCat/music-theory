import { createTheme } from "@mui/material/styles";

const lightPalette = {
  mode: "light" as const,
  primary: {
    main: "#1E88E5",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#26A69A",
    contrastText: "#FFFFFF",
  },
  background: {
    default: "#FFFFFF",
    paper: "#F5F5F5",
    tertiary: "#E0E0E0",
  },
  text: {
    primary: "#212121",
    secondary: "#495057",
    disabled: "#6C757D",
  },
  divider: "#E0E0E0",
};

const darkPalette = {
  mode: "dark" as const,
  primary: {
    main: "#0bc55f",
    contrastText: "#121212",
  },
  secondary: {
    main: "#80CBC4",
    contrastText: "#121212",
  },
  background: {
    default: "#121212",
    paper: "#1E1E1E",
    tertiary: "#333333",
  },
  text: {
    primary: "#E0E0E0",
    secondary: "#B0B0B0",
    disabled: "#808080",
  },
  divider: "#333333",
};

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

export const theme = createTheme({
  palette: prefersDark ? darkPalette : lightPalette,
});
