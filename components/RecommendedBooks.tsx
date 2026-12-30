// components/RecommendedBooks.tsx
import { BookOpen, ExternalLink } from "lucide-react";
import type { AffiliateBook } from "@/lib/affiliate-books";

interface RecommendedBooksProps {
    books: readonly AffiliateBook[];
    title?: string;
    subtitle?: string;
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
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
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
                className={`grid grid-cols-1 gap-3.5 sm:grid-cols-2 ${
                    books.length >= 6 ? "lg:grid-cols-3" : ""
                }`}
            >
                {books.map((book) => (
                    <article
                        key={book.id}
                        className="flex flex-col justify-between gap-3 rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs transition-colors hover:border-[#4C6EF5]"
                    >
                        <div>
                            <span className="mb-2 inline-block rounded-md bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#4C6EF5]">
                                {book.badge}
                            </span>
                            <h3 className="font-display text-[15px] font-extrabold leading-snug text-[#1A2B6B]">
                                {book.title}
                            </h3>
                            <p className="mt-0.5 font-sans text-[12px] font-semibold text-[#475569]">
                                {book.author}
                            </p>
                            <p className="mt-1.5 font-sans text-[12.5px] leading-relaxed text-[#6B7FA3]">
                                {book.editionNote}
                            </p>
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

            <p className="mt-3.5 font-sans text-[11px] leading-relaxed text-[#6B7FA3]">
                Disclosure: As an Amazon Associate, I earn from qualifying purchases. Always verify the latest edition on Amazon before ordering.
            </p>
        </section>
    );
}
