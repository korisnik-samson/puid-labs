"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useAuth } from "@/components/AuthProvider";
import CustomerForm from "@/components/CustomerForm";
import Link from "@/components/Link";
import NewsletterSwitch from "@/components/NewsletterSwitch";
import type { Customer } from "@/data/customers";

type ProfileDetailsProps = {
    welcome: boolean;
};

export default function ProfileDetails({ welcome }: ProfileDetailsProps) {
    const { customer, updateProfile } = useAuth();
    const [editing, setEditing] = useState(false);
    const [saved, setSaved] = useState(false);

    async function saveChanges(changes: Customer) {
        await updateProfile(changes);
        setEditing(false);
        setSaved(true);
    }

    if (customer === null) {
        return null;
    }

    if (editing) {
        return (
            <CustomerForm
                initialValues={customer}
                submitLabel="Save changes"
                onSubmit={saveChanges}
                onCancel={() => setEditing(false)}
            />
        );
    }

    const rows = [
        { label: "Name", value: `${customer.firstName} ${customer.lastName}` },
        { label: "Email", value: customer.email },
        { label: "Phone", value: customer.phone },
        { label: "Address", value: `${customer.street}, ${customer.postalCode} ${customer.city}` },
        { label: "When a book arrives", value: customer.contactBy === "sms" ? "Text message (SMS)" : "Email" },
    ];

    return (
        <Stack spacing={3}>
            {welcome && (
                <Alert severity="success">
                    Welcome to Book Nook, {customer.firstName}! Your account is ready.
                </Alert>
            )}

            <Paper variant="outlined" sx={{ p: 3 }}>
                <Stack component="dl" spacing={2} sx={{ m: 0 }}>
                    {rows.map((row) => (
                        <div key={row.label}>
                            <Typography component="dt" variant="body2" color="text.secondary">
                                {row.label}
                            </Typography>
                            <Typography component="dd" sx={{ m: 0 }}>
                                {row.value}
                            </Typography>
                        </div>
                    ))}
                    <div>
                        <Typography component="dt" variant="body2" color="text.secondary">
                            Favourite genres
                        </Typography>
                        <Stack component="dd" direction="row" sx={{ m: 0, mt: 0.5, flexWrap: "wrap", gap: 1 }}>
                            {customer.favouriteGenres.map((genre) => (
                                <Chip key={genre} label={genre} size="small" />
                            ))}
                        </Stack>
                    </div>
                </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3 }}>
                <NewsletterSwitch customer={customer} />
            </Paper>

            <Stack direction="row" spacing={2}>
                <Button variant="contained" onClick={() => setEditing(true)}>
                    Edit profile
                </Button>
                <Button component={Link} href="/basket">
                    My basket
                </Button>
            </Stack>

            <Snackbar
                open={saved}
                autoHideDuration={4000}
                onClose={() => setSaved(false)}
                message="Your profile has been saved."
            />
        </Stack>
    );
}
