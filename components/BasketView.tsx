"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import HistoryIcon from "@mui/icons-material/History";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import BasketItemCard from "@/components/BasketItemCard";
import BasketSkeleton from "@/components/BasketSkeleton";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import { getBookById } from "@/data/books";
import { basketTotal, countCopies, type BasketItem, type BasketStatus } from "@/lib/basket";
import { formatPrice } from "@/lib/format";

const groups: { status: BasketStatus; title: string }[] = [
    { status: "arrived", title: "Ready for pickup" },
    { status: "reserved", title: "Waiting for delivery" },
    { status: "cancelled", title: "Cancelled" },
];

type Notice = {
    message: string;
    removed?: { item: BasketItem; index: number };
};

function titleOf(item: BasketItem) {
    return getBookById(item.bookId)?.title ?? "The book";
}

export default function BasketView() {
    const { items, ready, cancel, remove, putBack, simulateDelivery } = useBasket();
    const [toCancel, setToCancel] = useState<BasketItem | null>(null);
    const [notice, setNotice] = useState<Notice | null>(null);

    function confirmCancel() {
        if (toCancel) {
            cancel(toCancel.id);
            setNotice({ message: `Your reservation of "${titleOf(toCancel)}" is cancelled.` });
        }
        setToCancel(null);
    }

    function handleRemove(item: BasketItem) {
        const index = items.indexOf(item);
        remove(item.id);
        setNotice({ message: `"${titleOf(item)}" was removed from your basket.`, removed: { item, index } });
    }

    function handleUndo() {
        if (notice?.removed) {
            putBack(notice.removed.item, notice.removed.index);
        }
        setNotice(null);
    }

    function handleDelivery() {
        const delivered = simulateDelivery();
        if (delivered) {
            setNotice({ message: `"${titleOf(delivered)}" has arrived and is ready for pickup.` });
        }
    }

    if (!ready) {
        return <BasketSkeleton />;
    }

    const copies = countCopies(items);
    const anythingReserved = items.some((item) => item.status === "reserved");

    return (
        <Stack spacing={4}>
            {items.length === 0 ? (
                <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
                    <Typography variant="h6" component="p" gutterBottom>
                        Your basket is empty
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                        Open a book in the catalogue and press Reserve. It will appear here.
                    </Typography>
                    <Button variant="contained" component={Link} href="/">
                        Browse the catalogue
                    </Button>
                </Paper>
            ) : (
                <Paper variant="outlined" sx={{ p: 2, bgcolor: "action.hover" }}>
                    <Typography variant="h6" component="p">
                        Total: {formatPrice(basketTotal(items))}
                    </Typography>
                    <Typography color="text.secondary">
                        {copies === 1 ? "1 book" : `${copies} books`}. Cancelled items are not counted. You pay
                        when you pick up your books in the shop.
                    </Typography>
                </Paper>
            )}

            {groups.map((group) => {
                const inGroup = items.filter((item) => item.status === group.status);
                if (inGroup.length === 0) {
                    return null;
                }
                return (
                    <Box component="section" key={group.status} aria-labelledby={`group-${group.status}`}>
                        <Typography variant="h6" component="h2" id={`group-${group.status}`} gutterBottom>
                            {group.title} ({inGroup.length})
                        </Typography>
                        <Stack spacing={2}>
                            {inGroup.map((item) => (
                                <BasketItemCard
                                    key={item.id}
                                    item={item}
                                    onAskToCancel={setToCancel}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </Stack>
                    </Box>
                );
            })}

            {items.length > 0 && (
                <Button component={Link} href="/history" startIcon={<HistoryIcon />} sx={{ alignSelf: "flex-start" }}>
                    See all your reservations in a table
                </Button>
            )}

            {anythingReserved && (
                <Paper variant="outlined" sx={{ p: 2, borderStyle: "dashed" }}>
                    <Typography variant="subtitle2" component="p">
                        Prototype only
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        There is no real supplier, so this button plays its part: your oldest reservation arrives.
                    </Typography>
                    <Button variant="outlined" startIcon={<LocalShippingIcon />} onClick={handleDelivery}>
                        Simulate a delivery
                    </Button>
                </Paper>
            )}

            <Dialog open={toCancel !== null} onClose={() => setToCancel(null)} aria-labelledby="cancel-dialog-title">
                <DialogTitle id="cancel-dialog-title">Cancel this reservation?</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        {toCancel &&
                            `"${titleOf(toCancel)}" goes back on the shelf for other customers. You can reserve it again later.`}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setToCancel(null)}>Keep reservation</Button>
                    <Button color="error" variant="contained" onClick={confirmCancel}>
                        Cancel reservation
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={notice !== null}
                autoHideDuration={6000}
                onClose={(_event, reason) => {
                    if (reason !== "clickaway") {
                        setNotice(null);
                    }
                }}
                message={notice?.message}
                action={
                    notice?.removed && (
                        <Button color="inherit" size="small" onClick={handleUndo}>
                            Undo
                        </Button>
                    )
                }
            />
        </Stack>
    );
}
