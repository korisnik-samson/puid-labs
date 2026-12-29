import type { Metadata } from "next";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export const metadata: Metadata = {
    title: "About",
};

export default function AboutPage() {
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                About Book Nook
            </Typography>

            <Typography sx={{ mb: 2 }}>
                Book Nook is a small bookshop app. You can browse and search the catalogue, read reviews
                from other readers, and (in later labs) reserve books to pick up in the shop and chat
                with our shop assistant.
            </Typography>

            <Typography sx={{ mb: 2 }}>
                It is the demo app for the labs of Programming &amp; User Interface Design at
                Singidunum University. All data is made up and stored in the browser.
            </Typography>
        </Container>
    );
}
