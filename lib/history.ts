import { getBookById } from "@/data/books";
import type { BasketItem, BasketStatus } from "@/lib/basket";

export type HistoryRow = {
    id: string;
    bookId: number;
    title: string;
    reservedOn: string;
    quantity: number;
    status: BasketStatus;
    total: number;
};

export type SortColumn = "title" | "reservedOn" | "quantity" | "total";
export type SortDirection = "asc" | "desc";

export function historyRows(items: BasketItem[]): HistoryRow[] {
    const rows: HistoryRow[] = [];
    for (const item of items) {
        const book = getBookById(item.bookId);
        if (book) {
            rows.push({
                id: item.id,
                bookId: book.id,
                title: book.title,
                reservedOn: item.reservedOn,
                quantity: item.quantity,
                status: item.status,
                total: book.price * item.quantity,
            });
        }
    }
    return rows;
}

function compare(a: HistoryRow, b: HistoryRow, column: SortColumn): number {
    if (column === "title" || column === "reservedOn") {
        return a[column].localeCompare(b[column]);
    }
    return a[column] - b[column];
}

export function sortRows(rows: HistoryRow[], column: SortColumn, direction: SortDirection): HistoryRow[] {
    const sign = direction === "asc" ? 1 : -1;
    return rows.toSorted((a, b) => sign * compare(a, b, column));
}
