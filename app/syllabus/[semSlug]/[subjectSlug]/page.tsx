// app/syllabus/[semSlug]/[subjectSlug]/page.tsx
import { getSubjectNotesCopy } from "@/lib/subject-notes-copy";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
    getSemesterBySlug,
    getSubjectBySlug,
    getAllSemesters,
    type SubjectUnit,
} from "@/lib/syllabus";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { NotesPreviewSection } from "@/components/NotesPreviewSection";
import { BP101TUnit1Notes } from "@/components/BP101TUnit1Notes";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getBooksForSubject, resolveReferenceAffiliateLink } from "@/lib/affiliate-books";
import { getSubjectPreview } from "@/lib/sem2-previews";
import { getSem1UnitsBySubject, getSem1UnitPath } from "@/lib/sem1-notes";
import { getSem1McqPath } from "@/lib/sem1-mcqs";
import { getSem2UnitsBySubject, getSem2UnitPath } from "@/lib/sem2-notes";
import { getSem2McqPath } from "@/lib/sem2-mcqs";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Star,
    Link2,
    ClipboardList,
    BookOpen,
    ExternalLink,
    Target,
    Smartphone,
} from "lucide-react";
import type { Metadata } from "next";

/* ── Static params ─────────────────────────────────── */
export async function generateStaticParams() {
    const pairs: { semSlug: string; subjectSlug: string }[] = [];
    for (const sem of getAllSemesters())
        for (const sub of sem.subjects)
            pairs.push({ semSlug: `semester-${sem.num}`, subjectSlug: sub.slug });
    return pairs;
}

function truncateAtWord(text: string, maxLen: number): string {
    if (text.length <= maxLen) return text;
    const cut = text.slice(0, maxLen - 1);
    const lastSpace = cut.lastIndexOf(" ");
    return `${(lastSpace > 8 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function buildSubjectSeoTitle(code: string, name: string, semNum: number): string {
    const withSem = `${code} ${name} Syllabus (Sem ${semNum})`;
    if (withSem.length <= 54) return withSem;
    const plain = `${code} ${name} Syllabus`;
    if (plain.length <= 58) return plain;
    const bare = `${code} ${name}`;
    if (bare.length <= 62) return bare;
    const maxNameLen = Math.max(16, 56 - code.length - 1);
    return `${code} ${truncateAtWord(name, maxNameLen)}`;
}

function buildSubjectSeoDescription(
    code: string,
    name: string,
    unitCount: number,
    semNum: number,
    semSuffix: string,
    credits: number
): string {
    const units = unitCount ? `, ${unitCount} ${unitCount === 1 ? "unit" : "units"}` : "";
    const candidates = [
        `${code} ${name} syllabus for B.Pharm ${semSuffix} semester (${credits} credits${units}). View the PCI course outline on PharmaCode.`,
        `${code} ${name} — B.Pharm ${semSuffix} sem syllabus (${credits} credits${units}). PCI NEP 2020 outline on PharmaCode.`,
        `${code} ${name} — B.Pharm Sem ${semNum} syllabus (${credits} credits${units}) under PCI NEP 2020.`,
    ];
    for (const c of candidates) {
        if (c.length <= 158) return c;
    }
    const tail = ` — B.Pharm Sem ${semNum} syllabus (${credits} credits${units}).`;
    const maxNameLen = Math.max(20, 158 - code.length - 1 - tail.length);
    return `${code} ${truncateAtWord(name, maxNameLen)}${tail}`;
}

/* ── Metadata ──────────────────────────────────────── */
export async function generateMetadata({
    params,
}: {
    params: { semSlug: string; subjectSlug: string };
}): Promise<Metadata> {
    const sem = getSemesterBySlug(params.semSlug);
    if (!sem) return {};
    const subject = getSubjectBySlug(sem, params.subjectSlug);
    if (!subject) return {};
    const canonical = absUrl(`/syllabus/semester-${sem.num}/${subject.slug}/`);
    const semSuffix = ["1st","2nd","3rd","4th","5th","6th","7th","8th"][sem.num - 1];
    const subjectPreview = getSubjectPreview(sem.num, subject.code);
    const sem1UnitNotes =
        subject.type === "T"
            ? sem.num === 1
                ? getSem1UnitsBySubject(subject.code)
                : sem.num === 2
                  ? getSem2UnitsBySubject(subject.code)
                  : []
            : [];
    const notesCopy = getSubjectNotesCopy(sem.num, subject, sem1UnitNotes);
    const seoTitle = notesCopy?.title ?? buildSubjectSeoTitle(subject.code, subject.name, sem.num);
    const seoDesc = notesCopy?.description ?? buildSubjectSeoDescription(
        subject.code, subject.name, subject.units.length, sem.num, semSuffix, subject.credits
    );
    const socialMeta = buildSocialMetadata({
        title: `${seoTitle} | PharmaCode`,
        description: seoDesc,
        path: `/syllabus/semester-${sem.num}/${subject.slug}/`,
        imageAlt: `${subject.code} ${subject.name} Syllabus`,
    });
    return {
        title: seoTitle,
        description: seoDesc,
        keywords: [
            `${subject.code} syllabus`,
            `${subject.code} ${subject.name}`,
            `${subject.name} syllabus PCI`,
            `B.Pharm semester ${sem.num} ${subject.name} syllabus`,
            `PCI NEP 2020 ${subject.name}`,
            ...(subjectPreview ? [`${subject.code} sample notes preview`] : []),
        ],
        alternates: { canonical },
        ...socialMeta,
        ...(subjectPreview
            ? {
                  openGraph: {
                      ...socialMeta.openGraph,
                      images: [
                          ...subjectPreview.pages.map((p) => ({
                              url: absUrl(p.imageUrl),
                              width: 1200,
                              height: 1699,
                              alt: `${subject.code} ${subject.name} — ${p.topic}`,
                          })),
                      ],
                  },
              }
            : {}),
    };
}

const TYPE_META: Record<string, { label: string; bg: string; color: string }> = {
    T: { label: "Theory", bg: "#EEF2FF", color: "#3730A3" },
    P: { label: "Practical", bg: "#F0FDF4", color: "#14532D" },
    I: { label: "Internship", bg: "#FFF7ED", color: "#92400E" },
    RP: { label: "Research Project", bg: "#FAF5FF", color: "#581C87" },
};

/* ── Unit Card Component ───────────────────────────── */
function UnitCard({
    unit,
    index,
    semColor,
    semBg,
}: {
    unit: SubjectUnit;
    index: number;
    semColor: string;
    semBg: string;
}) {
    return (
        <div className="bg-white rounded-[14px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 border border-[#F0F4FF]">
            {/* Unit header — number circle + title + hours pill */}
            <div className="px-4 sm:px-5 py-3 sm:py-3.5 flex items-center gap-3">
                <div
                    className="shrink-0 w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] rounded-full flex items-center justify-center text-white font-sans font-black text-[11px] sm:text-[12px]"
                    style={{ background: semColor }}
                >
                    {index + 1}
                </div>
                <span className="flex-1 font-display font-bold text-[13px] sm:text-[15px] text-[#1A2B6B] leading-snug">
                    {unit.title}
                </span>
                {unit.hours && (
                    <span
                        className="shrink-0 font-sans text-[10px] sm:text-[11px] font-semibold px-2.5 py-[3px] rounded-full whitespace-nowrap"
                        style={{ background: semBg, color: semColor }}
                    >
                        {unit.hours}
                    </span>
                )}
            </div>

            {/* Divider */}
            <div className="mx-4 sm:mx-5 h-px bg-[#F0F4FF]" />

            {/* Sub-topics list */}
            {unit.topics.length > 0 && (
                <div className="px-4 sm:px-5 pt-3 pb-2">
                    <ul className="flex flex-col gap-2.5">
                        {unit.topics.map((topic, i) => {
                            const colonIdx = topic.indexOf(":");
                            const isOverview = topic.toLowerCase().startsWith("definition, etiopathogenesis") || topic.toLowerCase().startsWith("overview of management");
                            if (isOverview) {
                                return (
                                    <li key={i} className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] p-2.5 sm:p-3 text-[12px] sm:text-[13px] text-[#334155] italic font-medium leading-relaxed">
                                        {topic}
                                    </li>
                                );
                            }
                            const hasPrefix = colonIdx !== -1 && colonIdx <= 55;
                            const prefix = hasPrefix ? topic.slice(0, colonIdx + 1) : "";
                            const body = hasPrefix ? topic.slice(colonIdx + 1).trim() : topic;
                            const isUpper = prefix.length > 0 && prefix === prefix.toUpperCase() && /[A-Z]/.test(prefix);

                            return (
                                <li key={i} className="flex gap-2.5 items-start">
                                    <span
                                        className="shrink-0 mt-[6px] w-[5px] h-[5px] rounded-sm rotate-45"
                                        style={{ background: isUpper ? semColor : "#64748B", minWidth: 5 }}
                                    />
                                    <span
                                        className="font-sans text-[12px] sm:text-[13px] text-[#475569] leading-[1.65]"
                                        style={{ wordBreak: "break-word" }}
                                    >
                                        {prefix && (
                                            <strong className={isUpper ? "text-[#0F172A] font-extrabold tracking-wide" : "text-[#1E293B] font-bold"}>
                                                {prefix}{" "}
                                            </strong>
                                        )}
                                        {body}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
}

/* ── Page ──────────────────────────────────────────── */
export default function SubjectPage({
    params,
}: {
    params: { semSlug: string; subjectSlug: string };
}) {
    const sem = getSemesterBySlug(params.semSlug);
    if (!sem) notFound();
    const subject = getSubjectBySlug(sem, params.subjectSlug);
    if (!subject) notFound();

    const tm = TYPE_META[subject.type] ?? TYPE_META.T;
    const canonical = absUrl(`/syllabus/semester-${sem.num}/${subject.slug}/`);
    const subjectPreview = getSubjectPreview(sem.num, subject.code);
    const sem1UnitNotes =
        subject.type === "T"
            ? sem.num === 1
                ? getSem1UnitsBySubject(subject.code)
                : sem.num === 2
                  ? getSem2UnitsBySubject(subject.code)
                  : []
            : [];
    const notesCopy = getSubjectNotesCopy(sem.num, subject, sem1UnitNotes);
    const getUnitPath = sem.num === 2 ? getSem2UnitPath : getSem1UnitPath;
    const getMcqPath = sem.num === 2 ? getSem2McqPath : getSem1McqPath;
    const notesHubHref = sem.num === 2 ? "/notes/semester-2/" : "/notes/semester-1/";

    /* Total lecture hours from units */
    const totalHours = subject.units
        .map((u) => {
            const match = u.hours?.match(/(\d+)/);
            return match ? parseInt(match[1]) : 0;
        })
        .reduce((a, b) => a + b, 0);

    /* JSON-LD — Course Schema */
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Course",
        name: subject.name,
        courseCode: subject.code,
        description: `${subject.code} ${subject.name} — PCI B.Pharm NEP 2020 syllabus, Semester ${sem.num}.`,
        url: canonical,
        numberOfCredits: subject.credits,
        educationalLevel: "Undergraduate — B.Pharm",
        inLanguage: "en-IN",
        provider: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode",
            url: absUrl("/"),
        },
        hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "full-time",
            name: `Semester ${sem.num} — B.Pharm NEP 2020`,
        },
    };

    /* Breadcrumb JSON-LD */
    const breadcrumbLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
            { "@type": "ListItem", position: 2, name: "Syllabus", item: absUrl("/syllabus/") },
            { "@type": "ListItem", position: 3, name: `Semester ${sem.num}`, item: absUrl(`/syllabus/semester-${sem.num}/`) },
            { "@type": "ListItem", position: 4, name: subject.code, item: canonical },
        ],
    };

    const faqItems = [
        {
            q: `What are the units in ${subject.code} ${subject.name}?`,
            a: subject.units.length > 0
                ? `${subject.code} ${subject.name} has ${subject.units.length} modules: ${subject.units.map((u,i)=>`Unit ${i+1}: ${u.title}${u.hours ? ` (${u.hours})` : ""}`).join(", ")}.`
                : `${subject.code} ${subject.name} is a ${subject.credits}-credit ${tm.label.toLowerCase()} subject in B.Pharm Semester ${sem.num} as per PCI NEP 2020 curriculum.`,
        },
        {
            q: `How many credits and teaching hours are assigned to ${subject.code}?`,
            a: `${subject.code} (${subject.name}) carries ${subject.credits} credits${totalHours > 0 ? ` and ${totalHours} total instructional hours` : ""} in B.Pharm Semester ${sem.num} (${sem.label}) under the PCI NEP 2020 curriculum.`,
        },
        {
            q: `Which textbooks are recommended for ${subject.code} ${subject.name}?`,
            a: subject.references && subject.references.length > 0
                ? `Recommended references for ${subject.code} include ${subject.references.slice(0, 2).join("; ")}.`
                : `Students should refer to official PCI NEP 2020 standard textbooks and university reference lists for ${subject.code}.`,
        },
        notesCopy ? {
            q: `Do I need the PharmaCode app to read ${subject.code} PDFs?`,
            a: `No. Open any of the five ${subject.code} unit links on this page to read the notes and PDF in your browser. The Google Play link is for the optional Android app. The sample illustrations are separate from the unit PDFs.`,
        } : {
            q: `Where can I find study notes for ${subject.code}?`,
            a: subjectPreview
                ? `Select Preview Notes to read sample pages for ${subject.code} ${subjectPreview.unitLabel}. Check the Notes page for other available material.`
                : `Check the Notes page for ${subject.code} study materials. Availability varies by subject and unit.`,
        },
    ];
    const subjectFaqs = faqSchema(faqItems);

    /* ImageObject JSON-LD for Google Images, AEO & GEO */
    const previewImagesLd = subjectPreview
        ? {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: `${subject.code} ${subject.name} Study Illustrations`,
              itemListElement: subjectPreview.pages.map((p, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  item: {
                      "@type": "ImageObject",
                      contentUrl: absUrl(p.imageUrl),
                      url: `${canonical}#notes-preview`,
                      name: `B.Pharm Sem ${sem.num} sample notes: ${subject.name} (${subject.code}) — ${p.topic}`,
                      caption: `${subject.name} (${subject.code}) notes preview: ${p.topic}`,
                      description: `Study illustration for ${subject.name} (${subject.code}): ${p.topic}.`,
                      encodingFormat: "image/webp",
                      width: 1200,
                      height: 1699,
                      representativeOfPage: idx === 0,
                      license: absUrl("/terms/"),
                      creditText: "PharmaCode",
                      copyrightNotice: "© PharmaCode (pharmacode.in)",
                      creator: {
                          "@type": "Organization",
                          name: "PharmaCode",
                          url: absUrl("/"),
                      },
                  },
              })),
          }
        : null;


    return (
        <>
            <JsonLd data={jsonLd} />
            <JsonLd data={webPageSpeakableSchema(`/syllabus/semester-${sem.num}/${subject.slug}/`, [".answer-block", ".faq-answer"])} />
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={subjectFaqs} />
            {previewImagesLd && <JsonLd data={previewImagesLd} />}
            <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
                {/* Breadcrumb */}
                <Breadcrumb
                    items={[
                        { name: "Home", href: "/" },
                        { name: "Syllabus", href: "/syllabus/" },
                        { name: `Semester ${sem.num}`, href: `/syllabus/semester-${sem.num}/` },
                        { name: subject.code, href: canonical },
                    ]}
                />

                {/* ── Subject Header Card ──────────────────────── */}
                <div
                    className="rounded-[20px] px-4 py-5 sm:px-5 sm:py-5 mt-4 mb-0"
                    style={{ background: sem.bg, border: `1.5px solid ${sem.color}33` }}
                >
                    {/* Badge row — code, sem, credits, type, key */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                        <span
                            className="font-mono text-[10px] font-bold px-2 py-[3px] rounded-[6px] bg-[#1A2B6B] text-white"
                        >
                            {subject.code}
                        </span>
                        <span
                            className="font-sans text-[10px] font-bold px-2 py-[3px] rounded-[6px]"
                            style={{ background: sem.color, color: "#fff" }}
                        >
                            Semester {sem.num}
                        </span>
                        <span className="font-sans text-[10px] font-semibold px-2 py-[3px] rounded-[6px] bg-white text-[#4B5563]"
                            style={{ border: `1px solid ${sem.color}33` }}>
                            {subject.credits} credits
                        </span>
                        <span
                            className="font-sans text-[10px] font-semibold px-2 py-[3px] rounded-[6px] bg-white text-[#4B5563]"
                            style={{ border: `1px solid ${sem.color}33` }}
                        >
                            {tm.label}
                        </span>
                        {subject.highlight && (
                            <span className="inline-flex items-center gap-1 font-sans text-[10px] font-bold px-2 py-[3px] rounded-[6px] bg-[#FEF3C7] text-[#92400E]">
                                <Star size={9} fill="currentColor" className="shrink-0" />
                                KEY SUBJECT
                            </span>
                        )}
                    </div>

                    {/* Subject title */}
                    <h1
                        className="font-display font-black text-[22px] sm:text-[26px] text-[#1A2B6B] leading-[1.2] mb-2"
                        style={{ wordBreak: "break-word" }}
                    >
                        {notesCopy?.heading ?? subject.name}
                    </h1>

                    {/* Description line */}
                    <p className="font-sans text-[13px] text-[#6B7FA3] leading-[1.6]">
                        {notesCopy ? "2026–27 syllabus and unit-wise PDFs" : `Course outline for ${subject.code}`} under the PCI B.Pharm NEP 2020 curriculum
                        {` (Semester ${sem.num} — ${sem.label})`}.
                    </p>
                </div>

                {/* ── CTA Buttons — reading-first for Sem 1 notes ───── */}
                <div className="flex flex-col sm:flex-row gap-2.5 mt-3 mb-6">
                    {sem1UnitNotes.length > 0 ? (
                        <>
                            <Link
                                href={getUnitPath(sem1UnitNotes[0].codeSlug, sem1UnitNotes[0].unitSlug)}
                                className="flex-1 min-h-[46px] flex items-center justify-center gap-2 py-3 px-4 rounded-[14px] text-white text-[14px] font-bold font-sans transition-all duration-150 hover:opacity-90 hover:shadow-lg active:scale-[0.98]"
                                style={{ background: sem.color }}
                            >
                                <BookOpen size={16} />
                                Read {subject.code} Notes{notesCopy && " (All 5 Units)"}
                            </Link>
                            <Link
                                href={getMcqPath(subject.code)}
                                className="min-h-[46px] flex items-center justify-center gap-2 py-3 px-5 rounded-[14px] text-[14px] font-bold font-sans bg-white transition-all duration-150 hover:bg-[#EEF2FF]"
                                style={{ border: `1.5px solid ${sem.color}`, color: sem.color }}
                            >
                                Practice 15 MCQs
                            </Link>
                            <a
                                href={SITE.playStoreUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[46px] flex items-center justify-center gap-2 py-3 px-4 rounded-[14px] text-[13px] font-semibold font-sans bg-white border border-[#CBD5E1] text-[#334155] hover:border-[#4C6EF5] hover:text-[#1A2B6B] transition-colors"
                            >
                                <Smartphone size={15} />
                                Google Play App
                            </a>
                        </>
                    ) : (
                        <>
                            <a
                                href={SITE.playStoreUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 min-h-[46px] flex items-center justify-center gap-2 py-3 px-4 rounded-[14px] text-white text-[14px] font-bold font-sans transition-all duration-150 hover:opacity-90 hover:shadow-lg active:scale-[0.98]"
                                style={{ background: sem.color }}
                            >
                                <Smartphone size={16} />
                                View PharmaCode on Google Play
                            </a>
                            <a
                                href={subjectPreview ? "#notes-preview" : "#units"}
                                className="min-h-[46px] flex items-center justify-center gap-2 py-3 px-5 rounded-[14px] text-[14px] font-semibold font-sans bg-white transition-all duration-150 hover:shadow-sm"
                                style={{ border: `1.5px solid ${sem.color}55`, color: sem.color }}
                            >
                                <BookOpen size={15} />
                                {subjectPreview ? "Preview Notes" : "View Units"}
                            </a>
                            <Link
                                href={`/syllabus/semester-${sem.num}/`}
                                className="min-h-[46px] flex items-center justify-center gap-2 py-3 px-5 rounded-[14px] text-[14px] font-semibold font-sans bg-white transition-all duration-150 hover:shadow-sm"
                                style={{ border: `1.5px solid ${sem.color}55`, color: sem.color }}
                            >
                                <ArrowLeft size={15} />
                                All Sem {sem.num}
                            </Link>
                        </>
                    )}
                </div>

                {/* ── SEO: Canonical URL display ───────────────── */}
                <div className="flex items-center gap-2 mb-6 px-3 py-2 bg-[#F8FAFF] rounded-[8px] border border-[#E8EDFF]">
                    <Link2 size={13} className="text-[#9CA3AF] shrink-0" />
                    <span className="font-sans text-[11px] text-[#9CA3AF]">URL:</span>
                    <code className="font-mono text-[10px] sm:text-[11px] text-[#4C6EF5] break-all">
                        {canonical}
                    </code>
                </div>

                {/* ── Sem 1 Full Unit-Wise Notes & PDF Reader ───── */}
                {sem1UnitNotes.length > 0 && (
                    <section className="mb-6 rounded-[16px] border border-[#C7D2FE] bg-gradient-to-br from-[#EEF2FF] via-white to-[#F0FDF4] p-5 shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <h2 className="font-display text-[17px] sm:text-[19px] font-black text-[#1A2B6B]">
                                {notesCopy?.question ?? `${subject.code} Unit-Wise Notes & PDFs`}
                            </h2>
                            <p className="answer-block w-full font-sans text-[13px] text-[#334155]">
                                {notesCopy?.answer ?? "Choose a unit to read the available study material."}
                            </p>
                            <Link
                                href={getMcqPath(subject.code)}
                                className="rounded-lg border border-[#C7D2FE] bg-white px-2.5 py-1 font-sans text-[12px] font-bold text-[#1A2B6B] hover:border-[#4C6EF5] transition-colors"
                            >
                                Practice MCQs →
                            </Link>
                            <Link
                                href={notesHubHref}
                                className="font-sans text-[12px] font-bold text-[#3B5BDB] hover:underline"
                            >
                                All Sem {sem.num} Notes →
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                            {sem1UnitNotes.map((u) => (
                                <Link
                                    key={u.unitSlug}
                                    href={getUnitPath(u.codeSlug, u.unitSlug)}
                                    className="rounded-xl border border-[#DBEAFE] bg-white px-3.5 py-2.5 hover:border-[#4C6EF5] hover:shadow-sm transition-all"
                                >
                                    <div className="flex items-center justify-between gap-2 text-[11px]">
                                        <span className="font-mono font-bold text-[#4C6EF5]">Unit {u.unitNum}</span>
                                        <span className="font-sans text-[#64748B]">{u.pageCount}p · {u.fileSize}</span>
                                    </div>
                                    <div className="mt-1 font-display text-[13px] font-bold text-[#1A2B6B] leading-snug line-clamp-2">
                                        {u.unitTitle}
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* ── Course Objectives ─────────────────────────── */}
                {subject.objectives && subject.objectives.length > 0 && (
                    <div className="mb-6 rounded-[16px] p-5 bg-white border border-[#E8EDFF] shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                            <Target size={18} className="shrink-0" style={{ color: sem.color }} />
                            <h2 className="font-display font-extrabold text-[16px] sm:text-[18px] text-[#1A2B6B]">
                                Course Objectives
                            </h2>
                        </div>
                        <ul className="flex flex-col gap-2">
                            {subject.objectives.map((obj, i) => (
                                <li key={i} className="flex gap-2.5 items-start">
                                    <span className="shrink-0 mt-[7px] w-[6px] h-[6px] rounded-full" style={{ background: sem.color }} />
                                    <span className="font-sans text-[13px] sm:text-[14px] text-[#374151] leading-[1.6]">
                                        {obj}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* ── Sample Notes Preview (Sem 1 & Sem 2 Theory Subjects) ── */}
                {subjectPreview && (
                    <NotesPreviewSection
                        preview={subjectPreview}
                        subjectName={subject.name}
                        semColor={sem.color}
                        semBg={sem.bg}
                        semNum={sem.num}
                    />
                )}

                {/* ── Test HTML Notes (BP101T Unit I Only — Piracy-Safe Study Guide) ── */}
                {subject.code === "BP101T" && <BP101TUnit1Notes />}

                {/* ── Free Practical File PDF Card (Sem 1: BP107P–BP111P) ── */}
                {(() => {
                    const PRACTICAL_CARDS: Record<string, { pdfId: string; blogUrl: string; title: string; meta: string; desc: string }> = {
                        BP107P: {
                            pdfId: "pdf-bp107p-practical",
                            blogUrl: "/blog/bp107p-general-pharmacy-practical-file-pdf/",
                            title: "BP107P General Pharmacy Practical File PDF (Complete Lab Manual)",
                            meta: "42 Pages · 5.64 MB · 16 Experiments",
                            desc: "Download all 16 official PCI 2026 NEP-2020 experiments in printable A4 2-page lab spreads—with dispensing labels, sieve table, Student Record & Certificate page, and a one-page viva cheat sheet.",
                        },
                        BP108P: {
                            pdfId: "pdf-bp108p-practical",
                            blogUrl: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/",
                            title: "BP108P Healthcare Psychology & Communication Practical PDF",
                            meta: "32 Pages · 6.24 MB · 11 Activities",
                            desc: "Download all 11 official PCI activities with 2D vector diagrams (SOLER, Teach-Back, SPIKES, SBAR, OARS, Gibbs Cycle), model IEC poster, and Weeks 1–12 reflection logbook.",
                        },
                        BP109P: {
                            pdfId: "pdf-bp109p-practical",
                            blogUrl: "/blog/bp109p-happ-1-practical-file-pdf/",
                            title: "BP109P HAPP-I Practical File PDF (Complete Lab Manual)",
                            meta: "42 Pages · 6.75 MB · 17 Experiments",
                            desc: "Download all 17 official PCI experiments with real OpenStax/Blausen/Wikimedia diagrams, Neubauer counting math, RBC/WBC/DLC, BT/CT, Sahli Hb, ABO/Rh, ESR, BP, ECG & 7 clinical case files.",
                        },
                        BP110P: {
                            pdfId: "pdf-bp110p-practical",
                            blogUrl: "/blog/bp110p-pharmacognosy-practical-file-pdf/",
                            title: "BP110P Pharmacognosy Practical File PDF (Complete Lab Manual)",
                            meta: "36 Pages · 6.35 MB · 14 Experiments",
                            desc: "Download all 14 official PCI experiments: powder microscopy, stains, stomatal index, vein-islet number, ash/extractive values, micrometry, Lycopodium spore & voucher specimen guide.",
                        },
                        BP111P: {
                            pdfId: "pdf-bp111p-practical",
                            blogUrl: "/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/",
                            title: "BP111P Inorganic & Analytical Chemistry Practical File PDF",
                            meta: "40 Pages · 4.27 MB · 16 Experiments",
                            desc: "Download all 5 IP limit tests (Cl⁻, SO₄²⁻, Fe, Pb, As), 4 inorganic preparations, 3 purity tests, and volumetric assays with exact equivalence factors & viva cheat sheet.",
                        },
                    };
                    const card = PRACTICAL_CARDS[subject.code];
                    if (!card) return null;
                    return (
                        <section className="mb-6 rounded-[18px] border border-[#BBF7D0] bg-gradient-to-br from-[#F0FDF4] via-white to-[#EEF2FF] p-5 shadow-sm">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                <span className="rounded-full bg-[#10B981] px-2.5 py-0.5 font-sans text-[10.5px] font-bold uppercase tracking-wider text-white">
                                    Free Practical PDF
                                </span>
                                <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#1A2B6B]">
                                    {card.meta}
                                </span>
                            </div>
                            <h2 className="font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-1">
                                {card.title}
                            </h2>
                            <p className="font-sans text-[13px] text-[#475569] leading-[1.6] mb-4">
                                {card.desc} Open the dedicated practical file page to preview sample pages, check the complete experiment index, and download the free printable PDF.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-2.5">
                                <Link
                                    href={card.blogUrl}
                                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#1A2B6B] px-5 py-2.5 font-sans text-[13px] font-bold text-white shadow-sm hover:bg-[#2840A0] transition-colors"
                                >
                                    <BookOpen size={15} />
                                    Open Practical File &amp; Download PDF
                                </Link>
                                <Link
                                    href={`${card.blogUrl}#preview`}
                                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] border border-[#4C6EF5]/40 bg-white px-5 py-2.5 font-sans text-[13px] font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] transition-colors"
                                >
                                    Preview Sample Pages
                                </Link>
                                {subject.code === "BP111P" && (
                                    <Link
                                        href="/tools/titration-simulator/"
                                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] border border-[#10B981]/40 bg-white px-5 py-2.5 font-sans text-[13px] font-bold text-[#047857] hover:bg-[#ECFDF5] transition-colors"
                                    >
                                        Try Virtual Titration Lab
                                    </Link>
                                )}
                            </div>
                        </section>
                    );
                })()}

                {/* ── Unit-wise Detailed Syllabus ───────────────── */}
                {subject.units.length > 0 ? (
                    <section id="units">
                        <div className="flex items-center gap-3 mb-5">
                            <h2 className="font-display font-extrabold text-[18px] sm:text-[20px] text-[#1A2B6B]">
                                Unit-wise Syllabus
                            </h2>
                            <span
                                className="font-sans text-[11px] font-bold px-2.5 py-[3px] rounded-[6px] text-white"
                                style={{ background: sem.color }}
                            >
                                {subject.units.length} Units
                            </span>
                        </div>
                        <div className="flex flex-col gap-3 sm:gap-4">
                            {subject.units.map((unit, i) => (
                                <UnitCard
                                    key={unit.num}
                                    unit={unit}
                                    index={i}
                                    semColor={sem.color}
                                    semBg={sem.bg}
                                />
                            ))}
                        </div>
                    </section>
                ) : (
                    /* No units yet — placeholder */
                    <div id="units"
                        className="rounded-[16px] px-5 py-10 text-center"
                        style={{ background: sem.bg, border: `1.5px dashed ${sem.color}55` }}
                    >
                        <div className="flex justify-center mb-3">
                            <ClipboardList size={36} className="text-[#9CA3AF]" />
                        </div>
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B] mb-1">
                            Unit details unavailable
                        </p>
                        <p className="font-sans text-[13px] text-[#6B7FA3]">
                            Unit details are not listed yet. Check your university syllabus for the current outline.
                        </p>
                    </div>
                )}

                <Link href="/notes/" className="mt-6 inline-flex min-h-[44px] items-center font-semibold text-primary underline">
                    Browse available study notes
                </Link>

                {/* ── Recommended Textbooks & References ──────── */}
                {subject.references && subject.references.length > 0 && (
                    <div className="mt-8 rounded-[16px] p-5 sm:p-6 bg-white border border-[#E8EDFF] shadow-sm">
                        <div className="flex items-center gap-2 mb-4">
                            <BookOpen size={18} className="shrink-0" style={{ color: sem.color }} />
                            <h2 className="font-display font-extrabold text-[16px] sm:text-[18px] text-[#1A2B6B]">
                                Recommended Textbooks &amp; References
                            </h2>
                        </div>
                        <ol className="flex flex-col gap-3 list-decimal list-inside">
                            {subject.references.map((ref, i) => {
                                const resolved = resolveReferenceAffiliateLink(ref);
                                if (!resolved) {
                                    return (
                                        <li key={i} className="font-sans text-[13px] sm:text-[14px] text-[#4B5563] leading-[1.6] break-words [overflow-wrap:anywhere]">
                                            <span className="text-[#1F2937] font-medium">{ref}</span>
                                        </li>
                                    );
                                }
                                return (
                                    <li key={i} className="font-sans text-[13px] sm:text-[14px] text-[#4B5563] leading-[1.6] break-words [overflow-wrap:anywhere]">
                                        <a
                                            href={resolved.url}
                                            target="_blank"
                                            rel="sponsored noopener noreferrer"
                                            className="text-[#1A2B6B] font-medium hover:text-[#4C6EF5] hover:underline underline-offset-2 transition-colors"
                                        >
                                            {ref}
                                        </a>{" "}
                                        <a
                                            href={resolved.url}
                                            target="_blank"
                                            rel="sponsored noopener noreferrer"
                                            className={`ml-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 align-middle font-sans text-[11px] font-bold transition-colors ${
                                                resolved.isDirect
                                                    ? "bg-[#1A2B6B] text-white hover:bg-[#4C6EF5]"
                                                    : "bg-[#EEF2FF] text-[#4C6EF5] hover:bg-[#4C6EF5] hover:text-white"
                                            }`}
                                        >
                                            <span>{resolved.isDirect ? "Buy on Amazon" : "Find on Amazon"}</span>
                                            <ExternalLink size={10} strokeWidth={2.5} aria-hidden="true" />
                                        </a>
                                    </li>
                                );
                            })}
                        </ol>
                        <p className="mt-3 font-sans text-[11px] text-[#6B7FA3]">
                            As an Amazon Associate, I earn from qualifying purchases.
                        </p>
                    </div>
                )}

                {/* ── Subject Snapshot & Exam Study Guide ───────── */}
                <div className="mt-6 rounded-[16px] px-4 py-4 sm:px-5 sm:py-5 bg-white border border-[#E8EDFF] shadow-sm">
                    <div className="flex items-center gap-2 mb-3">
                        <BookOpen size={17} className="shrink-0" style={{ color: sem.color }} />
                        <h2 className="font-display font-extrabold text-[15px] sm:text-[16px] text-[#1A2B6B]">
                            {subject.code} Curriculum Snapshot &amp; Exam Guide
                        </h2>
                    </div>
                    <p className="answer-block font-sans text-[13px] sm:text-[14px] text-[#4B5563] leading-[1.65] mb-3">
                        <strong>{subject.code} — {subject.name}</strong> is a{" "}
                        <strong>{subject.credits}-credit {tm.label.toLowerCase()}</strong> course in{" "}
                        <strong>B.Pharm Semester {sem.num}</strong> ({sem.label}) under the{" "}
                        <a href="https://pci.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#4C6EF5] underline">
                            <cite className="not-italic">PCI NEP 2020</cite>
                        </a>{" "}
                        framework
                        {totalHours > 0 ? `, spanning ${totalHours} total hours across ${subject.units.length} structured modules` : ""}.
                    </p>
                    {subject.units.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {subject.units.map((u, idx) => (
                                <div key={u.num} className="rounded-[10px] bg-[#F8FAFF] border border-[#E8EDFF] px-3 py-2 text-[12px] text-[#334155]">
                                    <span className="font-bold text-[#1A2B6B]">Module {idx + 1}:</span> {u.title}
                                    {u.hours ? <span className="text-[#6B7FA3]"> ({u.hours})</span> : null}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* ── Visible Subject FAQs (AEO Parity) ────────── */}
                <section className="mt-6 rounded-[16px] px-4 py-4 sm:px-5 sm:py-5 bg-white border border-[#E8EDFF]">
                    <h2 className="font-display font-extrabold text-[15px] sm:text-[16px] text-[#1A2B6B] mb-3">
                        {subject.code} — Frequently Asked Questions
                    </h2>
                    <div className="space-y-3">
                        {faqItems.map((f) => (
                            <div key={f.q} className="border-b border-[#F0F4FF] pb-3 last:border-b-0 last:pb-0">
                                <h3 className="font-display font-bold text-[13.5px] sm:text-[14px] text-[#1A2B6B] mb-1">
                                    {f.q}
                                </h3>
                                <p className="faq-answer font-sans text-[13px] text-[#4B5563] leading-[1.6]">
                                    {f.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Other subjects in this semester ──────────── */}
                <div className="mt-8 mb-2">
                    <h3 className="font-display font-extrabold text-[17px] sm:text-[19px] text-[#1A2B6B] mb-3">
                        Other subjects in Semester {sem.num}
                    </h3>
                    {/* Grouped card — no gap between rows, divider lines only */}
                    <div className="rounded-[14px] overflow-hidden border border-[#E8EDFF] bg-white">
                        {sem.subjects
                            .filter((s) => s.slug !== subject.slug)
                            .map((s, idx, arr) => {
                                const hasPage = s.units.length > 0 || s.type === "T";
                                const tc = TYPE_META[s.type] ?? TYPE_META.T;
                                const isLast = idx === arr.length - 1;
                                return (
                                    <Link
                                        key={s.slug}
                                        href={hasPage ? `/syllabus/semester-${sem.num}/${s.slug}/` : `/syllabus/semester-${sem.num}/`}
                                        className={`flex items-center gap-3 px-4 py-3.5 hover:bg-[#F8FAFF] active:bg-[#F0F4FF] transition-colors duration-100${!isLast ? " border-b border-[#F0F4FF]" : ""}`}
                                    >
                                        <span
                                            className="shrink-0 font-mono text-[9px] sm:text-[10px] font-bold px-2 py-[3px] rounded-[5px] whitespace-nowrap"
                                            style={{ background: tc.bg, color: tc.color }}
                                        >
                                            {s.code}
                                        </span>
                                        {/* Mobile: truncate after ~28 chars; Desktop: full */}
                                        <span className="font-sans text-[13px] sm:text-[14px] text-[#1A2B6B] leading-snug flex-1 min-w-0 truncate sm:whitespace-normal sm:overflow-visible">
                                            {s.name}
                                        </span>
                                    </Link>
                                );
                            })}
                    </div>
                </div>

                {/* ── Recommended Textbooks (Affiliate Shelf) ─── */}
                {(() => {
                    const matchedBooks = getBooksForSubject(subject.code);
                    if (!matchedBooks.length) return null;
                    return (
                        <RecommendedBooks
                            books={matchedBooks}
                            title={`Recommended Books for ${subject.code}`}
                            subtitle={`Standard textbooks commonly prescribed for ${subject.name}.`}
                        />
                    );
                })()}

                {/* ── Prev / Next Subject navigation ───────────── */}
                {(() => {
                    const allT = sem.subjects.filter((s) => s.type === "T");
                    const idx = allT.findIndex((s) => s.slug === subject.slug);
                    const prevSub = idx > 0 ? allT[idx - 1] : null;
                    const nextSub = idx < allT.length - 1 ? allT[idx + 1] : null;
                    const isLastTheory = idx === allT.length - 1;
                    return (
                        <div className="flex justify-between gap-3 mt-6 pt-6 border-t border-[#E8EDFF]">
                            {prevSub ? (
                                <Link
                                    href={`/syllabus/semester-${sem.num}/${prevSub.slug}/`}
                                    className="flex-1 sm:flex-none flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-[10px] text-[12px] sm:text-[13px] font-semibold font-sans bg-white transition-all hover:shadow-sm"
                                    style={{ border: `1.5px solid ${sem.color}55`, color: sem.color }}
                                >
                                    <ChevronLeft size={15} />
                                    <span className="truncate max-w-[120px] sm:max-w-[180px]">{prevSub.code}</span>
                                </Link>
                            ) : (
                                <div />
                            )}
                            {nextSub ? (
                                <Link
                                    href={`/syllabus/semester-${sem.num}/${nextSub.slug}/`}
                                    className="flex-1 sm:flex-none flex items-center justify-end gap-2 px-3 sm:px-4 py-2.5 rounded-[10px] text-[12px] sm:text-[13px] font-semibold font-sans bg-white transition-all hover:shadow-sm"
                                    style={{ border: `1.5px solid ${sem.color}55`, color: sem.color }}
                                >
                                    <span className="truncate max-w-[120px] sm:max-w-[180px]">{nextSub.code}</span>
                                    <ChevronRight size={15} />
                                </Link>
                            ) : isLastTheory ? (
                                <Link
                                    href={`/syllabus/semester-${sem.num}/`}
                                    className="flex-1 sm:flex-none flex items-center justify-end gap-2 px-3 sm:px-4 py-2.5 rounded-[10px] text-[12px] sm:text-[13px] font-semibold font-sans bg-white transition-all hover:shadow-sm"
                                    style={{ border: `1.5px solid ${sem.color}55`, color: sem.color }}
                                >
                                    <span>All Sem {sem.num} Subjects</span>
                                    <ChevronRight size={15} />
                                </Link>
                            ) : (
                                <div />
                            )}
                        </div>
                    );
                })()}

                {/* ── Quick Jump Across All 8 Semesters ────────── */}
                <div className="mt-8 rounded-[14px] border border-[#E8EDFF] bg-white p-4">
                    <p className="font-display text-[12px] font-extrabold uppercase tracking-wider text-[#6B7FA3] mb-2.5">
                        Browse All B.Pharm Semesters (PCI NEP 2020)
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {getAllSemesters().map((s) => (
                            <Link
                                key={s.num}
                                href={`/syllabus/semester-${s.num}/`}
                                className={`rounded-[8px] px-3 py-1.5 font-sans text-[12px] font-bold transition-colors ${
                                    s.num === sem.num
                                        ? "bg-[#1A2B6B] text-white"
                                        : "bg-[#F0F4FF] text-[#1A2B6B] hover:bg-[#DDE6FF]"
                                }`}
                            >
                                Sem {s.num}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
