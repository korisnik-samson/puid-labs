export type Section = "catalogue" | "basket" | "account";

export const accountPages = ["/profile", "/login", "/register", "/history"];

export function isActive(pathname: string, href: string): boolean {
    if (href === "/") {
        return pathname === "/" || pathname.startsWith("/books");
    }
    return pathname.startsWith(href);
}

export function bottomNavValue(pathname: string): Section | false {
    if (isActive(pathname, "/")) {
        return "catalogue";
    }
    if (pathname === "/basket") {
        return "basket";
    }
    if (accountPages.includes(pathname)) {
        return "account";
    }
    return false;
}
