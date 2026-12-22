"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: { main: "#1e3a5f" },
    },
    typography: {
        fontFamily: "var(--font-roboto)",
    },
});

export default theme;
