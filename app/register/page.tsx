import type { Metadata } from "next";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Link from "@/components/Link";
import RegisterForm from "@/components/RegisterForm";
import { loginHref, safeNextPage } from "@/lib/links";

export const metadata: Metadata = {
    title: "Create an account",
};

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
    const next = safeNextPage((await searchParams).next);

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Create an account
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                With an account you can reserve books and pick them up in the shop. All fields are required.
                Already have an account? <Link href={next ? loginHref(next) : "/login"}>Log in</Link>
            </Typography>
            <RegisterForm next={next} />
        </Container>
    );
}
