import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { AuthProvider } from "@/components/AuthProvider";
import { BasketProvider } from "@/components/BasketProvider";
import BottomNav from "@/components/BottomNav";
import DateProvider from "@/components/DateProvider";
import NavBar from "@/components/NavBar";
import SkipLink from "@/components/SkipLink";
import theme from "@/theme";

const roboto = Roboto({
    weight: ["300", "400", "500", "700"],
    subsets: ["latin", "latin-ext"],
    display: "swap",
    variable: "--font-roboto",
});

export const metadata: Metadata = {
    title: {
        default: "Book Nook",
        template: "%s · Book Nook",
    },
    description: "PUID lab demo app",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={roboto.variable} suppressHydrationWarning>
            <body>
                <InitColorSchemeScript attribute="class" />
                <AppRouterCacheProvider>
                    <ThemeProvider theme={theme}>
                        <CssBaseline />
                        <DateProvider>
                            <AuthProvider>
                                <BasketProvider>
                                    <SkipLink />
                                    <NavBar />
                                    <Box
                                        component="main"
                                        id="main"
                                        tabIndex={-1}
                                        sx={{ pb: { xs: 7, sm: 0 }, outline: "none" }}
                                    >
                                        {children}
                                    </Box>
                                    <BottomNav />
                                </BasketProvider>
                            </AuthProvider>
                        </DateProvider>
                    </ThemeProvider>
                </AppRouterCacheProvider>
            </body>
        </html>
    );
}
