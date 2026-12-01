"use client";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const sansFont = "var(--font-sans), system-ui, -apple-system, 'Segoe UI', sans-serif";
const displayFont = "var(--font-display), var(--font-sans), system-ui, sans-serif";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#2a1d1b", contrastText: "#ffffff" },
    secondary: { main: "#a35d66", light: "#f3e2e2", contrastText: "#ffffff" },
    text: { primary: "#2a1d1b", secondary: "#635653" },
    divider: "#ece3e0",
    background: { default: "#ffffff", paper: "#ffffff" },
    bloom: { main: "#f8f2f0" },
  },
  shape: { borderRadius: 6 },
  typography: {
    fontFamily: sansFont,
    h1: { fontFamily: displayFont, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 0.9 },
    h2: { fontFamily: displayFont, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 },
    h3: { fontWeight: 650, letterSpacing: "-0.015em" },
    h5: { fontWeight: 650, letterSpacing: "-0.015em" },
    h6: { fontWeight: 650, letterSpacing: "-0.01em" },
    overline: { fontWeight: 600, fontSize: "0.95rem", letterSpacing: 0, lineHeight: 1.6, textTransform: "none" },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 6, paddingInline: 20, transition: "background-color 200ms var(--ease), color 200ms var(--ease), transform 160ms var(--ease)" },
        sizeLarge: { paddingBlock: 10, fontSize: "1rem" },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { transition: "background-color 150ms var(--ease), color 150ms var(--ease), transform 160ms var(--ease)" },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: { transition: "background-color 150ms var(--ease), transform 160ms var(--ease)" },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 4, fontWeight: 500 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: "#ffffff" },
      },
    },
  },
});

export default function Providers({ children }) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
