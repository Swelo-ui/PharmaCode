export type Entry = {
    kind: 'Subject' | 'Notes' | 'MCQs' | 'Tool' | 'Blog';
    title: string;
    href: string;
    code?: string;
    keywords?: string;
};

function normalize(text: string) {
    return text.toLowerCase().replace(/[^a-z0-9]+/g, ' ')
        .replace(/\bbp *(\d{3}) *(rp|t|p|e)\b/g, 'bp$1$2').trim();
}

// One missing, extra, substituted or transposed letter. Never approximate numbers.
function near(a: string, b: string) {
    if (Math.abs(a.length - b.length) > 1 || /\d/.test(b)) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length !== b.length) return a.slice(i + Number(a.length > b.length)) === b.slice(i + Number(b.length > a.length));
    return a.slice(i + 1) === b.slice(i + 1) ||
        (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function rank(rows: Entry[], query: string) {
    const text = normalize(query.slice(0, 100));
    if (!text) return [];
    const terms = text.split(' ');
    return rows.flatMap(row => {
        const title = normalize(row.title);
        const code = row.code?.toLowerCase();
        const body = normalize(`${row.kind} ${row.keywords || ''}`);
        let score = row.kind === 'Subject' ? 1 : 0;
        for (const term of terms) {
            if (code === term) score += 30;
            else if (code?.includes(term)) score += 20;
            else if (title.includes(term)) score += 10;
            else if (body.includes(term)) score += 4;
            else if (term.length < 4 || /\d/.test(term) || !title.split(' ').some(word => near(term, word))) return [];
        }
        return [{ row, score }];
    }).sort((a,b) => b.score - a.score).map(hit => hit.row);
}

export function recent(rows: Entry[], paths: unknown) {
    if (!Array.isArray(paths)) return [];
    const byPath = new Map(rows.map(row => [row.href, row]));
    return Array.from(new Set(paths)).flatMap(path => byPath.get(path) ?? []).slice(0, 4);
}

export function move(index: number, step: number, count: number) {
    return count ? (index + step + count) % count : 0;
}
