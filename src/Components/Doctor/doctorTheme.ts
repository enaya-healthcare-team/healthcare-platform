// Doctor-only MUI theme overrides.
// Never touches the global theme: it is applied through ThemeProvider inside DoctorLayout.
import { createTheme } from "@mui/material/styles";
import type { Theme, ThemeOptions } from "@mui/material/styles";

const overrides: ThemeOptions = {
  palette: {
    primary: {
      main: "#006C4E",
      dark: "#075540",
      light: "#EAF2EF",
      contrastText: "#FFFFFF",
    },
    info: { main: "#0077B6" },
    success: { main: "#006C4E" },
    warning: { main: "#B45309" },
    error: { main: "#B42318" },
    background: { default: "#F6F8F7", paper: "#FFFFFF" },
    text: { primary: "#0F241E", secondary: "#4A635B" },
    divider: "#E3ECE9",
  },

  shape: { borderRadius: 12 },

  typography: {
    fontFamily: '"Tajawal", sans-serif',
    h5: { fontSize: "24px", fontWeight: 700 },
    h6: { fontSize: "16px", fontWeight: 700 },
    subtitle1: { fontSize: "14px" },
    body1: { fontSize: "14px" },
    body2: { fontSize: "14px" },
    caption: { fontSize: "12px" },
    button: { fontFamily: '"Tajawal", sans-serif', fontWeight: 700, textTransform: "none" },
  },

  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          height: 40,
          minHeight: 40,
          paddingInline: "16px",
          borderRadius: "10px",
          fontWeight: 700,
          textTransform: "none",
          transition: "box-shadow 150ms, background-color 150ms, border-color 150ms",
          "&:focus-visible": { outline: "2px solid #2FD08F", outlineOffset: "2px" },
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        },
        contained: {
          backgroundColor: "#006C4E",
          color: "#FFFFFF",
          boxShadow: "none",
          "&:hover": { backgroundColor: "#075540", boxShadow: "none" },
        },
        outlined: {
          borderColor: "#CFE5DE",
          color: "#075540",
          backgroundColor: "#FFFFFF",
          "&:hover": { borderColor: "#006C4E", backgroundColor: "#EAF2EF" },
        },
        sizeLarge: { height: 44, minHeight: 44 },
      },
    },

    MuiTextField: {
      defaultProps: { variant: "outlined" },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          height: 44,
          borderRadius: "10px",
          backgroundColor: "#FFFFFF",
          transition: "box-shadow 150ms, background-color 150ms, border-color 150ms",
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "#D5E3DE" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#006C4E" },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "#006C4E",
            borderWidth: "1px",
          },
          "&.Mui-focused": { boxShadow: "0 0 0 2px #FFFFFF, 0 0 0 4px #2FD08F" },
          "&.Mui-disabled": { backgroundColor: "#EAF2EF" },
          "&.MuiInputBase-multiline": { height: "auto", padding: "12px 14px" },
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        },
        input: {
          padding: "10px 14px",
          "&.MuiInputBase-inputMultiline": { padding: 0 },
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 40,
          fontSize: 14,
          fontWeight: 700,
          textTransform: "none",
          color: "#4A635B",
          transition: "color 150ms, background-color 150ms",
          "&.Mui-selected": { color: "#006C4E" },
          "&:focus-visible": { outline: "2px solid #2FD08F", outlineOffset: "2px" },
          "@media (prefers-reduced-motion: reduce)": { transition: "none" },
        },
      },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: "#0F241E",
          color: "#FFFFFF",
          fontSize: 12,
          fontWeight: 500,
          borderRadius: "8px",
          padding: "6px 10px",
        },
        arrow: { color: "#0F241E" },
      },
    },

    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: "10px", fontWeight: 700, fontSize: 14, alignItems: "center" },
        standard: {
          "&.MuiAlert-colorSuccess": {
            backgroundColor: "#D2F7E2",
            color: "#006C4E",
            "& .MuiAlert-icon": { color: "#006C4E" },
          },
          "&.MuiAlert-colorWarning": {
            backgroundColor: "#FFEBD2",
            color: "#B45309",
            "& .MuiAlert-icon": { color: "#B45309" },
          },
          "&.MuiAlert-colorError": {
            backgroundColor: "#FDE4E4",
            color: "#B42318",
            "& .MuiAlert-icon": { color: "#B42318" },
          },
          "&.MuiAlert-colorInfo": {
            backgroundColor: "#EAF2EF",
            color: "#3D5A52",
            "& .MuiAlert-icon": { color: "#3D5A52" },
          },
        },
        filled: {
          "&.MuiAlert-colorSuccess": {
            backgroundColor: "#006C4E",
            color: "#FFFFFF",
            "& .MuiAlert-icon": { color: "#FFFFFF" },
          },
        },
      },
    },
  },
};

// Function form: keeps the outer (rtl) theme as the base.
export function doctorTheme(outerTheme: Theme): Theme {
  return createTheme(outerTheme, overrides);
}

export default doctorTheme;
