import { getBookById } from "@/data/books";
import { newId, readJson, writeJson } from "@/lib/storage";

export type BasketStatus = "reserved" | "arrived" | "cancelled";

export type BasketItem = {
    id: string;
    bookId: number;
    quantity: number;
    status: BasketStatus;
    reservedOn: string;
    rating?: number;
    review?: string;
};

export type Baskets = Record<string, BasketItem[]>;

export function canChange(item: BasketItem): boolean {
    return item.status === "reserved";
}

export function canDelete(item: BasketItem): boolean {
    return item.status === "arrived" || item.status === "cancelled";
}

export function canRate(item: BasketItem): boolean {
    return item.status === "arrived";
}

export function findArrived(items: BasketItem[], bookId: number): BasketItem | undefined {
    return items.find((item) => item.bookId === bookId && canRate(item));
}

export function basketTotal(items: BasketItem[]): number {
    let total = 0;
    for (const item of items) {
        const book = getBookById(item.bookId);
        if (book && item.status !== "cancelled") {
            total += book.price * item.quantity;
        }
    }
    return total;
}

export function countCopies(items: BasketItem[]): number {
    return items
        .filter((item) => item.status !== "cancelled")
        .reduce((sum, item) => sum + item.quantity, 0);
}

function today() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
}

export function addReservation(items: BasketItem[], bookId: number, copies = 1): { items: BasketItem[]; item: BasketItem } {
    const existing = items.find((item) => item.bookId === bookId && item.status === "reserved");
    if (existing) {
        const item = { ...existing, quantity: existing.quantity + copies };
        return { items: items.map((i) => (i.id === existing.id ? item : i)), item };
    }
    const item: BasketItem = { id: newId(), bookId, quantity: copies, status: "reserved", reservedOn: today() };
    return { items: [...items, item], item };
}

export function updateItem(items: BasketItem[], id: string, changes: Partial<BasketItem>): BasketItem[] {
    return items.map((item) => (item.id === id ? { ...item, ...changes } : item));
}

const demoId = "demo-ana";
const demoBasket: BasketItem[] = [
    { id: "demo-1", bookId: 1, quantity: 1, status: "arrived", reservedOn: "2026-10-20" },
    { id: "demo-2", bookId: 9, quantity: 2, status: "reserved", reservedOn: "2026-11-02" },
    { id: "demo-3", bookId: 7, quantity: 1, status: "cancelled", reservedOn: "2026-10-15" },
];

export function loadBaskets(): Baskets {
    const baskets = readJson<Baskets>("baskets", {});
    if (!baskets[demoId]) {
        baskets[demoId] = demoBasket;
    }
    return baskets;
}

export function saveBaskets(baskets: Baskets) {
    writeJson("baskets", baskets);
}
