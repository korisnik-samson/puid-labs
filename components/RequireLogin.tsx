"use client";

import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useAuth } from "@/components/AuthProvider";
import Link from "@/components/Link";
import { loginHref, registerHref } from "@/lib/links";

type RequireLoginProps = {
    reason: string;
    children: React.ReactNode;
    placeholder?: React.ReactNode;
};

export default function RequireLogin({ reason, children, placeholder }: RequireLoginProps) {
    const { customer, ready } = useAuth();
    const pathname = usePathname();

    if (!ready) {
        if (placeholder) {
            return placeholder;
        }
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                <CircularProgress aria-label="Checking whether you are logged in" />
            </Box>
        );
    }

    if (customer === null) {
        return (
            <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
                <LockOutlinedIcon color="action" fontSize="large" />
                <Typography variant="h6" component="p" gutterBottom>
                    {reason}
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                    You can browse the catalogue and read reviews without an account.
                </Typography>
                <Stack direction="row" spacing={2} sx={{ justifyContent: "center" }}>
                    <Button variant="contained" component={Link} href={loginHref(pathname)}>
                        Log in
                    </Button>
                    <Button component={Link} href={registerHref(pathname)}>
                        Create an account
                    </Button>
                </Stack>
            </Paper>
        );
    }

    return children;
}
