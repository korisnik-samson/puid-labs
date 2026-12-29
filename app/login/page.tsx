import type { Metadata } from "next";
import Alert from "@mui/material/Alert";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@/components/Link";
import LoginForm from "@/components/LoginForm";
import { demoCustomer, demoPassword } from "@/data/customers";
import { registerHref, safeNextPage } from "@/lib/links";

export const metadata: Metadata = {
    title: "Log in",
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
    const next = safeNextPage((await searchParams).next);

    return (
        <Container maxWidth="xs" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Log in
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                No account yet? <Link href={next ? registerHref(next) : "/register"}>Create one</Link>
            </Typography>
            <Alert severity="info" sx={{ mb: 3 }}>
                Demo account: {demoCustomer.email} / {demoPassword}
            </Alert>
            <LoginForm next={next} />
        </Container>
    );
}
