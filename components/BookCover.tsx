import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { genres, type Book } from "@/data/books";

const coverColours = ["#1e3a5f", "#5d2e46", "#2e5d4b", "#6b4423", "#3f3d6b", "#7a2e2e", "#2f4f4f"];

export function coverColour(book: Book): string {
    return coverColours[genres.indexOf(book.genre) % coverColours.length];
}

type BookCoverProps = {
    book: Book;
    size?: "large" | "small";
};

export default function BookCover({ book, size = "large" }: BookCoverProps) {
    return (
        <Box
            aria-hidden
            sx={{
                aspectRatio: "2 / 3",
                borderRadius: 2,
                bgcolor: coverColour(book),
                color: "common.white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                p: size === "large" ? 2 : 1.5,
                textAlign: "center",
                border: 1,
                borderColor: "divider",
            }}
        >
            <Typography variant={size === "large" ? "h5" : "subtitle1"} component="span" sx={{ fontWeight: 500 }}>
                {book.title}
            </Typography>
        </Box>
    );
}
