import { books, genres, type Audience, type Book } from "@/data/books";
import { applyFilters, emptyFilters, filtersToParams, type Filters } from "@/lib/filters";
import { formatDate, formatPrice } from "@/lib/format";

export const agentName = "Ollie";

export type Intent = "greet" | "help" | "search" | "reset" | "thanks" | "goodbye" | "unknown";

export type Understood = {
    intent: Intent;
    filters: Partial<Filters>;
};

export type ChatLink = { label: string; href: string };

export type ChatChip = string | { label: string; send: string };

export type ChatMessage = {
    from: "agent" | "user";
    text: string;
    links?: ChatLink[];
    chips?: ChatChip[];
};

export type Reservation = { bookId: number; copies: number };

export type ChatState = {
    filters: Filters;
    misses: number;
};

export const startState: ChatState = { filters: emptyFilters, misses: 0 };

export const startChips = ["Gothic books", "Books for children", "Under €10", "What can you do?"];

export function normalise(text: string): string {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[’`]/g, "'")
        .replace(/-/g, " ");
}

const genreWords: Record<string, string[]> = {
    Gothic: ["horror", "scary", "spooky", "creepy"],
    Romance: ["romantic", "love story", "love stories"],
    Mystery: ["detective", "crime"],
    "Science Fiction": ["sci fi", "scifi", "future"],
    Satire: ["satirical"],
};

const audienceWords: Record<Audience, string[]> = {
    Children: ["children", "child", "kids", "kid"],
    "Young adults": ["young adult", "teen", "teens", "teenager", "teenagers"],
    Adults: ["adult", "adults", "grown up", "grown ups"],
};

export function findGenre(text: string): string | undefined {
    return genres.find((genre) =>
        [genre, ...(genreWords[genre] ?? [])].some((word) => text.includes(normalise(word))),
    );
}

export function findAudience(text: string): Audience | undefined {
    const order: Audience[] = ["Young adults", "Children", "Adults"];
    return order.find((audience) => audienceWords[audience].some((word) => new RegExp(`\\b${word}\\b`).test(text)));
}

export function findRating(text: string): number | undefined {
    const match = text.match(/(\d(?:[.,]\d)?)\s*\+?\s*stars?/) ?? text.match(/rated\s+(\d(?:[.,]\d)?)/);
    return match ? Number(match[1].replace(",", ".")) : undefined;
}

export function findPrice(text: string): { minPrice?: number; maxPrice?: number } {
    const number = String.raw`€?\s*(\d+(?:[.,]\d+)?)`;
    const between = text.match(new RegExp(String.raw`between\s+${number}\s*(?:and|-)\s*${number}`));
    if (between) {
        return { minPrice: toNumber(between[1]), maxPrice: toNumber(between[2]) };
    }
    const max = text.match(new RegExp(String.raw`(?:under|below|less than|cheaper than|up to|max|at most)\s+${number}`));
    const min = text.match(new RegExp(String.raw`(?:over|above|more than|at least|from)\s+${number}`));
    return {
        maxPrice: max ? toNumber(max[1]) : undefined,
        minPrice: min ? toNumber(min[1]) : undefined,
    };
}

function toNumber(value: string): number {
    return Number(value.replace(",", "."));
}

export function findDates(text: string): { from?: string; to?: string } {
    const after = text.match(/(?:after|since|from)\s+((?:19|20)\d\d)\b/);
    const before = text.match(/before\s+((?:19|20)\d\d)\b/);
    return {
        from: after ? `${after[1]}-01-01` : undefined,
        to: before ? `${Number(before[1]) - 1}-12-31` : undefined,
    };
}

export function findTitleOrAuthor(text: string): string | undefined {
    for (const book of books) {
        const title = normalise(book.title).replace(/^the /, "");
        const surname = book.author.split(" ").at(-1)!;
        if (text.includes(title)) {
            return book.title;
        }
        if (new RegExp(`\\b${normalise(surname)}\\b`).test(text)) {
            return surname;
        }
    }
    return undefined;
}

export function findTopic(text: string): string | undefined {
    const match = text.match(/\babout\s+(?:a |an |the )?([a-z' ]+?)(?:\s+(?:under|below|for|rated|over|after|before)\b|[?.!,]|$)/);
    return match ? match[1].trim() : undefined;
}

function defined(filters: Partial<Filters>): Partial<Filters> {
    return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== undefined));
}

export function understand(sentence: string): Understood {
    const text = normalise(sentence);

    const filters = defined({
        genre: findGenre(text),
        audience: findAudience(text),
        minRating: findRating(text),
        ...findPrice(text.replace(/(\d(?:[.,]\d)?)\s*\+?\s*stars?/, "")),
        ...findDates(text),
        q: findTitleOrAuthor(text),
        description: findTopic(text),
    });
    if ((filters.minPrice ?? 0) >= 1900) {
        delete filters.minPrice;
    }
    if (filters.genre === "Children's" && filters.audience === "Children") {
        delete filters.genre;
    }
    if (/\b(cheapest|cheap)\b/.test(text)) filters.sort = "price-asc";
    if (/\b(best|top rated|highest rated)\b/.test(text)) filters.sort = "rating";
    if (/\b(newest|latest|recent)\b/.test(text)) filters.sort = "newest";

    if (/\b(start (again|over)|new search|reset|clear)\b/.test(text)) {
        return { intent: "reset", filters: {} };
    }
    if (Object.keys(filters).length > 0) {
        return { intent: "search", filters };
    }
    if (/\b(help|what can you do|how does (this|it) work)\b/.test(text)) {
        return { intent: "help", filters };
    }
    if (/\b(thanks|thank you|thx|cheers)\b/.test(text)) {
        return { intent: "thanks", filters };
    }
    if (/\b(bye|goodbye|see you)\b/.test(text)) {
        return { intent: "goodbye", filters };
    }
    if (/\b(hi|hello|hey|good (morning|afternoon|evening))\b/.test(text)) {
        return { intent: "greet", filters };
    }
    if (/\b(book|books|read|recommend|suggest|something|looking for|show me)\b/.test(text)) {
        return { intent: "search", filters };
    }
    return { intent: "unknown", filters };
}

const audienceText: Record<Audience, string> = {
    Children: "children",
    "Young adults": "young adults",
    Adults: "adults",
};

export function describeFilters(filters: Filters): string {
    const parts = [filters.genre ? `${filters.genre.toLowerCase()} books` : "books"];
    if (filters.audience) parts.push(`for ${audienceText[filters.audience]}`);
    if (filters.q) parts.push(`matching "${filters.q}"`);
    if (filters.description) parts.push(`about ${filters.description}`);
    if (filters.minPrice !== null && filters.maxPrice !== null) {
        parts.push(`between ${formatPrice(filters.minPrice)} and ${formatPrice(filters.maxPrice)}`);
    } else if (filters.maxPrice !== null) {
        parts.push(`under ${formatPrice(filters.maxPrice)}`);
    } else if (filters.minPrice !== null) {
        parts.push(`over ${formatPrice(filters.minPrice)}`);
    }
    if (filters.minRating !== null) parts.push(`rated ${filters.minRating} or more`);
    if (filters.from) parts.push(`in editions from ${filters.from.slice(0, 4)}`);
    if (filters.to) parts.push(`in editions before ${Number(filters.to.slice(0, 4)) + 1}`);
    return parts.join(" ");
}

export function describeBook(book: Book): ChatMessage {
    const review = book.reviews[0];
    const lines = [
        `${book.title} by ${book.author}`,
        `${book.genre}, for ${audienceText[book.audience]} · edition of ${formatDate(book.editionDate)} · ${formatPrice(book.price)}`,
        book.description,
        `Rated ${book.rating} ★ by readers. ${review.reader}: "${review.comment}"`,
    ];
    return {
        from: "agent",
        text: lines.join("\n"),
        links: [{ label: `Open ${book.title}`, href: `/books/${book.id}` }],
    };
}

function catalogueHref(filters: Filters): string {
    const query = filtersToParams(filters).toString();
    return query ? `/?${query}` : "/";
}

const criterionNames: Record<keyof Filters, string> = {
    q: "the title or author",
    description: "the topic",
    genre: "the genre",
    audience: "the reader age",
    from: "the date",
    to: "the date",
    minPrice: "the lowest price",
    maxPrice: "the highest price",
    minRating: "the rating",
    sort: "the order",
    page: "the page",
};

function suggestWider(filters: Filters): ChatMessage | null {
    const keys = (Object.keys(filters) as (keyof Filters)[]).filter(
        (key) => key !== "sort" && filters[key] !== emptyFilters[key],
    );
    for (const key of keys) {
        const wider = { ...filters, [key]: emptyFilters[key] };
        const count = applyFilters(books, wider).length;
        if (count > 0) {
            return {
                from: "agent",
                text: `If I leave out ${criterionNames[key]}, I have ${count} ${describeFilters(wider)}.`,
                chips: ["Start a new search"],
                links: [{ label: "Show them in the catalogue", href: catalogueHref(wider) }],
            };
        }
    }
    return null;
}

export function searchReply(filters: Filters): ChatMessage[] {
    const found = applyFilters(books, filters);
    const what = describeFilters(filters);

    if (found.length === 0) {
        const wider = suggestWider(filters);
        return [
            { from: "agent", text: `Sorry, I have no ${what}.` },
            wider ?? { from: "agent", text: "Let's try something else.", chips: startChips },
        ];
    }
    if (found.length === 1) {
        return [{ from: "agent", text: `I found one ${what.replace("books", "book")}:` }, describeBook(found[0])];
    }

    const prices = found.map((book) => book.price);
    const range = `from ${formatPrice(Math.min(...prices))} to ${formatPrice(Math.max(...prices))}`;
    const messages: ChatMessage[] = [
        { from: "agent", text: `I found ${found.length} ${what}, ${range}.${found.length > 3 ? " Here are the first 3:" : ""}` },
        ...found.slice(0, 3).map(describeBook),
    ];
    if (found.length > 3) {
        const more = found.length - 3;
        messages.push({
            from: "agent",
            text: more === 1 ? "There is 1 more." : `There are ${more} more.`,
            links: [{ label: `Show all ${found.length} in the catalogue`, href: catalogueHref(filters) }],
        });
    }
    return messages;
}

export function greeting(): ChatMessage {
    return {
        from: "agent",
        text: `Hi, I'm ${agentName}, the Book Nook assistant. I can find books by genre, reader age, price, rating, edition date, title or author. What are you looking for?`,
        chips: startChips,
    };
}

const helpText =
    'Tell me what you are looking for, in your own words. For example: "gothic books under €10", "something for children", "books rated 4.5 or more" or "anything by Jules Verne".';

export function reply(state: ChatState, sentence: string): { messages: ChatMessage[]; state: ChatState } {
    const { intent, filters } = understand(sentence);

    switch (intent) {
        case "greet":
            return { messages: [greeting()], state: { ...state, misses: 0 } };
        case "help":
            return { messages: [{ from: "agent", text: helpText, chips: startChips }], state: { ...state, misses: 0 } };
        case "reset":
            return {
                messages: [{ from: "agent", text: "OK, a new search. What are you looking for?", chips: startChips }],
                state: startState,
            };
        case "thanks":
            return { messages: [{ from: "agent", text: "You're welcome! Anything else?" }], state: { ...state, misses: 0 } };
        case "goodbye":
            return { messages: [{ from: "agent", text: "Goodbye, and happy reading!" }], state: startState };
        case "search": {
            if (Object.keys(filters).length === 0) {
                return {
                    messages: [{ from: "agent", text: "Happy to help! What kind of book? A genre, who it's for, or a price.", chips: startChips }],
                    state: { ...state, misses: 0 },
                };
            }
            const isNew = filters.genre !== undefined || filters.q !== undefined;
            const merged: Filters = { ...(isNew ? emptyFilters : state.filters), ...filters };
            return { messages: searchReply(merged), state: { filters: merged, misses: 0 } };
        }
        default: {
            const misses = state.misses + 1;
            if (misses >= 2) {
                return {
                    messages: [{
                        from: "agent",
                        text: "I'm still not sure what you mean. Pick one of these, or search the catalogue yourself.",
                        chips: startChips,
                        links: [{ label: "Open the catalogue", href: "/" }],
                    }],
                    state: { ...state, misses },
                };
            }
            return {
                messages: [{
                    from: "agent",
                    text: `Sorry, I didn't understand "${sentence}". I can search by genre, reader age, price, rating, edition date, title or author. Try: "gothic books under €10".`,
                }],
                state: { ...state, misses },
            };
        }
    }
}
