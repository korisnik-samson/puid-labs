"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    cssVariables: {
        colorSchemeSelector: "class",
    },
    colorSchemes: {
        light: {
            palette: {
                primary: { main: "#1e3a5f" },
                info: { main: "#0277bd" },
            },
        },
        dark: {
            palette: {
                primary: { main: "#90caf9" },
            },
        },
    },
    typography: {
        fontFamily: "var(--font-roboto)",
    },
    components: {
        MuiSnackbar: {
            styleOverrides: {
                root: ({ theme }) => ({
                    [theme.breakpoints.down("sm")]: {
                        bottom: 64,
                    },
                }),
            },
        },
    },
});

export default theme;
