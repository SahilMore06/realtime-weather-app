import { createTheme } from "@mui/material/styles";

// Shared MUI theme: error.main highlights hot temps (>30°C) and info.main highlights cold temps (<10°C).
const theme = createTheme({
  palette: {
    primary: {
      main: "#2B4C7E",
      dark: "#1E375C",
    },
    background: {
      default: "#F6F3EE",
      paper: "#FCFBF8",
    },
    text: {
      primary: "#18181B",
      secondary: "#52525B",
    },
    divider: "#D8D3C8",
    success: { main: "#166534" },
    warning: { main: "#9A5804" },
    error: { main: "#B91C1C" },
    info: { main: "#1D4ED8" },
  },

  shape: {
    borderRadius: 4,
  },

  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    h1: {
      fontSize: "1.5rem",
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "1.375rem",
      fontWeight: 600,
      lineHeight: 1.25,
    },
    overline: {
      fontSize: "0.72rem",
      fontWeight: 600,
      letterSpacing: "0.08em",
    },
  },

  components: {
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 8,
          border: "1px solid #D8D3C8",
          backgroundColor: "#FCFBF8",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          textTransform: "none",
          fontWeight: 500,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: "#FCFBF8" },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { backgroundColor: "#FCFBF8" },
      },
    },
  },
});

export default theme;
