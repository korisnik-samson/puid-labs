import type { Metadata } from "next";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import BasketSkeleton from "@/components/BasketSkeleton";
import BasketView from "@/components/BasketView";
import RequireLogin from "@/components/RequireLogin";

export const metadata: Metadata = {
    title: "My basket",
};

export default function BasketPage() {
    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                My basket
            </Typography>
            <RequireLogin reason="Log in to see your basket." placeholder={<BasketSkeleton />}>
                <BasketView />
            </RequireLogin>
        </Container>
    );
}
