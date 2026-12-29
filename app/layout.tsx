import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AuthProvider } from "@/components/AuthProvider";
import { BasketProvider } from "@/components/BasketProvider";
import ChatWidget from "@/components/ChatWidget";
import DateProvider from "@/components/DateProvider";
import NavBar from "@/components/NavBar";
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
        <html lang="en" className={roboto.variable}>
            <body>
                <AppRouterCacheProvider>
                    <ThemeProvider theme={theme}>
                        <CssBaseline />
                        <DateProvider>
                            <AuthProvider>
                                <BasketProvider>
                                    <NavBar />
                                    <main>{children}</main>
                                    <ChatWidget />
                                </BasketProvider>
                            </AuthProvider>
                        </DateProvider>
                    </ThemeProvider>
                </AppRouterCacheProvider>
            </body>
        </html>
    );
}
