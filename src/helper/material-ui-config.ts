import { createTheme } from "@mui/material";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#F7F2CF",
      contrastText: "black",
    },
    secondary: {
      main: "#7783dd",
      contrastText: "rgba(245,243,243,0.87)",
    },
    contrastThreshold: 4.5,
  },
});
