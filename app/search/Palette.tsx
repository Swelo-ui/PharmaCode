'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { rank, recent, move, type Entry } from './match';

const storageKey = 'pharmacode:recent-links';
let cached: Entry[] | undefined;

export default function Palette({ dismiss }: { dismiss: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const router = useRouter();
    const [rows, setRows] = useState(cached);
    const [failed, setFailed] = useState(false);
    const [paths, setPaths] = useState<unknown>([]);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const searching = Boolean(query.trim());
    const history = recent(rows ?? [], paths);
    const results = searching ? rank(rows ?? [], query).slice(0, 12) : history;
    const selected = results[active];

    useEffect(() => {
        const modal = dialog.current!;
        modal.showModal();
        modal.querySelector('input')?.focus();
        const root = document.documentElement;
        const previous = root.style.overflow;
        root.style.overflow = 'hidden';
        try { setPaths(JSON.parse(localStorage.getItem(storageKey) ?? '[]')); } catch { /* optional */ }
        const controller = new AbortController();
        if (!cached) fetch('/search/catalog/', { signal: controller.signal })
            .then(response => {
                if (!response.ok) throw Error();
                return response.json();
            }).then(data => {
                if (!Array.isArray(data)) throw Error();
                cached = data;
                setRows(data);
            }).catch(() => { if (!controller.signal.aborted) setFailed(true); });
        return () => {
            controller.abort();
            root.style.overflow = previous;
            modal.close();
        };
    }, []);

    useEffect(() => {
        document.getElementById(`pc-result-${active}`)?.scrollIntoView({ block: 'nearest' });
    }, [active, query]);

    function choose(row: Entry) {
        const next = [row.href, ...history.map(item => item.href).filter(path => path !== row.href)].slice(0, 4);
        try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* private browsing */ }
        dismiss();
        router.push(row.href);
    }

    return <dialog ref={dialog} aria-label="Search PharmaCode" onCancel={dismiss}
        onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
        className="fixed inset-x-0 top-[8dvh] m-auto mb-0 mt-0 w-[94vw] max-w-xl rounded-2xl bg-white p-0 text-primary shadow-xl backdrop:bg-[#1A2B6B]/40">
        <div className="flex max-h-[80dvh] flex-col p-3">
            <div className="flex gap-2">
                <input role="combobox" aria-label="Search subjects, notes, MCQs, tools and blogs" aria-autocomplete="list"
                    aria-expanded={results.length > 0} aria-controls="pc-results" aria-activedescendant={selected ? `pc-result-${active}` : undefined}
                    placeholder="Course code, topic or tool" maxLength={100} value={query}
                    className="min-w-0 flex-1 rounded-xl bg-[#F0F4FF] px-3 text-base focus:ring-2 focus:ring-secondary"
                    onChange={event => { setQuery(event.target.value); setActive(0); }}
                    onKeyDown={event => {
                        if (event.nativeEvent.isComposing) return;
                        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                            event.preventDefault();
                            setActive(move(active, event.key === 'ArrowDown' ? 1 : -1, results.length));
                        } else if (event.key === 'Enter') {
                            event.preventDefault();
                            if (selected) choose(selected);
                            else { dismiss(); router.push(`/search/?q=${encodeURIComponent(query)}`); }
                        }
                    }} />
                <button aria-label="Close search" className="grid size-11 place-items-center" onClick={dismiss}><X size={20}/></button>
            </div>
            <div className="flex min-h-11 items-center justify-between px-2 text-sm">
                <span role="status">{failed ? 'Quick search unavailable' : !rows ? 'Loading…' : searching ? `${results.length} quick results` : history.length ? 'Recently opened' : 'Try BP101T, MCQs or SGPA'}</span>
                {!searching && history.length > 0 && <button className="min-h-11 px-2 underline" onClick={() => {
                    setPaths([]); setActive(0);
                    try { localStorage.removeItem(storageKey); } catch { /* optional */ }
                }}>Clear</button>}
            </div>
            {/^h[2₂]o$/i.test(query.trim()) && <div className="flex items-center gap-4 rounded-xl bg-surface p-3">
                <svg viewBox="0 0 100 64" aria-hidden="true" className="w-24 motion-safe:animate-[pulse_1s_ease-in-out_2]">
                    <path d="M18 45L50 20L82 45" stroke="#1A2B6B" strokeWidth="4" fill="none" />
                    <circle cx="50" cy="20" r="16" fill="#FCA5A5" />
                    <circle cx="18" cy="45" r="12" fill="#93C5FD" /><circle cx="82" cy="45" r="12" fill="#93C5FD" />
                    <g textAnchor="middle" fontSize="14" fill="#1A2B6B"><text x="50" y="25">O</text><text x="18" y="50">H</text><text x="82" y="50">H</text></g>
                </svg>
                <span>H₂O · Water<br />Two hydrogen atoms bonded to oxygen.</span>
            </div>}
            <ul id="pc-results" role="listbox" aria-label="Quick results" className="space-y-2 overflow-y-auto overscroll-contain">
                {results.map((row, i) => <li key={row.href} role="option" aria-selected={active === i} id={`pc-result-${i}`}
                    onClick={() => choose(row)} className="min-h-11 cursor-pointer rounded-xl p-3 text-sm font-bold hover:bg-slate-100 aria-selected:bg-[#E0E8FF]">
                    <span className="mr-2 text-xs text-[#3B5BDB]">{row.kind} {row.code}</span>{row.title}
                </li>)}
            </ul>
            <a className="mt-2 flex min-h-11 items-center px-2 text-sm font-bold underline" href={`/search/?q=${encodeURIComponent(query)}`}>Open full search</a>
        </div>
    </dialog>;
}
