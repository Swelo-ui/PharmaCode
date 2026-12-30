// components/RecommendedBooks.tsx
import { useId } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import type { AffiliateBook } from "@/lib/affiliate-books";

interface RecommendedBooksProps {
    books: readonly AffiliateBook[];
    title?: string;
    subtitle?: string;
    /** Optional AEO direct-answer summary (~40–55 words) tailored to the page topic. */
    answerSummary?: string;
}

export function RecommendedBooks({
    books,
    title = "Recommended Textbooks & Reference Books",
    subtitle = "Standard reference books aligned with the PCI NEP 2020 B.Pharm syllabus.",
    answerSummary,
}: RecommendedBooksProps) {
    const headingId = useId();
    if (!books.length) return null;

    const topTitles = books
        .slice(0, 3)
        .map((b) => b.title.replace(/\s*\([^)]*\)/g, "").trim());
    const defaultAnswer = `Students preparing from these references can start with ${topTitles.join(", ")}. Each title is selected to match core topics, practical procedures, and exam concepts prescribed in the Pharmacy Council of India (PCI) NEP 2020 curriculum. Check the publisher edition before purchasing.`;

    const bookListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: title,
        numberOfItems: books.length,
        itemListElement: books.map((book, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
                "@type": "Book",
                name: book.title,
                author: {
                    "@type": "Person",
                    name: book.author,
                },
                description: book.editionNote,
                image: book.imageUrl,
                url: book.url,
            },
        })),
    };

    return (
        <section
            aria-labelledby={headingId}
            className="my-8 border-t border-[#DCE4F5] pt-6 text-left hyphens-none"
        >
            <JsonLd data={bookListSchema} />

            {/* Clean flat header — zero nested box on mobile */}
            <header className="mb-5 space-y-2 text-left">
                <p className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.06em] text-[#4C6EF5]">
                    <BookOpen size={14} strokeWidth={2.5} aria-hidden="true" />
                    Standard Reference Shelf
                </p>
                <h2
                    id={headingId}
                    className="font-display text-[20px] sm:text-[23px] font-black leading-snug text-[#1A2B6B] text-left break-words"
                >
                    {title}
                </h2>
                <p className="font-sans text-[13.5px] leading-relaxed text-[#475569] text-left break-words">
                    {subtitle}
                </p>

                {/* AEO direct-answer block + GEO citation */}
                <p className="answer-block pt-1 font-sans text-[13px] sm:text-[13.5px] leading-[1.65] text-[#334155] text-left break-words hyphens-none">
                    {answerSummary || defaultAnswer}{" "}
                    <cite className="not-italic text-[#64748B]">
                        (Source:{" "}
                        <a
                            href="https://pci.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#2563EB] hover:underline"
                        >
                            pci.gov.in
                        </a>
                        )
                    </cite>
                </p>
            </header>

            {/* Mobile: borderless hairline-separated list (no inner boxes, max reading width)
                Tablet/Desktop: clean 2-col or 3-col cards */}
            <div
                className={`divide-y divide-[#E2E8F0] sm:divide-y-0 sm:grid sm:grid-cols-2 sm:gap-4 ${
                    books.length >= 6 ? "lg:grid-cols-3" : ""
                }`}
            >
                {books.map((book) => (
                    <article
                        key={book.id}
                        className="group flex flex-col justify-between gap-3 py-4 first:pt-1 last:pb-2 text-left sm:rounded-[14px] sm:border sm:border-[#E2E8F0] sm:bg-white sm:p-4 sm:transition-all sm:hover:border-[#4C6EF5] sm:hover:shadow-md"
                    >
                        <div className="flex items-start gap-3.5 sm:gap-4">
                            {/* Clean cover — zero nested frame/border box */}
                            <a
                                href={book.url}
                                target="_blank"
                                rel="sponsored noopener noreferrer"
                                aria-label={`View ${book.title} on Amazon`}
                                className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C6EF5] rounded-[4px]"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={book.imageUrl}
                                    alt={`${book.title} by ${book.author} cover`}
                                    width={84}
                                    height={118}
                                    loading="lazy"
                                    decoding="async"
                                    referrerPolicy="no-referrer"
                                    className="h-[112px] w-[78px] sm:h-[128px] sm:w-[90px] object-contain rounded-[4px] bg-white shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5"
                                />
                            </a>

                            <div className="min-w-0 flex-1 text-left hyphens-none">
                                <span className="mb-1.5 inline-block rounded-md bg-[#EEF2FF] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#3B5BDB]">
                                    {book.badge}
                                </span>
                                <h3 className="font-display text-[15px] font-extrabold leading-[1.35] text-[#1A2B6B] text-left break-words group-hover:text-[#4C6EF5] transition-colors">
                                    <a
                                        href={book.url}
                                        target="_blank"
                                        rel="sponsored noopener noreferrer"
                                        className="hover:underline"
                                    >
                                        {book.title}
                                    </a>
                                </h3>
                                <p className="mt-1 font-sans text-[12px] font-semibold leading-snug text-[#475569] text-left break-words">
                                    {book.author}
                                </p>
                                <p className="mt-1.5 font-sans text-[12.5px] leading-[1.55] text-[#64748B] text-left break-words">
                                    {book.editionNote}
                                </p>
                            </div>
                        </div>

                        <a
                            href={book.url}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#1A2B6B] px-4 py-2.5 font-sans text-[13px] font-bold text-white transition-colors hover:bg-[#4C6EF5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C6EF5]"
                            aria-label={`Check latest price of ${book.title} on Amazon`}
                        >
                            <span>Check Price on Amazon</span>
                            <ExternalLink size={14} strokeWidth={2.5} aria-hidden="true" />
                        </a>
                    </article>
                ))}
            </div>

            <p className="mt-4 border-t border-[#E2E8F0] pt-3 font-sans text-[11.5px] leading-relaxed text-[#64748B] text-left hyphens-none">
                <strong>Affiliate Disclosure:</strong> As an Amazon Associate, I earn from qualifying purchases. Prices and editions may change—always verify the latest edition on Amazon before ordering.
            </p>
        </section>
    );
}
