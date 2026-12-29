export function emailHref(title: string, author: string, url: string): string {
    const subject = `${title} at Book Nook`;
    const body = `I found "${title}" by ${author} at Book Nook. Have a look:\n${url}`;
    return `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
