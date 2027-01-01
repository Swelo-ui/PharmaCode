export type Reading = { path: string; title: string; percent: number; saved: boolean };
type Change = 'clear' | ({ path: string; remove?: boolean } & Partial<Reading>);

export function readingPath(url: string) {
    return /^\/(blog\/[\w-]+|notes\/semester-\d+\/[\w-]+\/(?!mcq\/?$)[\w-]+)\/?$/i.test(url)
        ? url.replace(/\/?$/, '/') : null;
}

export function progress(offset: number, distance: number) {
    return distance > 0 ? Math.max(0, Math.min(100, Math.round(offset * 100 / distance))) : 0;
}

function bounded(items: Reading[]) {
    let recent = 0;
    return items.filter(item => item.saved || ++recent <= 20);
}

export function decode(raw: string | null): Reading[] {
    try {
        const values: unknown = JSON.parse(raw ?? '[]');
        if (!Array.isArray(values)) return [];
        const seen = new Set<string>();
        return bounded(values.filter((item: Reading) => {
            if (!item || typeof item.path !== 'string' || readingPath(item.path) !== item.path || seen.has(item.path)
                || typeof item.title !== 'string' || !item.title.trim() || typeof item.saved !== 'boolean'
                || !Number.isInteger(item.percent) || item.percent < 0 || item.percent > 100) return false;
            seen.add(item.path);
            return true;
        }));
    } catch { return []; }
}

export function update(items: Reading[], change: Change): Reading[] {
    if (change === 'clear') return [];
    const rest = items.filter(item => item.path !== change.path);
    if (change.remove) return rest;
    const previous = items.find(item => item.path === change.path);
    const title = change.title ?? previous?.title;
    if (!title) return items;
    return bounded([{ path: change.path, title, saved: change.saved ?? previous?.saved ?? false,
        percent: change.percent ?? previous?.percent ?? 0 }, ...rest]);
}
