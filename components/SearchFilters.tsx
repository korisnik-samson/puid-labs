import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import Rating from "@mui/material/Rating";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs, { type Dayjs } from "dayjs";
import { audiences, books, genres } from "@/data/books";
import type { Filters } from "@/lib/filters";
import { formatPrice } from "@/lib/format";

const suggestions = [...new Set(books.flatMap((book) => [book.title, book.author]))].sort();

function toDay(text: string): Dayjs | null {
    return text === "" ? null : dayjs(text);
}

function toText(day: Dayjs | null): string | undefined {
    if (day === null) {
        return "";
    }
    return day.isValid() ? day.format("YYYY-MM-DD") : undefined;
}

const newestEdition = dayjs(books.map((book) => book.editionDate).sort().at(-1));

type SearchFiltersProps = {
    filters: Filters;
    onChange: (changes: Partial<Filters>) => void;
    onClear: () => void;
    activeCount: number;
    priceRange: [number, number];
};

export default function SearchFilters({ filters, onChange, onClear, activeCount, priceRange }: SearchFiltersProps) {
    const [lowest, highest] = priceRange;

    return (
        <Stack component="section" aria-labelledby="filters-heading" spacing={3}>
            <Typography id="filters-heading" variant="h6" component="h2">
                Search
            </Typography>

            <Autocomplete
                freeSolo
                options={suggestions}
                inputValue={filters.q}
                onInputChange={(_event, value) => onChange({ q: value })}
                renderInput={(params) => <TextField {...params} label="Title or author" />}
            />
            <TextField
                label="Description contains"
                placeholder="e.g. detective, pirate"
                value={filters.description}
                onChange={(event) => onChange({ description: event.target.value })}
            />

            <TextField
                select
                label="Genre"
                value={filters.genre}
                onChange={(event) => onChange({ genre: event.target.value })}
            >
                <MenuItem value="">Any genre</MenuItem>
                {genres.map((genre) => (
                    <MenuItem key={genre} value={genre}>
                        {genre}
                    </MenuItem>
                ))}
            </TextField>

            <Stack spacing={1}>
                <Typography id="audience-label" variant="body2" color="text.secondary">
                    Audience
                </Typography>
                <ToggleButtonGroup
                    exclusive
                    size="small"
                    aria-labelledby="audience-label"
                    value={filters.audience}
                    onChange={(_, value) => onChange({ audience: value ?? "" })}
                >
                    {audiences.map((audience) => (
                        <ToggleButton key={audience} value={audience}>
                            {audience}
                        </ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Stack>

            <Stack spacing={2}>
                <DatePicker
                    label="Edition from"
                    value={toDay(filters.from)}
                    onChange={(day) => {
                        const from = toText(day);
                        if (from !== undefined) {
                            onChange({ from });
                        }
                    }}
                    maxDate={toDay(filters.to) ?? newestEdition}
                    openTo="year"
                    slotProps={{ field: { clearable: true } }}
                />
                <DatePicker
                    label="Edition to"
                    value={toDay(filters.to)}
                    onChange={(day) => {
                        const to = toText(day);
                        if (to !== undefined) {
                            onChange({ to });
                        }
                    }}
                    minDate={toDay(filters.from) ?? undefined}
                    openTo="year"
                    slotProps={{ field: { clearable: true } }}
                />
            </Stack>

            <Stack spacing={1}>
                <Typography id="price-label" variant="body2" color="text.secondary">
                    Price: {formatPrice(filters.minPrice ?? lowest)} – {formatPrice(filters.maxPrice ?? highest)}
                </Typography>
                <Box sx={{ px: 1.5 }}>
                    <Slider
                        aria-labelledby="price-label"
                        getAriaValueText={formatPrice}
                        valueLabelFormat={formatPrice}
                        valueLabelDisplay="auto"
                        min={lowest}
                        max={highest}
                        step={0.5}
                        value={[filters.minPrice ?? lowest, filters.maxPrice ?? highest]}
                        onChange={(_, value) => {
                            const [min, max] = value as number[];
                            onChange({
                                minPrice: min === lowest ? null : min,
                                maxPrice: max === highest ? null : max,
                            });
                        }}
                    />
                </Box>
            </Stack>

            <Stack spacing={1}>
                <Typography id="rating-label" variant="body2" color="text.secondary">
                    Rated at least
                </Typography>
                <Rating
                    name="min-rating"
                    aria-labelledby="rating-label"
                    value={filters.minRating}
                    onChange={(_, value) => onChange({ minRating: value })}
                />
            </Stack>

            <Button variant="outlined" onClick={onClear} disabled={activeCount === 0}>
                Clear filters{activeCount > 0 ? ` (${activeCount})` : ""}
            </Button>
        </Stack>
    );
}
