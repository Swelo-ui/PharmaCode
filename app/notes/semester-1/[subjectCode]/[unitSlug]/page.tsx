import type { Metadata } from "next";
import { getUnitAnswer, unitSearchTitle } from "@/lib/unit-answers";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import {
    getAllSem1Units,
    getSem1Unit,
    getSem1UnitsBySubject,
    getSem1UnitPath,
    getSem1PdfUrl,
    getAdjacentSem1Units,
    type NoteBlock,
} from "@/lib/sem1-notes";
import { Sem1PdfReaderClient, Sem1RevisionChecklist } from "@/components/Sem1PdfReaderClient";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getBooksForSubject } from "@/lib/affiliate-books";
import { getSem1McqPath } from "@/lib/sem1-mcqs";
import { UnitPreviewMarquee, type UnitPreviewImage } from "@/components/UnitPreviewMarquee";
import unitPreviewsManifest from "@/lib/sem1-unit-previews.json";
import {
    BookOpen,
    ChevronLeft,
    ChevronRight,
    FileText,
    FlaskConical,
    HelpCircle,
    Layers,
    Clock,
} from "lucide-react";

export async function generateStaticParams() {
    return getAllSem1Units().map((u) => ({
        subjectCode: u.codeSlug,
        unitSlug: u.unitSlug,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: { subjectCode: string; unitSlug: string };
}): Promise<Metadata> {
    const unit = getSem1Unit(params.subjectCode, params.unitSlug);
    if (!unit) return {};

    const path = getSem1UnitPath(unit.codeSlug, unit.unitSlug);
    const title = unitSearchTitle(unit);
    const cover = (unitPreviewsManifest as Record<string, UnitPreviewImage[]>)[`${unit.codeSlug}/${unit.unitSlug}`]?.[0];
    const description = `${unit.code} Unit ${unit.unitNum}: ${unit.unitTitle}. Read online or download the free ${unit.pageCount}-page B.Pharm PDF (PCI NEP 2020, 2026–27).`;

    return {
        title: { absolute: title },
        description,
        keywords: [
            `${unit.code} unit ${unit.unitNum} notes`,
            `${unit.code} unit ${unit.unitNum} pdf`,
            `${unit.unitTitle} notes`,
            `${unit.subjectShortName} unit ${unit.unitNum} B.Pharm`,
            `B.Pharm 1st semester ${unit.code} notes`,
        ],
        alternates: { canonical: absUrl(path) },
        ...buildSocialMetadata({
            title: `${unit.code} Unit ${unit.unitNum} Notes — ${unit.unitTitle} | PharmaCode`,
            description,
            path,
            type: "article",
            imagePath: cover?.src,
            imageSize: cover,
            imageAlt: cover?.alt ?? title,
        }),
    };
}

function isBrokenDiagramFragment(text: string): boolean {
    if (text.includes("→ →") || text.includes("↓ ↓")) return true;
    if (/D\.Pharm\s*\(\d\s+B\.Pharm/i.test(text)) return true;
    return false;
}

function normalizeSectionBlocks(blocks: NoteBlock[]): NoteBlock[] {
    const out: NoteBlock[] = [];
    for (const raw of blocks) {
        if (raw.type === "p") {
            const text = raw.text.trim();
            if (!text || isBrokenDiagramFragment(text)) continue;

            const prev = out[out.length - 1];
            // Merge wrapped PDF lines into one continuous paragraph
            if (prev && prev.type === "p") {
                const prevText = prev.text.trim();
                const endsSentence = /[.!?:]$/.test(prevText);
                const startsLower = /^[a-z(,;)\]]/.test(text);
                const isCalloutStart = /^(note|warning|tip|key takeaway|exam tip|remember|clinical note|safety warning|modern safety warning)/i.test(text);
                const isLabelStart = /^[A-Z][A-Za-z0-9\s/&-]{1,34}:\s+/.test(text);

                if (!isCalloutStart && !isLabelStart && (!endsSentence || startsLower)) {
                    prev.text = `${prevText} ${text}`.replace(/\s+/g, " ");
                    continue;
                }
            }
            out.push({ type: "p", text });
            continue;
        }

        if (raw.type === "ul") {
            const cleanedItems = raw.items.map((x) => x.trim()).filter(Boolean);
            if (!cleanedItems.length) continue;

            // Merge orphaned lowercase continuation word(s) like "• doses." back into previous paragraph
            const prev = out[out.length - 1];
            if (
                prev &&
                prev.type === "p" &&
                !/[.!?:]$/.test(prev.text.trim()) &&
                cleanedItems.length === 1 &&
                /^[a-z]/.test(cleanedItems[0]) &&
                cleanedItems[0].split(" ").length <= 6
            ) {
                prev.text = `${prev.text.trim()} ${cleanedItems[0]}`.replace(/\s+/g, " ");
                continue;
            }
            out.push({ type: "ul", items: cleanedItems });
            continue;
        }

        out.push(raw);
    }
    return out;
}

function renderRichInline(text: string) {
    const colonIdx = text.indexOf(":");
    if (colonIdx > 2 && colonIdx <= 42) {
        const prefix = text.slice(0, colonIdx);
        const rest = text.slice(colonIdx + 1);
        if (!prefix.includes("http") && !prefix.includes("//") && prefix.split(" ").length <= 5) {
            return (
                <>
                    <mark className="rounded bg-[#FEF08A]/75 px-1.5 py-0.5 font-bold text-[#1A2B6B]">
                        {prefix}:
                    </mark>
                    {rest}
                </>
            );
        }
    }
    return text;
}

function renderBlock(block: NoteBlock, idx: number) {
    if (block.type === "h3") {
        return (
            <h3
                key={idx}
                className="mt-5 mb-2 flex items-center gap-2 border-b border-dashed border-[#E6D8A8] pb-1 font-display text-[15px] sm:text-[16px] font-extrabold text-[#1A2B6B] leading-snug"
            >
                <span className="h-2.5 w-2.5 rounded-sm bg-[#F59E0B] shrink-0" aria-hidden="true" />
                {block.text}
            </h3>
        );
    }
    if (block.type === "p") {
        if (isBrokenDiagramFragment(block.text)) return null;
        const isCallout = /^(note|warning|tip|key takeaway|exam tip|remember|clinical note|safety warning|modern safety warning)/i.test(block.text);
        if (isCallout) {
            return (
                <div
                    key={idx}
                    className="my-3.5 rounded-r-xl border-l-4 border-[#D97706] bg-[#FEF9C3]/75 px-4 py-3 font-sans text-[13.5px] sm:text-[14px] text-left sm:text-justify text-[#1E293B] leading-[1.75] break-words shadow-xs"
                >
                    {renderRichInline(block.text)}
                </div>
            );
        }
        return (
            <p
                key={idx}
                className="mb-2.5 font-sans text-[14px] sm:text-[14.5px] text-left sm:text-justify hyphens-auto text-[#1E293B] leading-[1.8] break-words"
            >
                {renderRichInline(block.text)}
            </p>
        );
    }
    if (block.type === "ul") {
        return (
            <ul
                key={idx}
                className="my-3 space-y-1.5 rounded-xl bg-[#FFF8DC]/60 border border-[#F3E2A9] p-3.5 sm:p-4 font-sans text-[13.5px] sm:text-[14px] text-[#1E293B] leading-[1.75]"
            >
                {block.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 break-words text-left sm:text-justify">
                        <span
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]"
                            aria-hidden="true"
                        />
                        <span>{renderRichInline(item)}</span>
                    </li>
                ))}
            </ul>
        );
    }
    if (block.type === "table") {
        return (
            <div key={idx} className="my-4 overflow-x-auto rounded-xl border border-[#D8C994] shadow-sm">
                <table className="w-full min-w-[440px] text-left border-collapse font-sans text-[12.5px] sm:text-[13.5px]">
                    <thead className="bg-[#1A2B6B] text-white">
                        <tr>
                            {block.headers.map((h, i) => (
                                <th key={i} className="px-3.5 py-2.5 font-bold align-top tracking-wide text-[12px] sm:text-[12.5px]">
                                    {h}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EADFB6] bg-[#FFFEFA] text-[#1E293B]">
                        {block.rows.map((row, ri) => (
                            <tr key={ri} className={ri % 2 === 1 ? "bg-[#FEF9E7]" : "bg-[#FFFEFA]"}>
                                {row.map((cell, ci) => (
                                    <td
                                        key={ci}
                                        className={`px-3.5 py-2.5 align-top leading-relaxed ${ci === 0 ? "font-bold text-[#1A2B6B] bg-[#FEF3C7]/45" : ""}`}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        );
    }
    return null;
}

export default function Sem1UnitNotePage({
    params,
}: {
    params: { subjectCode: string; unitSlug: string };
}) {
    const unit = getSem1Unit(params.subjectCode, params.unitSlug);
    if (!unit) notFound();

    const pagePath = getSem1UnitPath(unit.codeSlug, unit.unitSlug);
    const { question, answer } = getUnitAnswer(unit.code, unit.unitNum);
    const pdfPublicUrl = getSem1PdfUrl(unit.pdfPath);
    const unitPreviews: UnitPreviewImage[] =
        (unitPreviewsManifest as Record<string, UnitPreviewImage[]>)[
            `${unit.codeSlug}/${unit.unitSlug}`
        ] ?? [];
    const siblingUnits = getSem1UnitsBySubject(unit.code);
    const { prev, next } = getAdjacentSem1Units(unit);
    const readMinutes = Math.max(4, Math.ceil(unit.wordCount / 180));
    const books = getBooksForSubject(unit.code);

    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
        { name: "Semester 1", href: "/notes/semester-1/" },
        { name: `${unit.code} Unit ${unit.unitNum}`, href: pagePath },
    ];

    const faqs = [
        {
            q: `What topics are covered in ${unit.code} Unit ${unit.unitNum} (${unit.unitTitle})?`,
            a: unit.toc.length > 0
                ? `${unit.code} Unit ${unit.unitNum} covers ${unit.toc.filter(topic => !/^exam practice/i.test(topic)).join(", ")}.`
                : `${unit.code} Unit ${unit.unitNum} (${unit.unitTitle}) covers ${unit.sections.map((s) => s.heading).slice(0, 6).join(", ")} across ${unit.pageCount} formatted PDF pages.`,
        },
        {
            q: `How can I read or download the ${unit.code} Unit ${unit.unitNum} PDF?`,
            a: `Scroll to the Read Online or Download PDF section on this page to preview all ${unit.pageCount} pages right inside PharmaCode or download the ${unit.fileSize} PDF directly with no external Google Drive redirects.`,
        },
        {
            q: `Are important 2, 5, and 10-mark exam questions included?`,
            a: `Yes. This page includes ${unit.examPractice.twoMarks.length} two-mark questions, ${unit.examPractice.fiveMarks.length} five-mark questions, and ${unit.examPractice.tenMarks.length} ten-mark long questions extracted from the ${unit.code} Unit ${unit.unitNum} exam practice guide.`,
        },
    ];

    const digitalDocSchema = {
        "@context": "https://schema.org",
        "@type": ["DigitalDocument", "LearningResource"],
        name: `${unit.code} Unit ${unit.unitNum} Notes: ${unit.unitTitle}`,
        description: `Unit ${unit.unitRoman} study notes PDF for ${unit.subjectName} (${unit.code}), B.Pharm Semester 1 under PCI NEP 2020.`,
        url: absUrl(pagePath),
        encodingFormat: "application/pdf",
        contentUrl: pdfPublicUrl,
        fileSize: unit.fileSize,
        numberOfPages: unit.pageCount,
        inLanguage: "en-IN",
        educationalLevel: "Undergraduate — B.Pharm Semester 1",
        learningResourceType: "Study Notes",
        isAccessibleForFree: true,
        datePublished: "2026-12-30",
        dateModified: "2026-12-30",
        publisher: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode",
            url: absUrl("/"),
        },
    };

    const previewImagesLd = unitPreviews.length
        ? {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: `${unit.code} Unit ${unit.unitNum} PDF Preview Pages`,
              itemListElement: unitPreviews.map((img, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                      "@type": "ImageObject",
                      contentUrl: absUrl(img.src),
                      url: `${absUrl(pagePath)}#pdf-reader-section`,
                      name: img.title,
                      caption: img.caption,
                      encodingFormat: "image/webp",
                      width: img.width,
                      height: img.height,
                      representativeOfPage: i === 0,
                      license: absUrl("/terms/"),
                      acquireLicensePage: absUrl("/terms/"),
                      creditText: "PharmaCode",
                      copyrightNotice: "© PharmaCode (pharmacode.in)",
                      creator: {
                          "@type": "Organization",
                          "@id": absUrl("/#organization"),
                          name: "PharmaCode",
                          url: absUrl("/"),
                      },
                  },
              })),
          }
        : null;

    return (
        <div className="mx-auto w-full max-w-[920px] px-4 sm:px-6 py-7 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: `${unit.code} Unit ${unit.unitNum} Notes: ${unit.unitTitle}`,
                    description: `Complete HTML study notes, exam practice questions, and ${unit.pageCount}-page PDF for ${unit.subjectName} (${unit.code}) Unit ${unit.unitRoman}.`,
                    url: pagePath,
                    imageUrl: unitPreviews[0] ? absUrl(unitPreviews[0].src) : absUrl("/og-image.png"),
                    datePublished: "2026-12-30",
                    dateModified: "2026-12-31",
                })}
            />
            <JsonLd data={faqSchema(faqs)} />
            <JsonLd data={digitalDocSchema} />
            {previewImagesLd && <JsonLd data={previewImagesLd} />}

            <Breadcrumb items={breadcrumbs} />

            {/* Header */}
            <header className="mb-6">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="rounded-md bg-[#1A2B6B] px-2.5 py-0.5 font-mono text-[11.5px] font-bold text-white">
                        {unit.code}
                    </span>
                    <span className="rounded-md bg-[#EEF2FF] px-2.5 py-0.5 font-sans text-[11.5px] font-bold text-[#3730A3]">
                        Semester 1 · Unit {unit.unitNum} ({unit.unitRoman})
                    </span>
                    <span className="rounded-md bg-[#F0FDF4] px-2.5 py-0.5 font-sans text-[11.5px] font-bold text-[#166534]">
                        PCI NEP 2020 · 2026–27
                    </span>
                </div>

                <h1 className="font-display text-[25px] sm:text-[32px] font-black text-[#1A2B6B] leading-tight">
                    {unit.code} Unit {unit.unitNum}: {unit.unitTitle} Notes
                </h1>

                <h2 className="mt-3 font-display text-[17px] font-extrabold text-[#1A2B6B]">{question}</h2>
                <p className="answer-block mt-3 font-sans text-[14.5px] sm:text-[15.5px] text-left text-[#334155] leading-[1.7]">
                    {answer}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[12.5px] font-sans text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                        <FileText size={14} className="text-[#4C6EF5]" aria-hidden="true" />
                        {unit.pageCount} Pages · {unit.fileSize}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} className="text-[#4C6EF5]" aria-hidden="true" />
                        ~{readMinutes} min read
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <BookOpen size={14} className="text-[#4C6EF5]" aria-hidden="true" />
                        {unit.wordCount.toLocaleString()} words
                    </span>
                    <a
                        href="#pdf-reader-section"
                        className="inline-flex items-center gap-1 rounded-full bg-[#FCE7F3] border border-[#F472B6] px-3 py-0.5 font-sans text-[11.5px] font-bold text-[#9D174D] shadow-xs hover:bg-[#FBCFE8] transition-colors"
                    >
                        Scroll down for PDF ↓
                    </a>
                </div>
            </header>

            {/* Subject Unit Switcher */}
            <nav
                aria-label={`${unit.code} units`}
                className="mb-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-3.5"
            >
                <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-sans text-[12px] font-bold text-[#50658A] mr-0.5 whitespace-nowrap">
                        <Layers size={14} aria-hidden="true" />
                        {unit.code} Units:
                    </span>
                    {siblingUnits.map((su) => {
                        const active = su.unitNum === unit.unitNum;
                        return (
                            <Link
                                key={su.unitSlug}
                                href={getSem1UnitPath(su.codeSlug, su.unitSlug)}
                                className={`min-h-[44px] inline-flex items-center rounded-lg px-3 py-1.5 font-sans text-[12px] font-bold transition-colors whitespace-nowrap ${
                                    active
                                        ? "bg-[#1A2B6B] text-white"
                                        : "bg-white border border-[#CBD5E1] text-[#334155] hover:border-[#4C6EF5] hover:text-[#1A2B6B]"
                                }`}
                            >
                                Unit {su.unitNum}
                            </Link>
                        );
                    })}
                </div>
                <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#E2E8F0] sm:pt-0 sm:border-t-0 sm:ml-auto">
                    <Link
                        href={getSem1McqPath(unit.codeSlug)}
                        className="inline-flex min-h-[44px] items-center rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 font-sans text-[12px] font-bold text-[#1A2B6B] hover:bg-[#DBEAFE] transition-colors whitespace-nowrap"
                    >
                        Practice {unit.code} MCQs →
                    </Link>
                    <Link
                        href={`/syllabus/semester-1/${unit.syllabusSlug}/`}
                        className="font-sans text-[12px] font-semibold text-[#2F4AC7] hover:underline whitespace-nowrap"
                    >
                        View Syllabus →
                    </Link>
                </div>
            </nav>

            {/* Scrolling Unit PDF Preview Belt (click any page -> scroll to PDF reader) */}
            {unitPreviews.length > 0 && (
                <UnitPreviewMarquee
                    code={unit.code}
                    unitNum={unit.unitNum}
                    totalPages={unit.pageCount}
                    images={unitPreviews}
                />
            )}

            {/* Table of Contents */}
            {unit.sections.length > 0 && (
                <aside className="mb-8 rounded-[16px] border border-[#E2E8F0] bg-white p-4 sm:p-5">
                    <h2 className="font-display text-[15px] font-extrabold text-[#1A2B6B] uppercase tracking-wide mb-3">
                        Quick Topic Index ({unit.sections.length} Sections)
                    </h2>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 font-sans text-[13px] text-[#334155] list-decimal list-inside">
                        {unit.sections.map((sec, idx) => (
                            <li key={idx} className="truncate">
                                <a
                                    href={`#sec-${idx + 1}`}
                                    className="text-[#1E3A8A] hover:underline"
                                >
                                    {sec.heading}
                                </a>
                            </li>
                        ))}
                        {(unit.examPractice.twoMarks.length > 0 ||
                            unit.examPractice.fiveMarks.length > 0 ||
                            unit.examPractice.tenMarks.length > 0) && (
                            <li>
                                <a href="#exam-practice" className="text-[#1E3A8A] font-semibold hover:underline">
                                    Important Exam Questions (2, 5 &amp; 10 Marks)
                                </a>
                            </li>
                        )}
                    </ol>
                </aside>
            )}

            {/* Full Readable HTML Study Notes — warm notebook paper aesthetic */}
            <article className="space-y-4">
                {unit.sections.map((sec, idx) => {
                    const normalized = normalizeSectionBlocks(sec.blocks);
                    return (
                        <section
                            key={idx}
                            id={`sec-${idx + 1}`}
                            className="rounded-[14px] border border-[#EBDFA8] border-l-4 border-l-[#F59E0B] bg-[#FFFDF2] p-4 sm:p-6 shadow-sm scroll-mt-24"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(to bottom, transparent, transparent 27px, rgba(217, 165, 52, 0.09) 28px)",
                            }}
                        >
                            <div className="flex items-center justify-between gap-3 border-b border-[#E8D9A0] pb-2.5 mb-3.5">
                                <div className="flex items-center gap-3 min-w-0">
                                    <span className="shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-[#1A2B6B] font-mono text-[12px] font-bold text-white shadow-sm">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <h2 className="font-display text-[17.5px] sm:text-[20px] font-black text-[#1A2B6B] leading-snug">
                                        {sec.heading}
                                    </h2>
                                </div>
                                <span className="shrink-0 rounded-md bg-[#FEF3C7] border border-[#F3D98B] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#78350F]">
                                    p. {sec.pageNum}
                                </span>
                            </div>
                            {normalized.map((block, bIdx) => renderBlock(block, bIdx))}
                        </section>
                    );
                })}
            </article>

            {/* Exam Practice Section */}
            {(unit.examPractice.twoMarks.length > 0 ||
                unit.examPractice.fiveMarks.length > 0 ||
                unit.examPractice.tenMarks.length > 0) && (
                <section
                    id="exam-practice"
                    className="mt-8 rounded-[18px] border border-[#DBEAFE] bg-white p-5 sm:p-6 shadow-sm scroll-mt-24"
                >
                    <h2 className="flex items-center gap-2 font-display text-[20px] sm:text-[23px] font-black text-[#1A2B6B] mb-2">
                        <HelpCircle size={20} className="text-[#4C6EF5]" aria-hidden="true" />
                        {unit.code} Unit {unit.unitNum} Important Exam Questions
                    </h2>
                    <p className="font-sans text-[13.5px] text-[#475569] mb-5">
                        Practice these university-style 2-mark, 5-mark, and 10-mark questions after revising the notes above.
                    </p>

                    {unit.examPractice.twoMarks.length > 0 && (
                        <div className="mb-6">
                            <Sem1RevisionChecklist
                                storageKey={`${unit.codeSlug}-${unit.unitSlug}-2m`}
                                items={unit.examPractice.twoMarks}
                            />
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {unit.examPractice.fiveMarks.length > 0 && (
                            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                                <h3 className="font-display text-[15px] font-extrabold text-[#1A2B6B] mb-2.5">
                                    5 Marks (Short Answer Questions)
                                </h3>
                                <ol className="list-decimal list-inside space-y-2 font-sans text-[13px] text-[#334155] leading-relaxed">
                                    {unit.examPractice.fiveMarks.map((q, i) => (
                                        <li key={i}>{q}</li>
                                    ))}
                                </ol>
                            </div>
                        )}

                        {unit.examPractice.tenMarks.length > 0 && (
                            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                                <h3 className="font-display text-[15px] font-extrabold text-[#1A2B6B] mb-2.5">
                                    10 Marks (Long Answer Questions)
                                </h3>
                                <ol className="list-decimal list-inside space-y-2 font-sans text-[13px] text-[#334155] leading-relaxed">
                                    {unit.examPractice.tenMarks.map((q, i) => (
                                        <li key={i}>{q}</li>
                                    ))}
                                </ol>
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Embedded In-Page PDF Reader & Direct Download */}
            <div className="mt-8">
                <Sem1PdfReaderClient
                    key={unit.pdfPath}
                    code={unit.code}
                    unitNum={unit.unitNum}
                    unitTitle={unit.unitTitle}
                    pdfPath={pdfPublicUrl}
                    fileSize={unit.fileSize}
                    pageCount={unit.pageCount}
                    toc={unit.toc}
                />
            </div>

            {/* Practical Manual Callout */}
            {unit.practicalHref && unit.practicalCode && (
                <div className="mt-6 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                        <FlaskConical size={18} className="shrink-0 mt-0.5 text-[#166534]" aria-hidden="true" />
                        <p className="font-sans text-[13px] text-[#14532D] leading-relaxed">
                            <strong>Need the Lab Manual too?</strong> View the free printable{" "}
                            <span className="font-mono font-bold">{unit.practicalCode}</span> Practical File PDF with experiments and viva questions.
                        </p>
                    </div>
                    <Link
                        href={unit.practicalHref}
                        className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#166534] px-4 py-2 font-sans text-[12.5px] font-bold text-white hover:bg-[#14532D] transition-colors"
                    >
                        Open {unit.practicalCode} PDF
                    </Link>
                </div>
            )}

            {/* Prev / Next Unit Navigation */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {prev ? (
                    <Link
                        href={getSem1UnitPath(prev.codeSlug, prev.unitSlug)}
                        className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 hover:border-[#4C6EF5] transition-colors"
                    >
                        <ChevronLeft size={18} className="shrink-0 text-[#4C6EF5]" aria-hidden="true" />
                        <div className="min-w-0">
                            <div className="font-sans text-[11px] font-semibold text-[#64748B]">Previous Unit</div>
                            <div className="font-display text-[13.5px] font-bold text-[#1A2B6B] truncate">
                                {prev.code} Unit {prev.unitNum}: {prev.unitTitle}
                            </div>
                        </div>
                    </Link>
                ) : (
                    <Link
                        href="/notes/semester-1/"
                        className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 hover:border-[#4C6EF5] transition-colors"
                    >
                        <ChevronLeft size={18} className="shrink-0 text-[#4C6EF5]" aria-hidden="true" />
                        <div className="font-display text-[13.5px] font-bold text-[#1A2B6B]">
                            All Semester 1 Notes
                        </div>
                    </Link>
                )}

                {next ? (
                    <Link
                        href={getSem1UnitPath(next.codeSlug, next.unitSlug)}
                        className="flex items-center justify-end gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 text-right hover:border-[#4C6EF5] transition-colors"
                    >
                        <div className="min-w-0">
                            <div className="font-sans text-[11px] font-semibold text-[#64748B]">Next Unit</div>
                            <div className="font-display text-[13.5px] font-bold text-[#1A2B6B] truncate">
                                {next.code} Unit {next.unitNum}: {next.unitTitle}
                            </div>
                        </div>
                        <ChevronRight size={18} className="shrink-0 text-[#4C6EF5]" aria-hidden="true" />
                    </Link>
                ) : (
                    <Link
                        href="/notes/semester-1/"
                        className="flex items-center justify-end gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-4 text-right hover:border-[#4C6EF5] transition-colors"
                    >
                        <div className="font-display text-[13.5px] font-bold text-[#1A2B6B]">
                            Back to Semester 1 Hub
                        </div>
                        <ChevronRight size={18} className="shrink-0 text-[#4C6EF5]" aria-hidden="true" />
                    </Link>
                )}
            </div>

            {/* FAQs */}
            <section className="mt-8 rounded-[18px] border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[20px] font-black text-[#1A2B6B] mb-3">
                    {unit.code} Unit {unit.unitNum} — Frequently Asked Questions
                </h2>
                <div className="divide-y divide-[#E2E8F0]">
                    {faqs.map((f) => (
                        <div key={f.q} className="py-3.5 first:pt-0 last:pb-0">
                            <h3 className="font-display text-[14.5px] font-bold text-[#1A2B6B]">{f.q}</h3>
                            <p className="faq-answer mt-1 font-sans text-[13px] text-[#475569] leading-[1.7]">{f.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Editorial Attribution */}
            <p className="mt-5 font-sans text-[12px] text-[#64748B]">
                Published by{" "}
                <Link href="/about/#editorial-process" className="font-semibold text-[#1A2B6B] hover:underline">
                    PharmaCode
                </Link>{" "}
                · Syllabus reference:{" "}
                <cite>
                    <a
                        href="https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#1A2B6B]"
                    >
                        PCI NEP 2020 B.Pharm Curriculum
                    </a>
                </cite>{" "}
                · Published <time dateTime="2026-12-30">30 December 2026</time>. Updated <time dateTime="2026-12-31">31 December 2026</time>.
            </p>

            {books.length > 0 && (
                <RecommendedBooks
                    books={books.slice(0, 4)}
                    title={`Recommended Textbooks for ${unit.code}`}
                    subtitle={`Standard reference books for ${unit.subjectShortName}.`}
                />
            )}
        </div>
    );
}
