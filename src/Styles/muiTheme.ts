
import { createTheme } from "@mui/material/styles";

const muiTheme = createTheme({
  direction: "rtl",

  palette: {
    mode: "light",

    primary: {
      main: "#006C4E",
      dark: "#075540",
      light: "#EBF3F1",
      contrastText: "#FFFFFF",
    },

    background: {
      default: "#F4F8F7",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#0F241E",
      secondary: "#3D5A52",
    },

    divider: "#D5E2DE",
  },

  typography: {
    fontFamily: '"Tajawal", sans-serif',

    button: {
      fontFamily: '"Tajawal", sans-serif',
      fontWeight: 500,
      textTransform: "none",
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiInputBase: {
      styleOverrides: {
        // 16px on mobile stops iOS Safari from zooming in on focus.
        // Desktop (md and up) keeps the default sizing.
        root: {
          "@media (max-width: 899.95px)": {
            fontSize: "16px",
          },
        },
        sizeSmall: {
          "@media (max-width: 899.95px)": {
            fontSize: "16px",
          },
        },
      },
    },
  },
});

export default muiTheme;
