"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useAuth } from "@/components/AuthProvider";
import PasswordField from "@/components/PasswordField";
import { validateLogin, type LoginValues } from "@/lib/validation";

type LoginFormProps = {
    next?: string;
};

export default function LoginForm({ next }: LoginFormProps) {
    const router = useRouter();
    const { logIn } = useAuth();
    const [values, setValues] = useState<LoginValues>({ email: "", password: "" });
    const [triedToSubmit, setTriedToSubmit] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");

    const errors = triedToSubmit ? validateLogin(values) : {};

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setTriedToSubmit(true);
        setSubmitError("");

        const problems = validateLogin(values);
        if (problems.email || problems.password) {
            document.getElementById(problems.email ? "email" : "password")?.focus();
            return;
        }

        setSubmitting(true);
        try {
            await logIn(values.email, values.password);
            router.replace(next ?? "/profile");
        } catch (error) {
            setSubmitError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
            setValues({ ...values, password: "" });
            setTriedToSubmit(false);
            document.getElementById("password")?.focus();
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Stack component="form" noValidate onSubmit={handleSubmit} spacing={3}>
            {submitError && <Alert severity="error">{submitError}</Alert>}

            <TextField
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                required
                fullWidth
                value={values.email}
                onChange={(event) => setValues({ ...values, email: event.target.value })}
                error={Boolean(errors.email)}
                helperText={errors.email}
            />
            <PasswordField
                id="password"
                label="Password"
                autoComplete="current-password"
                required
                fullWidth
                value={values.password}
                onChange={(event) => setValues({ ...values, password: event.target.value })}
                error={Boolean(errors.password)}
                helperText={errors.password}
            />

            <Button type="submit" variant="contained" size="large" loading={submitting}>
                Log in
            </Button>
        </Stack>
    );
}
