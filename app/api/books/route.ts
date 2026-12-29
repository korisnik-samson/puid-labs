import { books } from "@/data/books";
import { searchReply } from "@/lib/assistant";
import { applyFilters, filtersFromParams } from "@/lib/filters";

export function GET(request: Request) {
    const filters = filtersFromParams(new URL(request.url).searchParams);
    return Response.json({
        books: applyFilters(books, filters),
        messages: searchReply(filters),
    });
}
