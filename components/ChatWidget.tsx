"use client";

import React, { useEffect, useRef, useState } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Drawer from "@mui/material/Drawer";
import Fab from "@mui/material/Fab";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { useBasket } from "@/components/BasketProvider";
import Link from "@/components/Link";
import { getBookById } from "@/data/books";
import { agentName, greeting, reply, startState, type ChatChip, type ChatMessage, type Reservation } from "@/lib/assistant";
import { loginHref } from "@/lib/links";
import { newId } from "@/lib/storage";

const screenReaderOnly = {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    whiteSpace: "nowrap",
} as const;

type RasaReply = { messages: ChatMessage[]; reserve?: Reservation };

async function askRasa(sender: string, text: string): Promise<RasaReply | null> {
    try {
        const response = await fetch("/api/assistant", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ sender, text }),
        });
        if (!response.ok) {
            return null;
        }
        return await response.json();
    } catch {
        return null;
    }
}

function chipParts(chip: ChatChip): { label: string; send: string } {
    return typeof chip === "string" ? { label: chip, send: chip } : chip;
}

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>(() => [greeting()]);
    const [chatState, setChatState] = useState(startState);
    const [draft, setDraft] = useState("");
    const [waiting, setWaiting] = useState(false);
    const [sender] = useState(newId);
    const { customerId } = useAuth();
    const { reserve } = useBasket();
    const pathname = usePathname();
    const listRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const list = listRef.current;
        if (list) {
            list.scrollTop = list.scrollHeight;
        }
    }, [messages, open, waiting]);

    function carryOut(reservation: Reservation): ChatMessage {
        const what = `${reservation.copies} × ${getBookById(reservation.bookId)?.title ?? "this book"}`;
        if (customerId === null) {
            return {
                from: "agent",
                text: `Please log in first, then ask me again to reserve ${what}.`,
                links: [{ label: "Log in", href: loginHref(pathname) }],
            };
        }
        reserve(reservation.bookId, reservation.copies);
        return {
            from: "agent",
            text: `Reserved ${what}. We will let you know when it arrives.`,
            links: [{ label: "Open my basket", href: "/basket" }],
        };
    }

    async function send(text: string, payload = text) {
        const sentence = text.trim();
        if (sentence === "" || waiting) {
            return;
        }
        setMessages((old) => [...old, { from: "user", text: sentence }]);
        setDraft("");
        setWaiting(true);

        const answer = await askRasa(sender, payload.trim());
        if (answer) {
            const agentMessages = answer.reserve ? [...answer.messages, carryOut(answer.reserve)] : answer.messages;
            setMessages((old) => [...old, ...agentMessages]);
        } else {
            const result = reply(chatState, sentence);
            setMessages((old) => [...old, ...result.messages]);
            setChatState(result.state);
        }
        setWaiting(false);
    }

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        send(draft);
    }

    const last = messages[messages.length - 1];
    const chips = last.from === "agent" ? (last.chips ?? []) : [];

    return (
        <React.Fragment>
            <Fab
                color="primary"
                aria-label={`Chat with ${agentName}`}
                onClick={() => setOpen(true)}
                sx={{ position: "fixed", right: 24, bottom: 24, fontSize: 30 }}
            >
                <span aria-hidden="true">🦉</span>
            </Fab>

            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                keepMounted
                slotProps={{
                    paper: { sx: { width: { xs: "100%", sm: 380 } } },
                    transition: { onEntered: () => inputRef.current?.focus() },
                }}
            >
                <Stack sx={{ height: "100%" }}>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", p: 2, bgcolor: "primary.main", color: "primary.contrastText" }}>
                        <Avatar sx={{ bgcolor: "common.white", fontSize: 26 }} aria-hidden="true">🦉</Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="h6" component="h2" sx={{ lineHeight: 1.2 }}>
                                {agentName}
                            </Typography>
                            <Typography variant="body2">Book Nook assistant</Typography>
                        </Box>
                        <IconButton color="inherit" aria-label={`Close the chat with ${agentName}`} onClick={() => setOpen(false)}>
                            <CloseIcon />
                        </IconButton>
                    </Stack>

                    <Stack
                        ref={listRef}
                        role="log"
                        aria-live="polite"
                        aria-label={`Conversation with ${agentName}`}
                        spacing={1.5}
                        sx={{ flexGrow: 1, minHeight: 0, overflowY: "auto", p: 2 }}
                    >
                        {messages.map((message, index) => (
                            <Box
                                key={index}
                                sx={{
                                    position: "relative",
                                    alignSelf: message.from === "user" ? "flex-end" : "flex-start",
                                    maxWidth: "85%",
                                    px: 1.5,
                                    py: 1,
                                    borderRadius: 2,
                                    bgcolor: message.from === "user" ? "primary.main" : "grey.100",
                                    color: message.from === "user" ? "primary.contrastText" : "text.primary",
                                }}
                            >
                                <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                                    <Box component="span" sx={screenReaderOnly}>
                                        {message.from === "user" ? "You: " : `${agentName}: `}
                                    </Box>
                                    {message.text}
                                </Typography>
                                {message.links?.map((link) => (
                                    <Button
                                        key={link.href}
                                        component={Link}
                                        href={link.href}
                                        size="small"
                                        variant="outlined"
                                        onClick={() => setOpen(false)}
                                        sx={{ mt: 1, bgcolor: "background.paper", textTransform: "none" }}
                                    >
                                        {link.label}
                                    </Button>
                                ))}
                            </Box>
                        ))}
                        {waiting && (
                            <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
                                {agentName} is typing…
                            </Typography>
                        )}
                    </Stack>

                    {!waiting && chips.length > 0 && (
                        <Stack direction="row" useFlexGap sx={{ flexWrap: "wrap", gap: 1, px: 2, pb: 1 }}>
                            {chips.map(chipParts).map((chip) => (
                                <Chip key={chip.label} label={chip.label} variant="outlined" color="primary" onClick={() => send(chip.label, chip.send)} />
                            ))}
                        </Stack>
                    )}

                    <Stack component="form" direction="row" spacing={1} onSubmit={handleSubmit} sx={{ p: 2, borderTop: 1, borderColor: "divider" }}>
                        <TextField
                            inputRef={inputRef}
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            placeholder="Type a message…"
                            size="small"
                            fullWidth
                            autoComplete="off"
                            slotProps={{ htmlInput: { "aria-label": `Message to ${agentName}` } }}
                        />
                        <IconButton type="submit" color="primary" aria-label="Send">
                            <SendIcon />
                        </IconButton>
                    </Stack>
                </Stack>
            </Drawer>
        </React.Fragment>
    );
}
