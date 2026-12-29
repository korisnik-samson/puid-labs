import type { Metadata } from "next";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Container from "@mui/material/Container";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import HistoryTable from "@/components/HistoryTable";
import Link from "@/components/Link";
import RequireLogin from "@/components/RequireLogin";

export const metadata: Metadata = {
    title: "Reservation history",
};

export default function HistoryPage() {
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
                <MuiLink component={Link} href="/basket" underline="hover" color="inherit">
                    My basket
                </MuiLink>
                <Typography color="text.primary" aria-current="page">
                    Reservation history
                </Typography>
            </Breadcrumbs>
            <Typography variant="h4" component="h1" gutterBottom>
                Reservation history
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Everything you have reserved. Click a column heading to sort by it.
            </Typography>
            <RequireLogin reason="Log in to see your reservations.">
                <HistoryTable />
            </RequireLogin>
        </Container>
    );
}
