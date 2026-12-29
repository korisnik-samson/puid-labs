"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Button from "@mui/material/Button";
import FormHelperText from "@mui/material/FormHelperText";
import Paper from "@mui/material/Paper";
import Rating from "@mui/material/Rating";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useAuth } from "@/components/AuthProvider";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import type { Book } from "@/data/books";
import { findArrived } from "@/lib/basket";
import { loginHref } from "@/lib/links";

const maxLength = 500;

type Draft = { rating: number | null; text: string };

export default function YourReview({ book }: { book: Book }) {
    const { customer, ready } = useAuth();
    const { items, review } = useBasket();
    const pathname = usePathname();
    const [draft, setDraft] = useState<Draft | null>(null);
    const [triedToSave, setTriedToSave] = useState(false);
    const [saved, setSaved] = useState(false);

    if (!ready) {
        return null;
    }

    if (customer === null) {
        return (
            <Typography color="text.secondary">
                Have you read it? <Link href={loginHref(pathname)}>Log in</Link> to review a book you have picked up.
            </Typography>
        );
    }

    const mine = findArrived(items, book.id);
    if (!mine) {
        return (
            <Typography color="text.secondary">
                You can review this book once you have picked it up from the shop.
            </Typography>
        );
    }

    const hasReview = mine.review !== undefined;
    const current: Draft = draft ?? { rating: mine.rating ?? null, text: mine.review ?? "" };
    const showForm = !hasReview || draft !== null;
    const ratingError = triedToSave && current.rating === null ? "Choose 1 to 5 stars." : undefined;

    function save() {
        if (mine === undefined || current.rating === null) {
            setTriedToSave(true);
            return;
        }
        review(mine.id, current.rating, current.text.trim());
        setDraft(null);
        setTriedToSave(false);
        setSaved(true);
    }

    const thanks = (
        <Snackbar
            open={saved}
            autoHideDuration={4000}
            onClose={() => setSaved(false)}
            message="Thank you! Your review is saved."
        />
    );

    if (!showForm) {
        return (
            <Paper variant="outlined" sx={{ p: 2, borderColor: "primary.main" }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Typography variant="subtitle1" component="h3">
                        Your review
                    </Typography>
                    <Rating value={mine.rating ?? null} size="small" readOnly />
                </Stack>
                <Typography color="text.secondary" sx={{ whiteSpace: "pre-line" }}>
                    {mine.review || "(stars only, no words)"}
                </Typography>
                <Button size="small" sx={{ mt: 1 }} onClick={() => setDraft(current)}>
                    Edit your review
                </Button>
                {thanks}
            </Paper>
        );
    }

    return (
        <Paper variant="outlined" sx={{ p: 2 }}>
            <Typography variant="subtitle1" component="h3" id="your-review-heading" gutterBottom>
                {hasReview ? "Edit your review" : "You picked this book up. What did you think?"}
            </Typography>
            <Stack spacing={2}>
                <div>
                    <Rating
                        name="your-rating"
                        value={current.rating}
                        onChange={(_event, value) => setDraft({ ...current, rating: value })}
                        getLabelText={(value) => `${value} star${value === 1 ? "" : "s"}`}
                    />
                    {ratingError && <FormHelperText error>{ratingError}</FormHelperText>}
                </div>
                <TextField
                    label="Your review (optional)"
                    multiline
                    minRows={3}
                    maxRows={8}
                    value={current.text}
                    onChange={(event) => setDraft({ ...current, text: event.target.value })}
                    helperText={`${current.text.length}/${maxLength} characters`}
                    slotProps={{ htmlInput: { maxLength } }}
                    fullWidth
                />
                <Stack direction="row" spacing={2}>
                    <Button variant="contained" onClick={save}>
                        Save review
                    </Button>
                    {hasReview && <Button onClick={() => setDraft(null)}>Cancel</Button>}
                </Stack>
            </Stack>
            {thanks}
        </Paper>
    );
}
