'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { rank, recent, move, type Entry } from './match';

const storageKey = 'pharmacode:recent-links';
let cached: Entry[] | undefined;

interface MoleculeEgg {
    match: RegExp;
    formula: string;
    name: string;
    mass: string;
    detail: string;
    fact: string;
    ctaLabel: string;
    ctaHref: string;
    accent: string;
    bg: string;
    svg: React.ReactNode;
}

const MOLECULES: MoleculeEgg[] = [
    {
        match: /^(h[2₂]o|water)$/i,
        formula: 'H₂O',
        name: 'Water',
        mass: '18.015 g/mol',
        detail: '104.5° bent polar molecule',
        fact: 'Universal pharmaceutical solvent — basis for Water for Injection (WFI).',
        ctaLabel: 'Open Periodic Table',
        ctaHref: '/tools/periodic-table/',
        accent: '#0284C7',
        bg: 'from-[#EFF6FF] via-[#F0F9FF] to-[#ECFEFF]',
        svg: (
            <svg viewBox="0 0 110 80" aria-hidden="true" className="h-[72px] w-[96px] shrink-0">
                <g className="motion-safe:animate-[spin_18s_linear_infinite]" style={{ transformOrigin: '55px 38px' }}>
                    <ellipse cx="55" cy="38" rx="42" ry="18" fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeDasharray="3 4" strokeWidth="1.4" />
                </g>
                <line x1="26" y1="54" x2="55" y2="26" stroke="#1A2B6B" strokeWidth="4" strokeLinecap="round" />
                <line x1="84" y1="54" x2="55" y2="26" stroke="#1A2B6B" strokeWidth="4" strokeLinecap="round" />
                <path d="M41 40 A18 18 0 0 0 69 40" fill="none" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="2 2" />
                <text x="55" y="54" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0369A1">104.5°</text>
                <circle cx="55" cy="26" r="16" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
                <circle cx="50" cy="21" r="4" fill="#FCA5A5" opacity="0.7" />
                <circle cx="26" cy="54" r="11" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.6" />
                <circle cx="84" cy="54" r="11" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.6" />
                <g textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFFFFF">
                    <text x="55" y="30.5">O</text>
                    <text x="26" y="58">H</text>
                    <text x="84" y="58">H</text>
                </g>
            </svg>
        ),
    },
    {
        match: /^(co[2₂]|carbon dioxide)$/i,
        formula: 'CO₂',
        name: 'Carbon Dioxide',
        mass: '44.01 g/mol',
        detail: '180° linear molecule',
        fact: 'Key in supercritical fluid extraction & effervescent tablet formulations.',
        ctaLabel: 'Open Periodic Table',
        ctaHref: '/tools/periodic-table/',
        accent: '#475569',
        bg: 'from-[#F8FAFC] via-[#F1F5F9] to-[#EEF2FF]',
        svg: (
            <svg viewBox="0 0 120 72" aria-hidden="true" className="h-[64px] w-[104px] shrink-0">
                <line x1="24" y1="33" x2="96" y2="33" stroke="#1A2B6B" strokeWidth="2.8" />
                <line x1="24" y1="39" x2="96" y2="39" stroke="#1A2B6B" strokeWidth="2.8" />
                <circle cx="24" cy="36" r="13" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
                <circle cx="60" cy="36" r="15" fill="#334155" stroke="#0F172A" strokeWidth="1.8" />
                <circle cx="96" cy="36" r="13" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
                <g textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#FFFFFF">
                    <text x="24" y="40">O</text>
                    <text x="60" y="40.5">C</text>
                    <text x="96" y="40">O</text>
                </g>
                <text x="60" y="64" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">O = C = O · 180°</text>
            </svg>
        ),
    },
    {
        match: /^(nacl|sodium chloride|saline)$/i,
        formula: 'NaCl',
        name: 'Sodium Chloride',
        mass: '58.44 g/mol',
        detail: 'Ionic crystal (Na⁺ + Cl⁻)',
        fact: 'Basis of 0.9% w/v isotonic Normal Saline (NS) used in IV infusions.',
        ctaLabel: 'Open Molarity Calculator',
        ctaHref: '/tools/molarity-calculator/',
        accent: '#059669',
        bg: 'from-[#ECFDF5] via-[#F0FDF4] to-[#EFF6FF]',
        svg: (
            <svg viewBox="0 0 110 72" aria-hidden="true" className="h-[64px] w-[96px] shrink-0">
                <line x1="34" y1="36" x2="74" y2="36" stroke="#10B981" strokeWidth="2.5" strokeDasharray="3 3" />
                <circle cx="34" cy="36" r="15" fill="#6366F1" stroke="#312E81" strokeWidth="1.8" />
                <circle cx="74" cy="36" r="19" fill="#10B981" stroke="#065F46" strokeWidth="1.8" />
                <g textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
                    <text x="34" y="40">Na⁺</text>
                    <text x="74" y="40">Cl⁻</text>
                </g>
                <text x="55" y="65" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#065F46">Ionic Bond</text>
            </svg>
        ),
    },
    {
        match: /^(aspirin|c9h8o4|acetylsalicylic acid)$/i,
        formula: 'C₉H₈O₄',
        name: 'Aspirin (Acetylsalicylic Acid)',
        mass: '180.16 g/mol',
        detail: 'Irreversible COX-1/COX-2 inhibitor',
        fact: 'Classic NSAID & antiplatelet discovered via salicylic acid acetylation.',
        ctaLabel: 'Open Periodic Table',
        ctaHref: '/tools/periodic-table/',
        accent: '#4C6EF5',
        bg: 'from-[#EEF2FF] via-[#F5F3FF] to-[#EFF6FF]',
        svg: (
            <svg viewBox="0 0 110 76" aria-hidden="true" className="h-[68px] w-[96px] shrink-0">
                <polygon points="40,18 58,28 58,48 40,58 22,48 22,28" fill="#DBEAFE" stroke="#1A2B6B" strokeWidth="2.4" />
                <circle cx="40" cy="38" r="10.5" fill="none" stroke="#4C6EF5" strokeWidth="1.8" />
                <line x1="58" y1="28" x2="78" y2="19" stroke="#1A2B6B" strokeWidth="2.2" strokeLinecap="round" />
                <line x1="58" y1="48" x2="78" y2="57" stroke="#1A2B6B" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="78" cy="19" r="6" fill="#EF4444" />
                <circle cx="78" cy="57" r="6" fill="#3B82F6" />
                <text x="78" y="22" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#FFF">O</text>
                <text x="78" y="60" textAnchor="middle" fontSize="6" fontWeight="800" fill="#FFF">Ac</text>
            </svg>
        ),
    },
    {
        match: /^(caffeine|c8h10n4o2)$/i,
        formula: 'C₈H₁₀N₄O₂',
        name: 'Caffeine',
        mass: '194.19 g/mol',
        detail: 'Methylxanthine alkaloid',
        fact: 'Competitive adenosine receptor antagonist — classic CNS stimulant.',
        ctaLabel: 'Open Periodic Table',
        ctaHref: '/tools/periodic-table/',
        accent: '#7C3AED',
        bg: 'from-[#F5F3FF] via-[#EEF2FF] to-[#FCE7F3]',
        svg: (
            <svg viewBox="0 0 116 76" aria-hidden="true" className="h-[68px] w-[100px] shrink-0">
                <polygon points="34,20 52,30 52,50 34,60 16,50 16,30" fill="#EDE9FE" stroke="#4C1D95" strokeWidth="2.3" />
                <polygon points="52,30 72,22 86,40 72,58 52,50" fill="#DDD6FE" stroke="#4C1D95" strokeWidth="2.3" />
                <circle cx="34" cy="20" r="5.5" fill="#7C3AED" />
                <circle cx="16" cy="50" r="5.5" fill="#7C3AED" />
                <circle cx="72" cy="22" r="5.5" fill="#EC4899" />
                <circle cx="72" cy="58" r="5.5" fill="#7C3AED" />
                <g textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#FFF">
                    <text x="34" y="22.5">N</text>
                    <text x="16" y="52.5">N</text>
                    <text x="72" y="24.5">O</text>
                    <text x="72" y="60.5">N</text>
                </g>
            </svg>
        ),
    },
];

export default function Palette({ dismiss }: { dismiss: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const router = useRouter();
    const [rows, setRows] = useState(cached);
    const [failed, setFailed] = useState(false);
    const [paths, setPaths] = useState<unknown>([]);
    const [query, setQuery] = useState('');
    const [active, setActive] = useState(0);
    const trimmed = query.trim();
    const searching = Boolean(trimmed);
    const history = recent(rows ?? [], paths);
    const results = searching ? rank(rows ?? [], query).slice(0, 12) : history;
    const selected = results[active];
    const molecule = searching ? MOLECULES.find(m => m.match.test(trimmed)) : undefined;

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

    return (
        <dialog
            ref={dialog}
            aria-label="Search PharmaCode"
            onCancel={dismiss}
            onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
            className="fixed inset-x-0 top-[8dvh] m-auto mb-0 mt-0 w-[94vw] max-w-xl rounded-2xl border border-[#DDE6FF] bg-white p-0 text-primary shadow-2xl backdrop:bg-[#0F1D5C]/45"
        >
            <div className="flex max-h-[80dvh] flex-col p-3 sm:p-4">
                <div className="flex gap-2">
                    <input
                        role="combobox"
                        aria-label="Search subjects, notes, MCQs, tools and blogs"
                        aria-autocomplete="list"
                        aria-expanded={results.length > 0}
                        aria-controls="pc-results"
                        aria-activedescendant={selected ? `pc-result-${active}` : undefined}
                        placeholder="Course code, topic or tool (try H2O, aspirin, caffeine)"
                        maxLength={100}
                        value={query}
                        className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#C7D2FE] bg-[#F8FAFF] px-3.5 text-sm sm:text-base outline-none focus:border-[#4C6EF5] focus:ring-2 focus:ring-[#4C6EF5]/25"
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
                        }}
                    />
                    <button
                        aria-label="Close search"
                        className="grid size-11 shrink-0 place-items-center rounded-xl text-[#475569] hover:bg-[#F0F4FF] hover:text-primary"
                        onClick={dismiss}
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Status line — hide "0 quick results" when a chemistry Easter egg matches */}
                {!(molecule && results.length === 0) && (
                    <div className="flex min-h-10 items-center justify-between px-1.5 pt-1 text-xs sm:text-sm text-[#50658A]">
                        <span role="status">
                            {failed
                                ? 'Quick search unavailable'
                                : !rows
                                  ? 'Loading…'
                                  : searching
                                    ? `${results.length} quick results`
                                    : history.length
                                      ? 'Recently opened'
                                      : 'Try BP101T, MCQs, SGPA or H2O'}
                        </span>
                        {!searching && history.length > 0 && (
                            <button
                                className="min-h-[36px] px-2 font-semibold text-[#3B5BDB] hover:underline"
                                onClick={() => {
                                    setPaths([]);
                                    setActive(0);
                                    try { localStorage.removeItem(storageKey); } catch { /* optional */ }
                                }}
                            >
                                Clear
                            </button>
                        )}
                    </div>
                )}

                {/* Vibrant Chemistry Easter Egg Card */}
                {molecule && (
                    <div className={`mt-2 mb-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 rounded-2xl border border-[#CBD5E1]/70 bg-gradient-to-br ${molecule.bg} p-4 shadow-xs`}>
                        <div className="flex items-center justify-center rounded-xl bg-white/85 p-2 shadow-2xs ring-1 ring-[#1A2B6B]/5">
                            {molecule.svg}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#1A2B6B] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                                    <Sparkles size={10} aria-hidden="true" />
                                    Chemistry Card
                                </span>
                                <span className="font-mono text-[11px] font-bold" style={{ color: molecule.accent }}>
                                    {molecule.mass}
                                </span>
                            </div>
                            <p className="font-display text-[17px] font-black leading-tight text-[#1A2B6B]">
                                {molecule.formula} · {molecule.name}
                            </p>
                            <p className="text-[12px] font-semibold text-[#334155]">
                                {molecule.detail}
                            </p>
                            <p className="text-[12px] leading-snug text-[#475569]">
                                {molecule.fact}
                            </p>
                            <Link
                                href={molecule.ctaHref}
                                onClick={dismiss}
                                className="mt-1 inline-flex items-center gap-1 text-[12px] font-bold hover:underline"
                                style={{ color: molecule.accent }}
                            >
                                {molecule.ctaLabel} <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                )}

                <ul id="pc-results" role="listbox" aria-label="Quick results" className="space-y-1.5 overflow-y-auto overscroll-contain">
                    {results.map((row, i) => (
                        <li
                            key={row.href}
                            role="option"
                            aria-selected={active === i}
                            id={`pc-result-${i}`}
                            onClick={() => choose(row)}
                            className="min-h-11 cursor-pointer rounded-xl p-3 text-sm font-bold hover:bg-[#F0F4FF] aria-selected:bg-[#E0E8FF]"
                        >
                            <span className="mr-2 text-xs text-[#3B5BDB]">{row.kind} {row.code}</span>
                            {row.title}
                        </li>
                    ))}
                </ul>

                <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#F0F4FF] px-1.5 pt-2.5">
                    <a
                        className="inline-flex min-h-[36px] items-center text-sm font-bold text-[#1A2B6B] underline underline-offset-4 hover:text-[#4C6EF5]"
                        href={`/search/?q=${encodeURIComponent(query)}`}
                    >
                        Open full search
                    </a>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7FA3]">
                        Shortcut:
                        <kbd className="rounded-md border border-[#DDE6FF] bg-[#F8FAFF] px-1.5 py-0.5 font-mono text-[10.5px] font-bold text-[#1A2B6B]">
                            Ctrl + K
                        </kbd>
                    </span>
                </div>
            </div>
        </dialog>
    );
}
