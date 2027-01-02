import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl } from "@/lib/site";
import {
    Download,
    ExternalLink,
    FileText,
    BookOpen,
    GraduationCap,
    ArrowRight,
} from "lucide-react";

export interface PracticalPreviewImg {
    src: string;
    alt: string;
    title: string;
    caption: string;
}

export interface PracticalExperimentRow {
    no: string;
    name: string;
    co: string;
    pages: string;
}

export interface PracticalFaq {
    q: string;
    a: string;
}

export interface PracticalManualProps {
    code: string;
    subjectTitle: string;
    h1: string;
    pagePath: string;
    syllabusPath: string;
    apiPdfId: string;
    driveFileId: string;
    localPdfPath?: string;
    fileSize: string;
    pages: number;
    hours: number;
    experimentLabel: string;
    heroSummary: string;
    quickAnswerHeading: string;
    quickAnswerBody: string;
    tableHeading: string;
    tableLead: string;
    experiments: PracticalExperimentRow[];
    previews: PracticalPreviewImg[];
    faqs: PracticalFaq[];
    references: string[];
    seoDescription: string;
    keywords: string[];
    aboutTopics: string[];
    citations: string[];
    datePublished?: string;
}

export function PracticalManualPage(p: PracticalManualProps) {
    const drivePreviewUrl = `https://drive.google.com/file/d/${p.driveFileId}/view`;
    const driveDownloadUrl = `https://drive.google.com/uc?export=download&id=${p.driveFileId}`;
    const apiDownloadUrl = `/api/pdfs/download/?id=${p.apiPdfId}`;
    const directPdfUrl = p.localPdfPath ? p.localPdfPath : apiDownloadUrl;
    const directPdfAbsUrl = p.localPdfPath
        ? (/^https?:\/\//i.test(p.localPdfPath) ? p.localPdfPath : absUrl(p.localPdfPath))
        : driveDownloadUrl;
    const published = p.datePublished || "2026-12-23";

    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
        { name: `${p.code} Practical File PDF`, href: p.pagePath },
    ];

    const digitalDocSchema = {
        "@context": "https://schema.org",
        "@type": ["DigitalDocument", "LearningResource"],
        name: `${p.code} ${p.subjectTitle} Practical File (${p.pages}-Page Lab Manual)`,
        alternateName: `B.Pharm Semester 1 ${p.subjectTitle} Practical Manual PDF`,
        description: p.seoDescription,
        url: absUrl(p.pagePath),
        encodingFormat: "application/pdf",
        contentUrl: directPdfAbsUrl,
        fileSize: p.fileSize,
        numberOfPages: p.pages,
        inLanguage: "en-IN",
        educationalLevel: "Undergraduate — B.Pharm Semester 1",
        learningResourceType: "Laboratory Manual",
        isAccessibleForFree: true,
        license: absUrl("/terms/"),
        datePublished: published,
        dateModified: published,
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: absUrl(p.pagePath),
        },
        author: {
            "@type": "Organization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode Academic Editorial Board",
            url: absUrl("/about/"),
        },
        publisher: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode",
            url: absUrl("/"),
        },
        thumbnailUrl: absUrl(p.previews[0].src),
        about: {
            "@type": "Course",
            name: `${p.subjectTitle} (Practical)`,
            courseCode: p.code,
            numberOfCredits: 1,
        },
    };

    const previewImagesSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `${p.code} ${p.subjectTitle} Practical File Preview Pages`,
        itemListElement: p.previews.map((img, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": "ImageObject",
                contentUrl: absUrl(img.src),
                url: `${absUrl(p.pagePath)}#preview`,
                name: img.title,
                caption: img.caption,
                encodingFormat: "image/webp",
                width: 952,
                height: 1348,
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
    };

    return (
        <article className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: p.h1,
                    description: p.seoDescription,
                    url: p.pagePath,
                    datePublished: published,
                    dateModified: published,
                    imageUrl: p.previews[0].src,
                    reviewedBy: "PharmaCode Academic Editorial Board",
                    citations: p.citations,
                    about: p.aboutTopics,
                    keywords: p.keywords,
                })}
            />
            <JsonLd data={digitalDocSchema} />
            <JsonLd data={previewImagesSchema} />
            <JsonLd data={faqSchema(p.faqs)} />

            <Breadcrumb items={breadcrumbs} />

            {/* HERO */}
            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#1A2B6B] via-[#2840A0] to-[#4C6EF5] p-6 sm:p-9 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-white/15 font-mono text-[11px] font-bold tracking-wide">
                        {p.code} · B.Pharm Sem I
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#10B981] text-white text-[11px] font-bold uppercase tracking-wider">
                        100% Free PDF
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold">
                        PCI 2026 NEP-2020 · {p.pages} Pages · {p.fileSize}
                    </span>
                </div>

                <h1 className="font-display text-[24px] sm:text-[33px] font-black leading-[1.18] mb-3">
                    {p.h1}
                </h1>

                <p className="article-summary font-sans text-[14px] sm:text-[15.5px] text-white/90 max-w-[760px] leading-relaxed mb-5">
                    {p.heroSummary}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-5">
                    <a
                        href={directPdfUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] bg-white px-6 py-3 font-sans text-[14px] font-extrabold text-[#1A2B6B] shadow-md transition-all hover:bg-[#F0F4FF] active:scale-[0.98]"
                    >
                        <Download size={18} />
                        Open &amp; Download Free PDF ({p.fileSize})
                    </a>
                    <a
                        href={p.localPdfPath ? directPdfUrl : drivePreviewUrl}
                        download={p.localPdfPath ? "" : undefined}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] border border-white/40 bg-white/10 px-5 py-3 font-sans text-[14px] font-bold text-white transition-all hover:bg-white/20 active:scale-[0.98]"
                    >
                        <ExternalLink size={16} />
                        {p.localPdfPath ? "Direct PDF Download" : "Preview on Google Drive"}
                    </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-white/80 font-sans">
                    <span>Published: Dec 23, 2026</span>
                    <span>•</span>
                    <span>Updated: Dec 23, 2026</span>
                    <span>•</span>
                    <span>Reviewed by PharmaCode Academic Editorial Board</span>
                </div>
            </header>

            {/* QUICK ANSWER (AEO) */}
            <section className="mb-8 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] sm:text-[21px] font-extrabold text-[#1A2B6B] mb-2">
                    {p.quickAnswerHeading}
                </h2>
                <p className="answer-block font-sans text-[14px] text-[#334155] leading-[1.7] mb-4">
                    {p.quickAnswerBody}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[16px] font-extrabold text-[#1A2B6B]">{p.code}</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">Course Code</p>
                    </div>
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[15px] font-extrabold text-[#1A2B6B]">{p.experimentLabel}</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">PCI Experiments</p>
                    </div>
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[16px] font-extrabold text-[#1A2B6B]">{p.pages} Pages</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">{p.hours} Lab Hours</p>
                    </div>
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[16px] font-extrabold text-[#10B981]">₹0 Free</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">No Login Required</p>
                    </div>
                </div>
            </section>

            {/* PREVIEW GALLERY */}
            <section id="preview" className="mb-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                    <h2 className="font-display text-[20px] sm:text-[23px] font-extrabold text-[#1A2B6B] flex items-center gap-2">
                        <FileText size={20} className="text-[#4C6EF5]" />
                        Preview Pages Inside the PDF
                    </h2>
                    <span className="font-sans text-[12px] font-semibold text-[#6B7FA3]">{p.previews.length} of {p.pages} pages</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {p.previews.map((img) => (
                        <figure key={img.src} className="overflow-hidden rounded-[16px] border border-[#E8EDFF] bg-white shadow-sm">
                            <div className="relative w-full aspect-[952/1348] bg-[#F8FAFF]">
                                <Image
                                    src={img.src}
                                    alt={img.alt}
                                    width={952}
                                    height={1348}
                                    sizes="(max-width: 640px) 100vw, 460px"
                                    className="w-full h-auto object-contain"
                                />
                            </div>
                            <figcaption className="p-3.5 border-t border-[#F0F4FF]">
                                <p className="font-display text-[13.5px] font-bold text-[#1A2B6B]">{img.title}</p>
                                <p className="font-sans text-[12px] text-[#6B7FA3] leading-snug mt-0.5">{img.caption}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            {/* EXPERIMENTS TABLE */}
            <section className="mb-10">
                <h2 className="font-display text-[20px] sm:text-[23px] font-extrabold text-[#1A2B6B] mb-2">
                    {p.tableHeading}
                </h2>
                <p className="answer-block font-sans text-[14px] text-[#4B5563] leading-[1.65] mb-4">
                    {p.tableLead}
                </p>
                <div className="overflow-x-auto rounded-[14px] border border-[#E8EDFF] bg-white shadow-sm">
                    <table className="w-full text-left border-collapse font-sans text-[13px]">
                        <thead>
                            <tr className="bg-[#F0F4FF] text-[#1A2B6B] border-b border-[#DBEAFE]">
                                <th className="py-3 px-3.5 font-bold w-12">No.</th>
                                <th className="py-3 px-3.5 font-bold">Experiment / Activity Title</th>
                                <th className="py-3 px-3.5 font-bold w-16">CO</th>
                                <th className="py-3 px-3.5 font-bold w-20">Pages</th>
                            </tr>
                        </thead>
                        <tbody>
                            {p.experiments.map((exp, idx) => (
                                <tr key={exp.no} className={idx % 2 === 0 ? "bg-white border-b border-[#F0F4FF]" : "bg-[#FAFCFF] border-b border-[#F0F4FF]"}>
                                    <td className="py-2.5 px-3.5 font-mono font-bold text-[#4C6EF5]">{exp.no}</td>
                                    <td className="py-2.5 px-3.5 text-[#1E293B] font-medium">{exp.name}</td>
                                    <td className="py-2.5 px-3.5 font-mono text-[12px] text-[#6B7FA3]">{exp.co}</td>
                                    <td className="py-2.5 px-3.5 font-mono text-[12px] text-[#475569]">{exp.pages}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* SECOND CTA */}
            <section className="mb-10 rounded-[18px] border border-[#C7D2FE] bg-[#F0F4FF] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="font-display text-[18px] font-extrabold text-[#1A2B6B]">
                        Download your free {p.code} Practical File PDF
                    </h2>
                    <p className="font-sans text-[13px] text-[#475569] mt-0.5">
                        {p.localPdfPath ? "Direct PharmaCode PDF" : "Direct Google Drive PDF"} · {p.pages} pages · {p.fileSize} · Printable A4 layout
                    </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                    <a
                        href={directPdfUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#1A2B6B] px-5 py-2.5 font-sans text-[13px] font-bold text-white shadow-sm hover:bg-[#2840A0] transition-colors"
                    >
                        <Download size={15} />
                        Open / Download PDF
                    </a>
                    <Link
                        href={p.syllabusPath}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[12px] border border-[#4C6EF5]/40 bg-white px-4 py-2.5 font-sans text-[13px] font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] transition-colors"
                    >
                        <BookOpen size={15} />
                        {p.code} Syllabus
                    </Link>
                </div>
            </section>

            {/* FAQS */}
            <section className="mb-10 rounded-[16px] border border-[#E8EDFF] bg-white p-5 sm:p-6 shadow-sm">
                <h2 className="font-display text-[19px] sm:text-[21px] font-extrabold text-[#1A2B6B] mb-4">
                    Frequently Asked Questions — {p.code} Practical PDF
                </h2>
                <div className="space-y-4">
                    {p.faqs.map((faq) => (
                        <div key={faq.q} className="border-b border-[#F0F4FF] pb-3.5 last:border-b-0 last:pb-0">
                            <h3 className="font-display text-[14.5px] font-bold text-[#1A2B6B] mb-1">
                                {faq.q}
                            </h3>
                            <p className="faq-answer font-sans text-[13.5px] text-[#4B5563] leading-[1.65]">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* REFERENCES */}
            <section className="mb-8 rounded-[16px] border border-[#E8EDFF] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[17px] font-extrabold text-[#1A2B6B] flex items-center gap-2 mb-3">
                    <GraduationCap size={18} className="text-[#4C6EF5]" />
                    Official References &amp; Standards Cited
                </h2>
                <ol className="list-decimal list-inside space-y-1.5 font-sans text-[13px] text-[#475569] leading-[1.6]">
                    <li>
                        <a href="https://pci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                            <cite className="not-italic">Pharmacy Council of India (PCI) — B.Pharm Syllabus 2026 (NEP-2020)</cite>
                        </a>, Semester I, {p.code}.
                    </li>
                    {p.references.map((r) => (
                        <li key={r}>
                            <cite className="not-italic">{r}</cite>
                        </li>
                    ))}
                </ol>
                <p className="mt-4 pt-3 border-t border-[#F0F4FF] font-sans text-[12px] text-[#6B7FA3]">
                    Academic Note: PharmaCode provides educational practical manuals strictly for B.Pharm academic study and exam preparation. Always perform lab experiments under faculty supervision following college SOPs.
                </p>
            </section>

            {/* INTERNAL LINKS */}
            <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                    href="/blog/bpharm-1st-semester-nep-2020-notes-study-plan/"
                    className="flex items-center justify-between gap-3 rounded-[14px] border border-[#E8EDFF] bg-white p-4 hover:border-[#4C6EF5] transition-colors"
                >
                    <div>
                        <p className="font-mono text-[10px] font-bold text-[#4C6EF5] uppercase">Sem 1 Guide</p>
                        <p className="font-display text-[14px] font-bold text-[#1A2B6B]">All B.Pharm 1st Sem Subjects &amp; Notes</p>
                    </div>
                    <ArrowRight size={16} className="text-[#4C6EF5] shrink-0" />
                </Link>
                <Link
                    href="/notes/"
                    className="flex items-center justify-between gap-3 rounded-[14px] border border-[#E8EDFF] bg-white p-4 hover:border-[#4C6EF5] transition-colors"
                >
                    <div>
                        <p className="font-mono text-[10px] font-bold text-[#10B981] uppercase">PDF Hub</p>
                        <p className="font-display text-[14px] font-bold text-[#1A2B6B]">Browse All Free B.Pharm Practical &amp; Note PDFs</p>
                    </div>
                    <ArrowRight size={16} className="text-[#4C6EF5] shrink-0" />
                </Link>
            </div>

            <PlayStoreBanner campaign={`practical_${p.code}_banner`} variant="sem1" subjectCode={p.code} semesterNum={1} />
        </article>
    );
}
