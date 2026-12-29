"use client";

import React, { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Snackbar from "@mui/material/Snackbar";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import BookmarkAddIcon from "@mui/icons-material/BookmarkAdd";
import { useAuth } from "@/components/AuthProvider";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import { loginHref, registerHref } from "@/lib/links";

const moreCopies = [2, 3, 5];

type ReserveButtonProps = {
    bookId: number;
    title: string;
};

export default function ReserveButton({ bookId, title }: ReserveButtonProps) {
    const { customerId, ready } = useAuth();
    const { reserve } = useBasket();
    const pathname = usePathname();
    const [askToLogIn, setAskToLogIn] = useState(false);
    const [message, setMessage] = useState("");
    const groupRef = useRef<HTMLDivElement>(null);
    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
    const menuOpen = menuAnchor !== null;

    function handleReserve(copies: number) {
        setMenuAnchor(null);
        if (customerId === null) {
            setAskToLogIn(true);
            return;
        }
        const item = reserve(bookId, copies);
        setMessage(
            item.quantity === 1
                ? `"${title}" is reserved. We will let you know when it arrives.`
                : `You now have ${item.quantity} copies of "${title}" reserved.`,
        );
    }

    return (
        <React.Fragment>
            <ButtonGroup variant="contained" size="large" ref={groupRef} disabled={!ready} aria-label="Reserve options">
                <Button startIcon={<BookmarkAddIcon />} onClick={() => handleReserve(1)}>
                    Reserve
                </Button>
                <Button
                    size="small"
                    aria-label="Reserve more copies"
                    aria-haspopup="menu"
                    aria-controls={menuOpen ? "reserve-menu" : undefined}
                    aria-expanded={menuOpen ? "true" : undefined}
                    onClick={() => setMenuAnchor(groupRef.current)}
                >
                    <ArrowDropDownIcon />
                </Button>
            </ButtonGroup>
            <Menu
                id="reserve-menu"
                anchorEl={menuAnchor}
                open={menuOpen}
                onClose={() => setMenuAnchor(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            >
                {moreCopies.map((copies) => (
                    <MenuItem key={copies} onClick={() => handleReserve(copies)}>
                        Reserve {copies} copies
                    </MenuItem>
                ))}
            </Menu>

            <Dialog open={askToLogIn} onClose={() => setAskToLogIn(false)} aria-labelledby="reserve-dialog-title">
                <DialogTitle id="reserve-dialog-title">Log in to reserve</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        To reserve &quot;{title}&quot;, log in to your account. No account yet? Creating one takes
                        a minute. Either way, we will bring you back to this book.
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setAskToLogIn(false)}>Not now</Button>
                    <Button component={Link} href={registerHref(pathname)}>
                        Create an account
                    </Button>
                    <Button variant="contained" component={Link} href={loginHref(pathname)}>
                        Log in
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={message !== ""}
                autoHideDuration={6000}
                onClose={(_event, reason) => {
                    if (reason !== "clickaway") {
                        setMessage("");
                    }
                }}
                message={message}
                action={
                    <Button color="inherit" size="small" component={Link} href="/basket">
                        View basket
                    </Button>
                }
            />
        </React.Fragment>
    );
}
