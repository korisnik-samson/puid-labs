const prefix = "booknook.";

export function readJson<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") {
        return fallback;
    }
    try {
        const text = window.localStorage.getItem(prefix + key);
        return text === null ? fallback : (JSON.parse(text) as T);
    } catch {
        return fallback;
    }
}

export function writeJson(key: string, value: unknown) {
    try {
        window.localStorage.setItem(prefix + key, JSON.stringify(value));
    } catch {
    }
}

export function newId() {
    return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}
