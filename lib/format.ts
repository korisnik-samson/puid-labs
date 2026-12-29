const priceFormat = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });
const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function formatPrice(price: number): string {
    return priceFormat.format(price);
}

export function formatDate(isoDate: string): string {
    return dateFormat.format(new Date(isoDate));
}
