export function restore(raw: string | null, total: number) {
    try {
        const data = JSON.parse(raw ?? "null");
        const marks: unknown[] = Array.isArray(data?.bookmarks) ? data.bookmarks : [];
        const valid = marks.filter((n): n is number => typeof n === "number" && Number.isInteger(n) && n > 0 && n <= total);
        return {
            page: Number.isInteger(data?.page) ? Math.max(1, Math.min(total, data.page)) : 1,
            bookmarks: Array.from(new Set(valid)).sort((a, b) => a - b),
        };
    } catch {
        return { page: 1, bookmarks: [] as number[] };
    }
}

export function toggleBookmark(marks: number[], page: number) {
    return marks.includes(page) ? marks.filter(n => n !== page) : [...marks, page].sort((a, b) => a - b);
}

export function previews(page: number, total: number) {
    const start = Math.max(1, Math.min(page - 1, total - 2));
    return Array.from({ length: Math.min(3, total) }, (_, index) => start + index);
}
