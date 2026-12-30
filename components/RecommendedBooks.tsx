// components/RecommendedBooks.tsx
import { BookOpen, Calculator, ExternalLink, NotebookPen, Shirt } from "lucide-react";
import type { AffiliateBook } from "@/lib/affiliate-books";

interface RecommendedBooksProps {
    books: readonly AffiliateBook[];
    title?: string;
    subtitle?: string;
}

function BookCoverVisual({ book }: { book: AffiliateBook }) {
    if (book.coverType !== "book") {
        const Icon =
            book.coverType === "labcoat"
                ? Shirt
                : book.coverType === "calculator"
                  ? Calculator
                  : NotebookPen;

        const isLightBg = book.coverType === "labcoat";

        return (
            <div
                className="relative flex h-[142px] w-[104px] shrink-0 flex-col items-center justify-between overflow-hidden rounded-[10px] p-2.5 shadow-[0_8px_18px_-6px_rgba(15,23,42,0.32)] ring-1 ring-black/10 transition-transform duration-200 group-hover:-translate-y-0.5"
                style={{
                    background: `linear-gradient(145deg, ${book.coverFrom} 0%, ${book.coverTo} 100%)`,
                }}
            >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25" />
                <span
                    className="relative z-10 self-start rounded px-1.5 py-0.5 font-mono text-[8.5px] font-bold uppercase tracking-wider"
                    style={{
                        background: isLightBg ? "#1A2B6B" : `${book.coverAccent}26`,
                        color: isLightBg ? "#FFFFFF" : book.coverAccent,
                    }}
                >
                    Essential
                </span>
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 shadow-inner">
                    <Icon
                        size={26}
                        strokeWidth={2}
                        style={{ color: isLightBg ? "#1A2B6B" : book.coverTo }}
                        aria-hidden="true"
                    />
                </div>
                <p
                    className={`relative z-10 text-center font-display text-[10px] font-extrabold leading-tight line-clamp-2 ${
                        isLightBg ? "text-[#0F172A]" : "text-white"
                    }`}
                >
                    {book.coverShortTitle}
                </p>
            </div>
        );
    }

    // Authentic 3D hardcover textbook cover mockup
    return (
        <div
            className="relative flex h-[142px] w-[104px] shrink-0 flex-col justify-between overflow-hidden rounded-r-[8px] rounded-l-[3px] p-2.5 text-white shadow-[0_10px_20px_-6px_rgba(15,23,42,0.45)] ring-1 ring-black/15 transition-transform duration-200 group-hover:-translate-y-0.5"
            style={{
                background: `linear-gradient(155deg, ${book.coverFrom} 0%, ${book.coverTo} 100%)`,
            }}
        >
            {/* Spine crease & subtle light reflection */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[9px] bg-gradient-to-r from-black/45 via-black/15 to-white/15"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-black/25"
            />

            {/* Top accent bar */}
            <div className="relative z-10 pl-1.5">
                <div
                    className="mb-1.5 h-[3px] w-7 rounded-full"
                    style={{ background: book.coverAccent }}
                />
                <p className="font-display text-[10.5px] font-black leading-[1.2] tracking-tight text-white drop-shadow-sm line-clamp-4">
                    {book.coverShortTitle}
                </p>
            </div>

            {/* Bottom edition & brand strip */}
            <div className="relative z-10 border-t border-white/20 pl-1.5 pt-1.5">
                <p
                    className="truncate font-sans text-[8.5px] font-bold uppercase tracking-wider"
                    style={{ color: book.coverAccent }}
                >
                    {book.coverSubtitle}
                </p>
                <p className="truncate font-mono text-[7.5px] text-white/75">
                    TEXTBOOK
                </p>
            </div>
        </div>
    );
}

export function RecommendedBooks({
    books,
    title = "Recommended Textbooks & Reference Books",
    subtitle = "Trusted standard books aligned with the PCI NEP 2020 B.Pharm syllabus.",
}: RecommendedBooksProps) {
    if (!books.length) return null;

    return (
        <section
            aria-labelledby="recommended-books-heading"
            className="my-8 rounded-[16px] border border-[#DDE6FF] bg-[#F0F4FF] p-5 sm:p-6"
        >
            <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <p className="mb-1 inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.06em] text-[#4C6EF5]">
                        <BookOpen size={14} strokeWidth={2.5} aria-hidden="true" />
                        Standard Reference Shelf
                    </p>
                    <h2
                        id="recommended-books-heading"
                        className="font-display text-[19px] sm:text-[22px] font-black text-[#1A2B6B] leading-tight"
                    >
                        {title}
                    </h2>
                    <p className="mt-1 font-sans text-[13px] text-[#6B7FA3]">
                        {subtitle}
                    </p>
                </div>
            </div>

            <div
                className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
                    books.length >= 6 ? "lg:grid-cols-3" : ""
                }`}
            >
                {books.map((book) => (
                    <article
                        key={book.id}
                        className="group flex flex-col justify-between gap-3.5 rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs transition-all hover:border-[#4C6EF5] hover:shadow-md"
                    >
                        <div className="flex items-start gap-3.5">
                            <a
                                href={book.url}
                                target="_blank"
                                rel="sponsored noopener noreferrer"
                                aria-label={`View ${book.title} on Amazon`}
                                className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C6EF5] rounded-[8px]"
                            >
                                <BookCoverVisual book={book} />
                            </a>

                            <div className="min-w-0 flex-1">
                                <span className="mb-1.5 inline-block rounded-md bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#4C6EF5]">
                                    {book.badge}
                                </span>
                                <h3 className="font-display text-[14.5px] font-extrabold leading-snug text-[#1A2B6B] group-hover:text-[#4C6EF5] transition-colors">
                                    <a
                                        href={book.url}
                                        target="_blank"
                                        rel="sponsored noopener noreferrer"
                                        className="hover:underline"
                                    >
                                        {book.title}
                                    </a>
                                </h3>
                                <p className="mt-0.5 font-sans text-[11.5px] font-semibold text-[#475569] line-clamp-2">
                                    {book.author}
                                </p>
                                <p className="mt-1.5 font-sans text-[12px] leading-relaxed text-[#6B7FA3] line-clamp-3">
                                    {book.editionNote}
                                </p>
                            </div>
                        </div>

                        <a
                            href={book.url}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#1A2B6B] px-4 py-2.5 font-sans text-[13px] font-bold text-white transition-colors hover:bg-[#4C6EF5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C6EF5]"
                            aria-label={`Check price of ${book.title} on Amazon`}
                        >
                            <span>Check Price on Amazon</span>
                            <ExternalLink size={14} strokeWidth={2.5} aria-hidden="true" />
                        </a>
                    </article>
                ))}
            </div>

            <p className="mt-4 font-sans text-[11px] leading-relaxed text-[#6B7FA3]">
                Disclosure: As an Amazon Associate, I earn from qualifying purchases. Always verify the latest edition on Amazon before ordering.
            </p>
        </section>
    );
}
