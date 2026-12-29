import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import BookTabs from "@/components/BookTabs";
import Link from "@/components/Link";
import ReserveButton from "@/components/ReserveButton";
import { getBookById } from "@/data/books";
import { formatDate, formatPrice } from "@/lib/format";

export async function generateMetadata({ params }: PageProps<"/books/[id]">): Promise<Metadata> {
    const { id } = await params;
    const book = getBookById(Number(id));

    return { title: book?.title };
}

export default async function BookPage({ params, searchParams }: PageProps<"/books/[id]">) {
    const { id } = await params;
    const book = getBookById(Number(id));
    const { tab } = await searchParams;

    if (!book) notFound();

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Breadcrumbs aria-label="Breadcrumb" sx={{ mb: 3 }}>
                <MuiLink component={Link} href="/" underline="hover" color="inherit">
                    Catalogue
                </MuiLink>

                <Typography color="text.primary" aria-current="page">
                    {book.title}
                </Typography>
            </Breadcrumbs>

            <Grid container spacing={4}>
                <Grid size={{ xs: 12, sm: 4, md: 3 }}>
                    <Box
                        aria-hidden
                        sx={{
                            aspectRatio: "2 / 3",
                            borderRadius: 2,
                            bgcolor: "primary.main",
                            color: "primary.contrastText",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            p: 2,
                            textAlign: "center",
                        }}
                    >
                        <Typography variant="h5" component="span">
                            {book.title}
                        </Typography>
                    </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 8, md: 9 }}>
                    <Typography variant="h4" component="h1">
                        {book.title}
                    </Typography>

                    <Typography variant="h6" component="p" color="text.secondary" gutterBottom>
                        {book.author} · {book.year}
                    </Typography>

                    <Stack direction="row" spacing={1} sx={{ alignItems: "center", my: 2, flexWrap: "wrap" }}>
                        <Chip label={book.genre} />
                        <Chip label={book.audience} variant="outlined" />
                        <Chip label={`${book.pages} pages`} variant="outlined" />
                    </Stack>

                    <Typography variant="h5" component="p" sx={{ mb: 1 }}>
                        {formatPrice(book.price)}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                        This edition published {formatDate(book.editionDate)}
                    </Typography>

                    <Box sx={{ mb: 3 }}>
                        <ReserveButton bookId={book.id} title={book.title} />
                    </Box>

                    <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
                        <Rating value={book.rating} precision={0.1} readOnly />
                        <Typography>{book.rating.toFixed(1)} average rating</Typography>
                    </Stack>
                </Grid>
            </Grid>

            <BookTabs book={book} initialTab={tab === "reviews" ? "reviews" : "description"} />
        </Container>
    );
}
