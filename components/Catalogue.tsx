"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Pagination from "@mui/material/Pagination";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import BookCard from "@/components/BookCard";
import SearchFilters from "@/components/SearchFilters";
import { books } from "@/data/books";
import { applyFilters, countActiveFilters, emptyFilters, filtersFromParams, filtersToParams, type Filters, type SortOption, } from "@/lib/filters";
import { pageCount, pageOf } from "@/lib/paging";

const prices = books.map((book) => book.price);
const priceRange: [number, number] = [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];

const perPage = 6;

export default function Catalogue() {
    const searchParams = useSearchParams();

    const [filters, setFilters] = useState<Filters>(() => filtersFromParams(searchParams));

    const query = searchParams.toString();
    const [shownQuery, setShownQuery] = useState(query);
    if (query !== shownQuery) {
        setShownQuery(query);
        setFilters(filtersFromParams(searchParams));
    }

    function updateFilters(next: Filters) {
        const nextQuery = filtersToParams(next).toString();
        setShownQuery(nextQuery);
        setFilters(next);
        window.history.replaceState(null, "", nextQuery ? `?${nextQuery}` : "/");
    }

    const matches = applyFilters(books, filters);
    const activeCount = countActiveFilters(filters);

    const pages = pageCount(matches.length, perPage);
    const page = Math.min(filters.page, pages);
    const shown = pageOf(matches, page, perPage);
    const first = (page - 1) * perPage + 1;
    const last = first + shown.length - 1;

    function changeFilters(changes: Partial<Filters>) {
        updateFilters({ ...filters, ...changes, page: 1 });
    }

    function goToPage(newPage: number) {
        updateFilters({ ...filters, page: newPage });
        document.getElementById("results")?.scrollIntoView({ block: "start" });
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Catalogue
            </Typography>

            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 4, lg: 3 }}>
                    <SearchFilters
                        filters={filters}
                        onChange={changeFilters}
                        onClear={() => updateFilters(emptyFilters)}
                        activeCount={activeCount}
                        priceRange={priceRange}
                    />
                </Grid>

                <Grid id="results" size={{ xs: 12, md: 8, lg: 9 }} sx={{ scrollMarginTop: 16 }}>
                    <Stack
                        direction="row"
                        sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2, mb: 2 }}
                    >
                        <Typography role="status" aria-live="polite" color="text.secondary">
                            {matches.length === 0
                                ? "No books match your search."
                                : pages === 1
                                  ? `Showing ${matches.length} of ${books.length} books`
                                  : `Showing ${first}–${last} of ${matches.length} books`}
                        </Typography>
                        <TextField
                            select
                            size="small"
                            label="Sort by"
                            value={filters.sort}
                            onChange={(event) => changeFilters({ sort: event.target.value as SortOption })}
                            sx={{ minWidth: 200 }}
                        >
                            <MenuItem value="title">Title (A–Z)</MenuItem>
                            <MenuItem value="price-asc">Price: low to high</MenuItem>
                            <MenuItem value="price-desc">Price: high to low</MenuItem>
                            <MenuItem value="rating">Best rated</MenuItem>
                            <MenuItem value="newest">Newest edition</MenuItem>
                        </TextField>
                    </Stack>

                    {matches.length === 0 ? (
                        <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
                            <Typography gutterBottom>No book matches all of your filters.</Typography>
                            <Typography color="text.secondary" sx={{ mb: 2 }}>
                                Try removing a filter, or start again.
                            </Typography>
                            <Button variant="contained" onClick={() => updateFilters(emptyFilters)}>
                                Clear all filters
                            </Button>
                        </Paper>
                    ) : (
                        <>
                            <Grid container spacing={2}>
                                {shown.map((book) => (
                                    <Grid key={book.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                                        <BookCard book={book} />
                                    </Grid>
                                ))}
                            </Grid>
                            {pages > 1 && (
                                <Pagination
                                    count={pages}
                                    page={page}
                                    onChange={(_event, value) => goToPage(value)}
                                    color="primary"
                                    sx={{ mt: 4, display: "flex", justifyContent: "center" }}
                                />
                            )}
                        </>
                    )}
                </Grid>
            </Grid>
        </Container>
    );
}
