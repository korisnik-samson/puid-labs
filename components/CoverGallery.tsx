import Box from "@mui/material/Box";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import BookCover from "@/components/BookCover";
import Link from "@/components/Link";
import type { Book } from "@/data/books";
import { formatPrice } from "@/lib/format";

type CoverGalleryProps = {
    books: Book[];
    cols: number;
};

export default function CoverGallery({ books, cols }: CoverGalleryProps) {
    return (
        <ImageList cols={cols} gap={12} sx={{ m: 0 }}>
            {books.map((book) => (
                <ImageListItem key={book.id} sx={{ minWidth: 0 }}>
                    <Box
                        component={Link}
                        href={`/books/${book.id}`}
                        sx={{ display: "block", color: "inherit", textDecoration: "none" }}
                    >
                        <BookCover book={book} size="small" />
                        <ImageListItemBar
                            title={book.title}
                            subtitle={`${book.author} · ${formatPrice(book.price)}`}
                            position="below"
                        />
                    </Box>
                </ImageListItem>
            ))}
        </ImageList>
    );
}
