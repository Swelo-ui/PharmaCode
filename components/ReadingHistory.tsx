'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { decode, progress, readingPath, update, type Reading } from '@/lib/reading-history';

const key = 'pharmacode:reading:v1';
const button = 'min-h-11 min-w-11 rounded-lg px-3 font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-current';

function read() {
    try { return decode(localStorage.getItem(key)); }
    catch { return []; }
}

function write(change: Parameters<typeof update>[1]) {
    try {
        const next = update(read(), change);
        if (next.length) localStorage.setItem(key, JSON.stringify(next));
        else localStorage.removeItem(key);
        return next;
    } catch { return null; }
}

export function ReadingTracker() {
    const path = readingPath(usePathname());
    return path ? <ReadingControls key={path} path={path} /> : null;
}

function ReadingControls({ path }: { path: string }) {
    const [item, setItem] = useState<Reading>();
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const main = document.querySelector('main');
        if (!main) return;
        const title = main.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim() || document.title;
        const current = write({ path, title })?.find(row => row.path === path);
        if (!current) { setFailed(true); return; }
        setItem(current);
        const distance = () => main.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
        const frame = requestAnimationFrame(() => {
            if (location.hash === '#reading-resume' && current.percent > 0 && distance() > 0) {
                window.scrollTo({ top: distance() * current.percent / 100, behavior: 'instant' });
            }
        });
        let timer: number | undefined;
        let pending: number | undefined;
        function flush() {
            window.clearTimeout(timer);
            timer = undefined;
            if (pending === undefined) return;
            const rows = write({ path, percent: pending });
            pending = undefined;
            if (!rows) setFailed(true);
            else setItem(rows.find(row => row.path === path));
        }
        function track() {
            if (readingPath(location.pathname) !== path) return;
            pending = progress(window.scrollY, distance());
            if (timer === undefined) timer = window.setTimeout(flush, 350);
        }
        window.addEventListener('scroll', track, { passive: true });
        window.addEventListener('pagehide', flush);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', track);
            window.removeEventListener('pagehide', flush);
            flush();
        };
    }, [path]);

    function toggle() {
        if (!item) return;
        const next = write({ path, saved: !item.saved });
        if (next) setItem(next.find(row => row.path === path));
        else setFailed(true);
    }

    return <div className="flex min-h-11 flex-wrap items-center justify-center gap-2 bg-[#F0F4FF] text-sm text-[#1A2B6B]">
        {failed ? <span role="status">Reading history unavailable on this device.</span> : <>
            <span>Save on this device</span>
            <button type="button" className={button} disabled={!item} aria-pressed={!!item?.saved} onClick={toggle}>
                {item?.saved ? 'Remove bookmark' : 'Bookmark'}
            </button>
        </>}
    </div>;
}

export function ContinueLearning() {
    const [items, setItems] = useState<Reading[]>([]);
    const [expanded, setExpanded] = useState(false);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        const refresh = () => setItems(read());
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
        const next = write(path ? { path, remove: true } : 'clear');
        setFailed(!next);
        if (next) setItems(next);
    }

    return <section aria-labelledby="reading-heading" className="mx-auto max-w-[1080px] px-5 pt-8 text-[#1A2B6B] sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
                <h2 id="reading-heading" className="font-display text-2xl font-black">Continue learning</h2>
                <p className="text-sm">Recent reading and bookmarks on this device</p>
            </div>
            <button type="button" className={button} onClick={() => remove()}>Clear all</button>
        </div>
        {failed && <p role="alert">Could not update reading history.</p>}
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(expanded ? items : items.slice(0, 3)).map(row => <li key={row.path} className="flex min-w-0 flex-col items-start gap-2 rounded-xl border border-[#1A2B6B]/15 bg-white p-4">
                <a className="min-h-11 w-full break-words font-bold hover:underline" href={`${row.path}#reading-resume`}>
                    <span className="mb-1 block text-sm font-normal">{row.saved && 'Bookmarked · '}{row.percent}% read</span>
                    {row.title}
                </a>
                <button type="button" className={`${button} mt-auto text-sm`} aria-label={`Remove ${row.title} from reading history and bookmarks`} onClick={() => remove(row.path)}>Remove</button>
            </li>)}
        </ul>
        {items.length > 3 && <button type="button" className={`${button} mt-2`} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show less' : `Show all (${items.length})`}
        </button>}
    </section>;
}
