import { useState } from "react";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Link from "@/components/Link";
import type { Book } from "@/data/books";
import { formatPrice } from "@/lib/format";

type BookCardProps = {
    book: Book;
};

export default function BookCard({ book }: BookCardProps) {
    const [isFavourite, setIsFavourite] = useState(false);

    return (
        <Card variant="outlined" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <CardActionArea component={Link} href={`/books/${book.id}`} sx={{ flexGrow: 1 }}>
                <CardContent>
                    <Typography variant="h6" component="h2">
                        {book.title}
                    </Typography>
                    <Typography color="text.secondary" gutterBottom>
                        {book.author} · {book.year}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                        <Chip label={book.genre} size="small" />
                        <Chip label={book.audience} size="small" variant="outlined" />
                    </Stack>
                    <Typography variant="subtitle1" component="p" sx={{ fontWeight: 500 }}>
                        {formatPrice(book.price)}
                    </Typography>
                </CardContent>
            </CardActionArea>
            <CardActions>
                <Rating value={book.rating} precision={0.1} size="small" readOnly />
                <Typography variant="body2">{book.rating.toFixed(1)}</Typography>
                <IconButton
                    aria-label={`Mark ${book.title} as favourite`}
                    aria-pressed={isFavourite}
                    color={isFavourite ? "error" : "default"}
                    onClick={() => setIsFavourite(!isFavourite)}
                    sx={{ ml: "auto" }}
                >
                    {isFavourite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                </IconButton>
            </CardActions>
        </Card>
    );
}
