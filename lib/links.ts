export function loginHref(page: string) {
    return `/login?next=${encodeURIComponent(page)}`;
}

export function registerHref(page: string) {
    return `/register?next=${encodeURIComponent(page)}`;
}

export function safeNextPage(next: string | string[] | undefined): string | undefined {
    if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
        return undefined;
    }
    return next;
}
