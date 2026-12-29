import type { Metadata } from "next";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import ProfileDetails from "@/components/ProfileDetails";
import RequireLogin from "@/components/RequireLogin";

export const metadata: Metadata = {
    title: "My account",
};

export default async function ProfilePage({ searchParams }: PageProps<"/profile">) {
    const { welcome } = await searchParams;

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                My account
            </Typography>
            <RequireLogin reason="Log in to see your profile.">
                <ProfileDetails welcome={welcome === "1"} />
            </RequireLogin>
        </Container>
    );
}
