"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import {
    addReservation,
    loadBaskets,
    saveBaskets,
    updateItem,
    type BasketItem,
    type Baskets,
} from "@/lib/basket";

type BasketContextValue = {
    items: BasketItem[];
    ready: boolean;
    reserve: (bookId: number, copies?: number) => BasketItem;
    changeQuantity: (id: string, quantity: number) => void;
    cancel: (id: string) => void;
    remove: (id: string) => void;
    putBack: (item: BasketItem, index: number) => void;
    rate: (id: string, rating: number) => void;
    review: (id: string, rating: number, text: string) => void;
    simulateDelivery: () => BasketItem | null;
};

const BasketContext = createContext<BasketContextValue | null>(null);

export function BasketProvider({ children }: { children: React.ReactNode }) {
    const { customerId } = useAuth();
    const [baskets, setBaskets] = useState<Baskets>({});
    const [ready, setReady] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBaskets(loadBaskets());
        setReady(true);
    }, []);

    const items = customerId ? (baskets[customerId] ?? []) : [];

    function save(newItems: BasketItem[]) {
        if (customerId === null) {
            return;
        }
        const updated = { ...baskets, [customerId]: newItems };
        setBaskets(updated);
        saveBaskets(updated);
    }

    function reserve(bookId: number, copies = 1) {
        const result = addReservation(items, bookId, copies);
        save(result.items);
        return result.item;
    }

    function changeQuantity(id: string, quantity: number) {
        save(updateItem(items, id, { quantity }));
    }

    function cancel(id: string) {
        save(updateItem(items, id, { status: "cancelled" }));
    }

    function remove(id: string) {
        save(items.filter((item) => item.id !== id));
    }

    function putBack(item: BasketItem, index: number) {
        save([...items.slice(0, index), item, ...items.slice(index)]);
    }

    function rate(id: string, rating: number) {
        save(updateItem(items, id, { rating }));
    }

    function review(id: string, rating: number, text: string) {
        save(updateItem(items, id, { rating, review: text }));
    }

    function simulateDelivery() {
        const oldest = items.find((item) => item.status === "reserved");
        if (!oldest) {
            return null;
        }
        save(updateItem(items, oldest.id, { status: "arrived" }));
        return oldest;
    }

    const value: BasketContextValue = {
        items,
        ready,
        reserve,
        changeQuantity,
        cancel,
        remove,
        putBack,
        rate,
        review,
        simulateDelivery,
    };

    return <BasketContext value={value}>{children}</BasketContext>;
}

export function useBasket(): BasketContextValue {
    const value = useContext(BasketContext);
    if (value === null) {
        throw new Error("useBasket() must be used inside <BasketProvider>. Check app/layout.tsx.");
    }
    return value;
}
