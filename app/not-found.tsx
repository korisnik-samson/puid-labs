import type { Metadata } from "next";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@/components/Link";

export const metadata: Metadata = {
    title: "Page not found",
};

export default function NotFound() {
    return (
        <Container maxWidth="md" sx={{ py: 8, textAlign: "center" }}>
            <Typography variant="h4" component="h1" gutterBottom>
                We couldn&apos;t find that page
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                The book or page you are looking for doesn&apos;t exist. It may have been moved, or the
                link may be wrong.
            </Typography>
            <Button component={Link} href="/" variant="contained">
                Back to the catalogue
            </Button>
        </Container>
    );
}
