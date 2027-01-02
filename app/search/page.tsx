import { SearchLab } from './SearchLab';
import { GUIDES } from './guides';
import { index } from './catalog-data';
import { rank } from './match';
import Link from "next/link";
import type { Metadata } from "next";
import { Search, ArrowRight } from "lucide-react";
import { SEMESTERS } from "@/lib/syllabus";
import { absUrl, playStoreUrl } from "@/lib/site";
import { Breadcrumb } from "@/components/Breadcrumb";
import { GooglePlayIcon } from "@/components/GooglePlayIcon";

export const metadata: Metadata = {
    title: "Search B.Pharm Syllabus, Subjects & Notes",
    description:
        "Search across all 8 semesters of B.Pharm PCI NEP 2020 subjects, course codes (BP101T–BP810RP), unit topics, and career guides on PharmaCode.",
    alternates: { canonical: absUrl("/search/") },
    robots: { index: false, follow: true },
};

export default function SearchPage({
    searchParams,
}: {
    searchParams?: { q?: string };
}) {
    const rawQuery = typeof searchParams?.q === 'string' ? searchParams.q.trim().slice(0, 100) : '';
    const results = rank(index, rawQuery);

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
            <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Search", href: "/search/" }]} />

            <header className="mt-4 mb-8">
                <h1 className="font-display text-[26px] sm:text-[34px] font-black text-primary tracking-tight mb-2">
                    Search B.Pharm Syllabus &amp; Notes
                </h1>
                <p className="font-sans text-[14px] text-[#6B7FA3]">
                    Search by subject name, course code (e.g. <code className="font-mono text-primary">BP101T</code>,{" "}
                    <code className="font-mono text-primary">BP604T</code>), unit topic, notes, MCQs, tools or blog posts.
                </p>

                <form action="/search/" method="get" className="mt-5 flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="site-search-input" className="sr-only">
                        Search PharmaCode
                    </label>
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7FA3] pointer-events-none"
                        />
                        <input
                            id="site-search-input"
                            type="search"
                            name="q"
                            key={rawQuery}
                            maxLength={100}
                            defaultValue={rawQuery}
                            placeholder="Subject, code (BP101T) or topic"
                            className="w-full min-h-[44px] rounded-[12px] border border-[#DDE8FF] bg-white pl-10 pr-4 py-2.5 font-sans text-[14px] text-primary placeholder:text-[#6B7FA3]/70 focus:border-[#4C6EF5] focus:outline-none focus:ring-2 focus:ring-[#4C6EF5]/20"
                        />
                    </div>
                    <button
                        type="submit"
                        className="min-h-[44px] rounded-[12px] bg-[#1A2B6B] px-6 py-2.5 font-display text-[14px] font-extrabold text-white transition-colors hover:bg-[#4C6EF5]"
                    >
                        Search
                    </button>
                </form>
            </header>

            {rawQuery ? (
                <section>
                    <h2 className="font-display text-lg font-bold text-primary mb-3 [overflow-wrap:anywhere]">{results.length} results for “<bdi>{rawQuery}</bdi>”</h2>
                    {!results.length && (
                        <div
                            data-search-empty-state="true"
                            className="my-4 grid items-center gap-3 rounded-[24px] border border-[#C7D7FE] bg-gradient-to-br from-[#F0F4FF] via-white to-[#EEF2FF] px-4 py-6 text-center sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-8 sm:text-left"
                        >
                            <SearchLab />
                            <div className="min-w-0">
                                <h3 className="font-display text-[22px] font-black leading-tight text-primary sm:text-[26px]">
                                    We couldn’t find a match
                                </h3>
                                <p className="mt-2 text-center text-sm leading-relaxed text-[#50658A] sm:text-left">
                                    Check the spelling or try a course code or subject name.
                                </p>
                                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                    <Link href="/search/?q=BP101T" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E8EFFF] px-4 font-mono text-sm font-bold text-[#2948B9] hover:underline">
                                        <Search aria-hidden="true" size={15} /> BP101T
                                    </Link>
                                    <Link href="/search/?q=Pharmacology" className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E8EFFF] px-4 text-sm font-bold text-[#2948B9] hover:underline">
                                        <Search aria-hidden="true" size={15} /> Pharmacology
                                    </Link>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-[#DDE8FF] pt-5 sm:col-span-2 sm:justify-start">
                                <Link
                                    href="/syllabus/"
                                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#C7D7FE] bg-white px-4 py-2 font-display text-[13px] font-bold text-[#1A2B6B] transition-colors hover:border-[#4C6EF5] hover:bg-[#F0F4FF]"
                                >
                                    Browse Sem 1–8 Syllabus
                                </Link>
                                <Link
                                    href="/notes/"
                                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#C7D7FE] bg-white px-4 py-2 font-display text-[13px] font-bold text-[#1A2B6B] transition-colors hover:border-[#4C6EF5] hover:bg-[#F0F4FF]"
                                >
                                    Free Notes
                                </Link>
                                <a
                                    href={playStoreUrl("search_empty")}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F1D5C] px-4 py-2 font-display text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-[#1A2B6B]"
                                >
                                    <GooglePlayIcon className="w-4 h-4 shrink-0" />
                                    Ask AI on PharmaCode App
                                </a>
                            </div>
                        </div>
                    )}
                    <div className="grid gap-3 sm:grid-cols-2">
                        {results.map(row => (
                            <Link prefetch={false} key={row.href} href={row.href} className="rounded-xl border border-[#DDE8FF] bg-white p-4 text-primary hover:border-secondary">
                                <span className="block text-xs text-[#3B5BDB] font-bold">{row.kind} {row.code}</span>
                                <strong>{row.title}</strong>
                            </Link>
                        ))}
                    </div>
                </section>
            ) : (
                <section>
                    <h2 className="font-display text-[18px] font-extrabold text-primary mb-3">
                        Popular B.Pharm Semesters &amp; Guides
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                        {SEMESTERS.map((sem) => (
                            <Link
                                key={sem.num}
                                href={`/syllabus/semester-${sem.num}/`}
                                className="rounded-[14px] border border-[#DDE8FF] bg-white p-4 text-center transition-all hover:border-[#4C6EF5]"
                            >
                                <div className="font-display text-[15px] font-extrabold text-primary">
                                    Semester {sem.num}
                                </div>
                                <div className="font-sans text-[12px] text-[#6B7FA3] mt-0.5">
                                    {sem.subjects.length} Subjects · {sem.credits} Cr
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {GUIDES.map((g) => (
                            <Link
                                key={g.href}
                                href={g.href}
                                className="flex items-center justify-between gap-3 rounded-[14px] border border-[#DDE8FF] bg-white p-4 transition-all hover:border-[#4C6EF5]"
                            >
                                <div>
                                    <div className="font-display text-[15px] font-extrabold text-primary">{g.title}</div>
                                    <p className="font-sans text-[12px] text-[#6B7FA3] mt-0.5">{g.description}</p>
                                </div>
                                <ArrowRight size={16} className="shrink-0 text-[#4C6EF5]" />
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
