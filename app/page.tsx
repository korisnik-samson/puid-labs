import { Suspense } from "react";
import Container from "@mui/material/Container";
import LinearProgress from "@mui/material/LinearProgress";
import Catalogue from "@/components/Catalogue";

export default function CataloguePage() {
    return (
        <Suspense
            fallback={
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    <LinearProgress aria-label="Loading the catalogue" />
                </Container>
            }
        >
            <Catalogue />
        </Suspense>
    );
}
