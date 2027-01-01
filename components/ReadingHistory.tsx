'use client';

import { useEffect, useState } from 'react';
import { decode, update, type Reading } from '@/lib/reading-history';

const key = 'pharmacode:reading:v1';
const button = 'min-h-11 min-w-11 rounded-lg px-3 font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-current';

export function readReadingHistory() {
    try { return decode(localStorage.getItem(key)); }
    catch { return []; }
}

export function writeReadingHistory(change: Parameters<typeof update>[1]) {
    try {
        const next = update(readReadingHistory(), change);
        if (next.length) localStorage.setItem(key, JSON.stringify(next));
        else localStorage.removeItem(key);
        return next;
    } catch { return null; }
}

/** Kept as a no-op export for compatibility; tracking & bookmarking now live inside the bottom ReadingTools dock. */
export function ReadingTracker() {
    return null;
}

export function ContinueLearning() {
    const [items, setItems] = useState<Reading[]>([]);
    const [expanded, setExpanded] = useState(false);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        const refresh = () => setItems(readReadingHistory());
        refresh();
        window.addEventListener('storage', refresh);
        window.addEventListener('pageshow', refresh);
        return () => {
            window.removeEventListener('storage', refresh);
            window.removeEventListener('pageshow', refresh);
        };
    }, []);
    if (!items.length) return null;

    function remove(path?: string) {
        if (!path && !window.confirm('Clear all reading progress and bookmarks on this device?')) return;
        const next = writeReadingHistory(path ? { path, remove: true } : 'clear');
        setFailed(!next);
        if (next) setItems(next);
    }

    return (
        <section aria-labelledby="reading-heading" className="mx-auto max-w-[1080px] px-5 pt-8 text-[#1A2B6B] sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 id="reading-heading" className="font-display text-2xl font-black">Continue learning</h2>
                    <p className="text-sm text-[#50658A]">Recent reading and bookmarks on this device</p>
                </div>
                <button type="button" className={button} onClick={() => remove()}>Clear all</button>
            </div>
            {failed && <p role="alert" className="mt-2 text-sm text-red-700">Could not update reading history.</p>}
            <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(expanded ? items : items.slice(0, 3)).map(row => (
                    <li key={row.path} className="flex min-w-0 flex-col items-start gap-2 rounded-xl border border-[#DDE6FF] bg-white p-4 shadow-xs">
                        <a className="min-h-11 w-full break-words font-bold text-[#1A2B6B] hover:text-[#4C6EF5] hover:underline" href={`${row.path}#reading-resume`}>
                            <span className="mb-1 block text-xs font-semibold text-[#50658A]">{row.saved ? 'Bookmarked · ' : ''}{row.percent}% read</span>
                            {row.title}
                        </a>
                        <button type="button" className={`${button} mt-auto px-0 text-sm text-[#50658A] hover:text-red-700`} aria-label={`Remove ${row.title} from reading history and bookmarks`} onClick={() => remove(row.path)}>Remove</button>
                    </li>
                ))}
            </ul>
            {items.length > 3 && (
                <button type="button" className={`${button} mt-2`} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                    {expanded ? 'Show less' : `Show all (${items.length})`}
                </button>
            )}
        </section>
    );
}
