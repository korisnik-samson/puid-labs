"use client";

import { useState } from "react";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import { useAuth } from "@/components/AuthProvider";
import type { Customer } from "@/data/customers";

type NewsletterSwitchProps = {
    customer: Customer;
};

export default function NewsletterSwitch({ customer }: NewsletterSwitchProps) {
    const { updateProfile } = useAuth();
    const [on, setOn] = useState(customer.newsletter);
    const [message, setMessage] = useState("");

    async function toggle(checked: boolean) {
        setOn(checked);
        try {
            await updateProfile({ ...customer, newsletter: checked });
            setMessage(checked ? "Newsletter on. The next one comes on the 1st of the month." : "Newsletter off.");
        } catch (error) {
            setOn(!checked);
            setMessage(error instanceof Error ? error.message : "Your choice could not be saved. Try again.");
        }
    }

    return (
        <Stack>
            <FormControlLabel
                control={<Switch checked={on} onChange={(event) => toggle(event.target.checked)} />}
                label="Monthly newsletter"
            />
            <FormHelperText sx={{ mt: 0 }}>New books in your favourite genres, once a month.</FormHelperText>
            <Snackbar
                open={message !== ""}
                autoHideDuration={4000}
                onClose={() => setMessage("")}
                message={message}
            />
        </Stack>
    );
}
