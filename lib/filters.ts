import type { Audience, Book } from "@/data/books";

export type SortOption = "title" | "price-asc" | "price-desc" | "rating" | "newest";

export type Filters = {
    q: string;
    description: string;
    genre: string;
    audience: Audience | "";
    from: string;
    to: string;
    minPrice: number | null;
    maxPrice: number | null;
    minRating: number | null;
    sort: SortOption;
    page: number;
};

export const emptyFilters: Filters = {
    q: "",
    description: "",
    genre: "",
    audience: "",
    from: "",
    to: "",
    minPrice: null,
    maxPrice: null,
    minRating: null,
    sort: "title",
    page: 1,
};

function toNumber(value: string | null): number | null {
    if (value === null || value === "") return null;

    const n = Number(value);
    return Number.isNaN(n) ? null : n;
}

export function filtersFromParams(params: Pick<URLSearchParams, "get">): Filters {
    return {
        q: params.get("q") ?? "",
        description: params.get("description") ?? "",
        genre: params.get("genre") ?? "",
        audience: (params.get("audience") ?? "") as Audience | "",
        from: params.get("from") ?? "",
        to: params.get("to") ?? "",
        minPrice: toNumber(params.get("minPrice")),
        maxPrice: toNumber(params.get("maxPrice")),
        minRating: toNumber(params.get("minRating")),
        sort: (params.get("sort") ?? "title") as SortOption,
        page: Math.max(1, toNumber(params.get("page")) ?? 1),
    };
}

export function filtersToParams(filters: Filters): URLSearchParams {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
        if (value === "" || value === null) continue;

        if (key === "sort" && value === "title") continue;

        if (key === "page" && value === 1) continue;

        params.set(key, String(value));
    }
    return params;
}

export function countActiveFilters(filters: Filters): number {
    return filtersToParams({ ...filters, sort: "title", page: 1 }).size;
}

function includesText(text: string, search: string): boolean {
    return text.toLowerCase().includes(search.trim().toLowerCase());
}

export function applyFilters(books: Book[], filters: Filters): Book[] {
    const matches = books.filter((book) => {
        if (filters.q && !(includesText(book.title, filters.q) || includesText(book.author, filters.q))) {
            return false;
        }
        if (filters.description && !includesText(book.description, filters.description)) {
            return false;
        }
        if (filters.genre && book.genre !== filters.genre) {
            return false;
        }
        if (filters.audience && book.audience !== filters.audience) {
            return false;
        }
        if (filters.from && book.editionDate < filters.from) {
            return false;
        }
        if (filters.to && book.editionDate > filters.to) {
            return false;
        }
        if (filters.minPrice !== null && book.price < filters.minPrice) {
            return false;
        }
        if (filters.maxPrice !== null && book.price > filters.maxPrice) {
            return false;
        }
        return !(filters.minRating !== null && book.rating < filters.minRating);

    });

    return sortBooks(matches, filters.sort);
}

function sortBooks(books: Book[], sort: SortOption): Book[] {
    switch (sort) {
        case "price-asc":
            return books.toSorted((a, b) => a.price - b.price);
        case "price-desc":
            return books.toSorted((a, b) => b.price - a.price);
        case "rating":
            return books.toSorted((a, b) => b.rating - a.rating);
        case "newest":
            return books.toSorted((a, b) => b.editionDate.localeCompare(a.editionDate));
        default:
            return books.toSorted((a, b) => a.title.localeCompare(b.title));
    }
}
