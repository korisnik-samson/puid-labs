"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Tab from "@mui/material/Tab";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import Tabs from "@mui/material/Tabs";
import Typography from "@mui/material/Typography";
import { useBasket } from "@/components/BasketProvider";
import YourReview from "@/components/YourReview";
import type { Book } from "@/data/books";
import { findArrived } from "@/lib/basket";
import { formatDate, formatPrice } from "@/lib/format";

export type BookTab = "description" | "details" | "reviews";

type BookTabsProps = {
    book: Book;
    initialTab: BookTab;
};

export default function BookTabs({ book, initialTab }: BookTabsProps) {
    const [tab, setTab] = useState<BookTab>(initialTab);
    const { items } = useBasket();
    const ownReview = findArrived(items, book.id)?.review !== undefined;
    const reviewCount = book.reviews.length + (ownReview ? 1 : 0);

    const details = [
        { label: "Author", value: book.author },
        { label: "First published", value: String(book.year) },
        { label: "This edition", value: formatDate(book.editionDate) },
        { label: "Pages", value: String(book.pages) },
        { label: "Genre", value: book.genre },
        { label: "Audience", value: book.audience },
        { label: "Price", value: formatPrice(book.price) },
    ];

    function tabProps(value: BookTab) {
        return { value, id: `tab-${value}`, "aria-controls": `panel-${value}` };
    }

    function panelProps(value: BookTab) {
        return { role: "tabpanel", id: `panel-${value}`, "aria-labelledby": `tab-${value}`, hidden: tab !== value };
    }

    return (
        <Box sx={{ mt: 4 }}>
            <Tabs
                value={tab}
                onChange={(_event, value: BookTab) => setTab(value)}
                aria-label="About this book"
                variant="scrollable"
                scrollButtons="auto"
                sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}
            >
                <Tab label="Description" {...tabProps("description")} />
                <Tab label="Details" {...tabProps("details")} />
                <Tab label={`Reviews (${reviewCount})`} {...tabProps("reviews")} />
            </Tabs>

            <Box {...panelProps("description")}>
                <Typography sx={{ maxWidth: "65ch" }}>{book.description}</Typography>
            </Box>

            <Box {...panelProps("details")}>
                <Table size="small" aria-label="Book details" sx={{ maxWidth: 480 }}>
                    <TableBody>
                        {details.map((row) => (
                            <TableRow key={row.label}>
                                <TableCell component="th" scope="row" sx={{ color: "text.secondary", width: "40%" }}>
                                    {row.label}
                                </TableCell>
                                <TableCell>{row.value}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Box>

            <Box {...panelProps("reviews")}>
                <Stack spacing={2}>
                    <YourReview book={book} />
                    {book.reviews.map((review) => (
                        <Paper key={review.reader} variant="outlined" sx={{ p: 2 }}>
                            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                                <Typography variant="subtitle1" component="h3">
                                    {review.reader}
                                </Typography>
                                <Rating value={review.rating} size="small" readOnly />
                            </Stack>
                            <Typography color="text.secondary">{review.comment}</Typography>
                        </Paper>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}
