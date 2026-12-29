"use client";

import React, { useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import SpeedDial from "@mui/material/SpeedDial";
import SpeedDialAction from "@mui/material/SpeedDialAction";
import SpeedDialIcon from "@mui/material/SpeedDialIcon";
import CloseIcon from "@mui/icons-material/Close";
import EmailIcon from "@mui/icons-material/EmailOutlined";
import LinkIcon from "@mui/icons-material/Link";
import PrintIcon from "@mui/icons-material/PrintOutlined";
import ShareIcon from "@mui/icons-material/Share";
import { emailHref } from "@/lib/share";

type ShareDialProps = {
    title: string;
    author: string;
};

export default function ShareDial({ title, author }: ShareDialProps) {
    const [open, setOpen] = useState(false);
    const [message, setMessage] = useState("");

    async function copyLink() {
        setOpen(false);
        try {
            await navigator.clipboard.writeText(window.location.href);
            setMessage("Link copied. Paste it anywhere to share the book.");
        } catch {
            setMessage("The link couldn't be copied. Copy it from the address bar instead.");
        }
    }

    function emailFriend() {
        setOpen(false);
        window.location.href = emailHref(title, author, window.location.href);
    }

    function print() {
        setOpen(false);
        window.print();
    }

    const actions = [
        { name: "Copy link", icon: <LinkIcon />, onClick: copyLink },
        { name: "Email a friend", icon: <EmailIcon />, onClick: emailFriend },
        { name: "Print", icon: <PrintIcon />, onClick: print },
    ];

    return (
        <React.Fragment>
            <SpeedDial
                ariaLabel="Share this book"
                icon={<SpeedDialIcon icon={<ShareIcon />} openIcon={<CloseIcon />} />}
                open={open}
                onOpen={() => setOpen(true)}
                onClose={() => setOpen(false)}
                direction="up"
                FabProps={{ size: "medium" }}
                sx={{ position: "absolute", right: 12, bottom: 12 }}
            >
                {actions.map((action) => (
                    <SpeedDialAction
                        key={action.name}
                        icon={action.icon}
                        onClick={action.onClick}
                        slotProps={{
                            tooltip: { title: action.name, open: true },
                            staticTooltipLabel: { sx: { whiteSpace: "nowrap" } },
                        }}
                    />
                ))}
            </SpeedDial>
            <Snackbar open={message !== ""} autoHideDuration={4000} onClose={() => setMessage("")} message={message} />
        </React.Fragment>
    );
}
