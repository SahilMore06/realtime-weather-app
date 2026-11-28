import { createTheme } from "@mui/material/styles";

const ink = "#18181B";
const muted = "#52525B";
const paper = "#FCFBF8";
const rule = "#D8D3C8";
const focus = "#1E375C";
const reducedMotion = "@media (prefers-reduced-motion: reduce)";

const theme = createTheme({
  palette: {
    primary: { main: "#2B4C7E", dark: focus },
    secondary: { main: "#0E6BA8" },
    background: { default: "#F6F3EE", paper },
    text: { primary: ink, secondary: muted },
    divider: rule,
    success: { main: "#166534" },
    warning: { main: "#9A5804" },
    error: { main: "#B91C1C" },
    temp: { hot: "#B91C1C", cold: "#1D4ED8" },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    h1: { fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em" },
    h2: { fontSize: "1.375rem", fontWeight: 600, lineHeight: 1.25, letterSpacing: "-0.01em" },
    body1: { fontSize: "1rem", lineHeight: 1.5 },
    body2: { fontSize: "0.875rem", lineHeight: 1.45 },
    overline: { fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.09em", lineHeight: 1.4 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { color: ink, backgroundColor: "#F6F3EE" },
        "@keyframes cardEnter": {
          from: { opacity: 0, transform: "translateY(8px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 8,
          border: `1px solid ${rule}`,
          backgroundColor: paper,
          boxShadow: "0 1px 2px rgba(24, 24, 27, 0.04)",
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
          transition: "background-color 180ms ease",
          "&:focus-visible": {
            outline: `3px solid ${focus}`,
            outlineOffset: "2px",
          },
          "&.Mui-disabled": {
            pointerEvents: "auto",
            cursor: "not-allowed",
          },
          [reducedMotion]: { transition: "none" },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 44,
          backgroundColor: paper,
          transition: "box-shadow 180ms ease, border-color 180ms ease",
          "& .MuiOutlinedInput-notchedOutline": { borderColor: rule },
          "&:hover:not(.Mui-error):not(.Mui-focused) .MuiOutlinedInput-notchedOutline": {
            borderColor: ink,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderWidth: "2px" },
          "&.Mui-focused:not(.Mui-error)": {
            boxShadow: "0 0 0 3px rgba(30, 55, 92, 0.18)",
          },
          [reducedMotion]: { transition: "none" },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        switchBase: {
          "&.Mui-focusVisible": {
            outline: `3px solid ${focus}`,
            outlineOffset: "2px",
          },
          [reducedMotion]: { transition: "none" },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          backgroundColor: paper,
          borderRadius: 4,
        },
      },
    },
  },
});

export default theme;
