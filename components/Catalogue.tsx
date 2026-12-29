"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Drawer from "@mui/material/Drawer";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Pagination from "@mui/material/Pagination";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import TuneIcon from "@mui/icons-material/Tune";
import AutoStoriesIcon from "@mui/icons-material/AutoStoriesOutlined";
import ViewAgendaIcon from "@mui/icons-material/ViewAgendaOutlined";
import BookCard from "@/components/BookCard";
import CoverGallery from "@/components/CoverGallery";
import SearchFilters from "@/components/SearchFilters";
import { books } from "@/data/books";
import { applyFilters, countActiveFilters, emptyFilters, filtersFromParams, filtersToParams, type Filters, type SortOption, } from "@/lib/filters";
import { pageCount, pageOf } from "@/lib/paging";
import { readJson, writeJson } from "@/lib/storage";

const prices = books.map((book) => book.price);
const priceRange: [number, number] = [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];

const perPage = 6;

type View = "cards" | "covers";

export default function Catalogue() {
    const theme = useTheme();
    const wide = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });
    const [filtersOpen, setFiltersOpen] = useState(false);

    const [view, setView] = useState<View>(() => readJson<View>("view", "cards"));
    const fromSm = useMediaQuery(theme.breakpoints.up("sm"), { noSsr: true });
    const fromLg = useMediaQuery(theme.breakpoints.up("lg"), { noSsr: true });
    const cols = fromLg ? 4 : fromSm ? 3 : 2;

    function changeView(next: View) {
        setView(next);
        writeJson("view", next);
    }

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

    const searchPanel = (
        <SearchFilters
            filters={filters}
            onChange={changeFilters}
            onClear={() => updateFilters(emptyFilters)}
            activeCount={activeCount}
            priceRange={priceRange}
        />
    );

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                Catalogue
            </Typography>

            <Grid container spacing={4}>
                {wide && <Grid size={{ md: 4, lg: 3 }}>{searchPanel}</Grid>}

                <Grid id="results" size={{ xs: 12, md: 8, lg: 9 }} sx={{ scrollMarginTop: 16 }}>
                    <Stack
                        direction="row"
                        sx={{ alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2, mb: 2 }}
                    >
                        {!wide && (
                            <Button variant="outlined" startIcon={<TuneIcon />} onClick={() => setFiltersOpen(true)}>
                                Filters{activeCount > 0 ? ` (${activeCount})` : ""}
                            </Button>
                        )}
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
                        <ToggleButtonGroup
                            exclusive
                            size="small"
                            value={view}
                            onChange={(_event, next: View | null) => next && changeView(next)}
                            aria-label="View"
                        >
                            <Tooltip title="Cards">
                                <ToggleButton value="cards" aria-label="Cards">
                                    <ViewAgendaIcon />
                                </ToggleButton>
                            </Tooltip>
                            <Tooltip title="Covers">
                                <ToggleButton value="covers" aria-label="Covers">
                                    <AutoStoriesIcon />
                                </ToggleButton>
                            </Tooltip>
                        </ToggleButtonGroup>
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
                        <React.Fragment>
                            {view === "covers" ? (
                                <CoverGallery books={shown} cols={cols} />
                            ) : (
                                <Grid container spacing={2}>
                                    {shown.map((book) => (
                                        <Grid key={book.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                                            <BookCard book={book} />
                                        </Grid>
                                    ))}
                                </Grid>
                            )}
                            {pages > 1 && (
                                <Pagination
                                    count={pages}
                                    page={page}
                                    onChange={(_event, value) => goToPage(value)}
                                    color="primary"
                                    sx={{ mt: 4, display: "flex", justifyContent: "center" }}
                                />
                            )}
                        </React.Fragment>
                    )}
                </Grid>
            </Grid>

            {!wide && (
                <Drawer
                    anchor="bottom"
                    open={filtersOpen}
                    onClose={() => setFiltersOpen(false)}
                    slotProps={{
                        paper: {
                            role: "dialog",
                            "aria-labelledby": "filters-heading",
                            sx: { maxHeight: "85vh", borderTopLeftRadius: 16, borderTopRightRadius: 16 },
                        },
                    }}
                >
                    <Box sx={{ p: 3 }}>{searchPanel}</Box>
                    <Box sx={{ position: "sticky", bottom: 0, p: 2, bgcolor: "background.paper", borderTop: 1, borderColor: "divider" }}>
                        <Button variant="contained" fullWidth onClick={() => setFiltersOpen(false)}>
                            {matches.length === 1 ? "Show 1 book" : `Show ${matches.length} books`}
                        </Button>
                    </Box>
                </Drawer>
            )}
        </Container>
    );
}
