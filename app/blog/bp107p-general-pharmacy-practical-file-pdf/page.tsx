import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { R2_PDF_BASE } from "@/lib/sem1-notes";
import {
    Download,
    ExternalLink,
    FileText,
    CheckCircle2,
    FlaskConical,
    BookOpen,
    ShieldCheck,
    AlertTriangle,
    ArrowRight,
    GraduationCap,
} from "lucide-react";

const PAGE_PATH = "/blog/bp107p-general-pharmacy-practical-file-pdf/";
const LOCAL_PDF_PATH = `${R2_PDF_BASE}/pdfs/bp107p-general-pharmacy-practical-file-pci-2026.pdf`;
const BP107P_SYLLABUS_URL = "/syllabus/semester-1/bp107p-general-pharmacy-practical/";

const PREVIEW_IMAGES = [
    {
        src: "/images/bp107p-preview/bp107p-general-pharmacy-practical-file-cover.webp",
        alt: "BP107P General Pharmacy Practical File PDF cover page for B.Pharm Semester 1 PCI NEP 2020",
        title: "Cover Page & Lab Manual Overview",
        caption: "42-page full A4 handwritten-style lab manual aligned with PCI 2026 NEP-2020.",
    },
    {
        src: "/images/bp107p-preview/bp107p-general-pharmacy-practical-index-16-experiments.webp",
        alt: "BP107P General Pharmacy Practical master index listing all 16 official PCI experiments and bonus sheets",
        title: "Master Index — All 16 Experiments",
        caption: "Clickable PDF index covering Calculations, Liquids, Syrups, Powders, Suppositories & Ointments.",
    },
    {
        src: "/images/bp107p-preview/bp107p-lab-apparatus-dispensing-label-sieve-rules.webp",
        alt: "BP107P lab apparatus sketches, dispensing label anatomy, sieve grade table and safety rules",
        title: "Lab Apparatus, Labels & Sieve Table",
        caption: "10 essential tools, 6-part official dispensing label guide, sieve numbers & safety do's/don'ts.",
    },
    {
        src: "/images/bp107p-preview/bp107p-ammonium-acetate-solution-ip-experiment-preview.webp",
        alt: "Sample 2-page lab spread for Strong Solution of Ammonium Acetate IP in BP107P practical file",
        title: "Sample 2-Page Spread (Exp 2)",
        caption: "Left page gives Aim, Theory, Diagram & Formula table; right page has Steps, Label & Viva Q&A.",
    },
];

const EXPERIMENTS = [
    { no: "1", name: "Pharmaceutical Calculations (Alligation & Dilution)", co: "CO1", pages: "6–8" },
    { no: "2", name: "Strong Solution of Ammonium Acetate – IP", co: "CO2", pages: "9–10" },
    { no: "3", name: "Cresol with Soap Solution (Lysol) – IP", co: "CO2", pages: "11–12" },
    { no: "4", name: "Lugol's Solution (Aqueous Iodine) – BPC", co: "CO2", pages: "13–14" },
    { no: "5", name: "Simple Syrup – IP (66.7% w/w)", co: "CO2", pages: "15–16" },
    { no: "6", name: "Oral Rehydration Salts (ORS) Powder – WHO", co: "CO3", pages: "17–18" },
    { no: "7", name: "Effervescent Granules – IP", co: "CO3", pages: "19–20" },
    { no: "8", name: "Dusting Powder – IP", co: "CO3", pages: "21–22" },
    { no: "9", name: "Divided Powders (Chartulae) – IP", co: "CO3", pages: "23–24" },
    { no: "10", name: "Glycerogelatin Suppository – BPC", co: "CO4", pages: "25–26" },
    { no: "11", name: "Cocoa Butter (Theobroma Oil) Suppository – IP", co: "CO4", pages: "27–28" },
    { no: "12", name: "Zinc Oxide Suppository – IP (DV = 4.7)", co: "CO4", pages: "29–30" },
    { no: "13", name: "Sulphur Ointment – IP (10% w/w)", co: "CO4", pages: "31–32" },
    { no: "14", name: "Non-Staining Iodine Ointment – BPC", co: "CO4", pages: "33–34" },
    { no: "15", name: "Iodine Gargle – BPC", co: "CO2", pages: "35–36" },
    { no: "16", name: "Chlorhexidine Mouthwash – IP (0.2% w/v)", co: "CO2", pages: "37–38" },
    { no: "B1", name: "Bonus: Compendium of Marketed Dosage Forms", co: "CO5", pages: "39" },
    { no: "B2", name: "Bonus: One-Page Viva Cheat Sheet", co: "—", pages: "40" },
];

const SIEVE_GRADES = [
    { grade: "Coarse", sieve: "10 / 12", usedIn: "Effervescent granules (wet)" },
    { grade: "Moderately fine", sieve: "40 / 44", usedIn: "ORS powder blend" },
    { grade: "Fine", sieve: "80 / 85", usedIn: "Divided powders (Chartulae)" },
    { grade: "Very fine", sieve: "100 / 120", usedIn: "Dusting powder, Sulphur, ZnO" },
];

const FAQS = [
    {
        q: "Is the BP107P General Pharmacy Practical File PDF free to download?",
        a: "Yes. The complete 42-page BP107P General Pharmacy (Practical) file is 100% free to download directly as a PDF on PharmaCode or preview in Google Drive without login, signup, or payment.",
    },
    {
        q: "How many experiments are covered in BP107P under PCI 2026 NEP-2020?",
        a: "This practical file covers all 16 official PCI experiments across 7 categories: pharmaceutical calculations, solutions, syrups, powders and granules, suppositories, semisolids (ointments), and gargles/mouthwashes, plus a marketed dosage forms compendium and a one-page viva cheat sheet.",
    },
    {
        q: "What is the marks distribution for BP107P General Pharmacy (Practical)?",
        a: "Under PCI B.Pharm 2026 (NEP-2020) Semester I, BP107P carries 1 credit (0-0-3, 45 laboratory hours) and 50 total marks: 20 marks internal sessional examination (3 hours) and 30 marks end-semester external practical examination (3 hours).",
    },
    {
        q: "Can I print this BP107P PDF directly for my college practical record?",
        a: "Yes. The PDF is formatted in full A4 layout with a printable Student Record & Certificate front page (page 2), clickable Master Index with Date and Signature columns, 2-page lab spreads for Experiments 2 to 16, and official dispensing label templates.",
    },
    {
        q: "Which pharmacopoeial references are used in BP107P preparations?",
        a: "Preparations follow official standards from the Indian Pharmacopoeia (IP), British Pharmaceutical Codex (BPC), and World Health Organization (WHO) ORS formulation guidelines, along with Cooper and Gunn's Dispensing for Pharmaceutical Students.",
    },
];

export const metadata: Metadata = {
    title: "BP107P General Pharmacy Practical File PDF Free (42 Pages)",
    description:
        "Free download: 42-page BP107P General Pharmacy Practical File PDF (B.Pharm Sem 1, PCI 2026 NEP-2020). All 16 experiments, dispensing labels, sieve table & viva answers.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP107P general pharmacy practical file pdf",
        "general pharmacy practical manual pdf free download",
        "B.Pharm 1st semester practical file pdf",
        "BP107P practical viva questions and answers",
        "PCI NEP 2020 BP107P practical syllabus",
        "strong solution of ammonium acetate IP practical",
        "simple syrup IP 66.7 w/w practical",
        "WHO ORS powder practical preparation",
        "zinc oxide suppository displacement value 4.7",
        "cresol with soap solution lysol IP practical",
        "sulphur ointment IP 10 percent practical",
    ],
    ...buildSocialMetadata({
        title: "BP107P General Pharmacy Practical File PDF — Free Download (42 Pages)",
        description:
            "Complete 42-page A4 handwritten-style lab manual for B.Pharm Semester 1 (BP107P) with all 16 official PCI experiments, dispensing labels & viva cheat sheet.",
        path: PAGE_PATH,
        imagePath: "/images/bp107p-preview/bp107p-general-pharmacy-practical-file-cover.webp",
        imageAlt: "BP107P General Pharmacy Practical File PDF Cover — PharmaCode",
        type: "article",
    }),
};

export default function Bp107pPracticalFilePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Notes", href: "/notes/" },
        { name: "BP107P General Pharmacy Practical File PDF", href: PAGE_PATH },
    ];

    const digitalDocSchema = {
        "@context": "https://schema.org",
        "@type": ["DigitalDocument", "LearningResource"],
        name: "BP107P General Pharmacy Practical File (42-Page Lab Manual)",
        alternateName: "B.Pharm Semester 1 General Pharmacy Practical Manual PDF",
        description:
            "Free 42-page A4 handwritten-style practical file covering all 16 official PCI B.Pharm 2026 NEP-2020 BP107P experiments, dispensing labels, sieve table, Student Record & Certificate page, and one-page viva cheat sheet.",
        url: absUrl(PAGE_PATH),
        encodingFormat: "application/pdf",
        contentUrl: LOCAL_PDF_PATH,
        fileSize: "5.64 MB",
        numberOfPages: 42,
        inLanguage: "en-IN",
        educationalLevel: "Undergraduate — B.Pharm Semester 1",
        learningResourceType: "Laboratory Manual",
        isAccessibleForFree: true,
        license: absUrl("/terms/"),
        datePublished: "2026-12-22",
        dateModified: "2026-12-22",
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: absUrl(PAGE_PATH),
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
        thumbnailUrl: absUrl("/images/bp107p-preview/bp107p-general-pharmacy-practical-file-cover.webp"),
        about: {
            "@type": "Course",
            name: "General Pharmacy (Practical)",
            courseCode: "BP107P",
            numberOfCredits: 1,
        },
    };

    const previewImagesSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "BP107P General Pharmacy Practical File Preview Pages",
        itemListElement: PREVIEW_IMAGES.map((img, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
                "@type": "ImageObject",
                contentUrl: absUrl(img.src),
                url: `${absUrl(PAGE_PATH)}#preview`,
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
                    title: "BP107P General Pharmacy Practical File PDF — Free Download (42 Pages)",
                    description:
                        "Complete 42-page BP107P General Pharmacy (Practical) PDF lab manual for B.Pharm Semester 1 under PCI 2026 NEP-2020 with all 16 official experiments, labels, and viva cheat sheet.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-22",
                    dateModified: "2026-12-22",
                    imageUrl: "/images/bp107p-preview/bp107p-general-pharmacy-practical-file-cover.webp",
                    reviewedBy: "PharmaCode Academic Editorial Board",
                    citations: [
                        "https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf",
                        "https://www.who.int/",
                    ],
                    about: [
                        "BP107P General Pharmacy Practical",
                        "B.Pharm Semester 1",
                        "PCI NEP 2020 Curriculum",
                        "Pharmaceutical Compounding",
                    ],
                    keywords: [
                        "BP107P practical file PDF",
                        "general pharmacy practical manual",
                        "B.Pharm 1st semester practical PDF free download",
                        "PCI 2026 NEP 2020",
                    ],
                })}
            />
            <JsonLd data={digitalDocSchema} />
            <JsonLd data={previewImagesSchema} />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            {/* ── HERO ── */}
            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#1A2B6B] via-[#2840A0] to-[#4C6EF5] p-6 sm:p-9 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-white/15 font-mono text-[11px] font-bold tracking-wide">
                        BP107P · B.Pharm Sem I
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#10B981] text-white text-[11px] font-bold uppercase tracking-wider">
                        100% Free PDF
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold">
                        PCI 2026 NEP-2020 · 42 Pages · 5.64 MB
                    </span>
                </div>

                <h1 className="font-display text-[25px] sm:text-[34px] font-black leading-[1.18] mb-3">
                    BP107P General Pharmacy Practical File PDF — Free Download
                </h1>

                <p className="article-summary font-sans text-[14px] sm:text-[15.5px] text-white/90 max-w-[760px] leading-relaxed mb-5">
                    Download the complete 42-page handwritten-style <strong>General Pharmacy (Practical) — BP107P</strong> lab manual for B.Pharm Semester 1. Includes all 16 official PCI experiments in 2-page lab spreads, official dispensing labels, Student Record &amp; Certificate page, sieve grade table, and a one-page viva cheat sheet.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 mb-5">
                    <a
                        href={LOCAL_PDF_PATH}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] bg-white px-6 py-3 font-sans text-[14px] font-extrabold text-[#1A2B6B] shadow-md transition-all hover:bg-[#F0F4FF] active:scale-[0.98]"
                    >
                        <Download size={18} />
                        Open &amp; Download Free PDF (5.64 MB)
                    </a>
                    <a
                        href={LOCAL_PDF_PATH}
                        download=""
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] border border-white/40 bg-white/10 px-5 py-3 font-sans text-[14px] font-bold text-white transition-all hover:bg-white/20 active:scale-[0.98]"
                    >
                        <ExternalLink size={16} />
                        Direct PDF Download
                    </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-white/80 font-sans">
                    <span>Published: Dec 22, 2026</span>
                    <span>•</span>
                    <span>Updated: Dec 22, 2026</span>
                    <span>•</span>
                    <span>Reviewed by PharmaCode Academic Editorial Board</span>
                </div>
            </header>

            {/* ── QUICK ANSWER BLOCK (AEO) ── */}
            <section className="mb-8 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] sm:text-[21px] font-extrabold text-[#1A2B6B] mb-2">
                    What is inside the BP107P General Pharmacy Practical File PDF?
                </h2>
                <p className="answer-block font-sans text-[14px] text-[#334155] leading-[1.7] mb-4">
                    The BP107P General Pharmacy Practical File PDF is a 42-page, print-ready A4 laboratory manual for B.Pharm Semester 1 under the{" "}
                    <a href="https://pci.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#4C6EF5] underline">
                        <cite className="not-italic">PCI B.Pharm 2026 NEP-2020</cite>
                    </a>{" "}
                    syllabus (1 credit, 45 hours, 50 marks). It covers all 16 prescribed experiments—from alligation calculations and IP/BPC solutions to WHO ORS, suppositories, and ointments—plus dispensing labels and viva answers.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[16px] font-extrabold text-[#1A2B6B]">BP107P</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">Course Code</p>
                    </div>
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[16px] font-extrabold text-[#1A2B6B]">16 + 3</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">Experiments &amp; Bonus</p>
                    </div>
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[16px] font-extrabold text-[#1A2B6B]">42 Pages</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">A4 Print-Ready PDF</p>
                    </div>
                    <div className="rounded-[12px] bg-white border border-[#E8EDFF] p-3">
                        <p className="font-mono text-[16px] font-extrabold text-[#10B981]">₹0 Free</p>
                        <p className="font-sans text-[11px] text-[#6B7FA3]">No Login Required</p>
                    </div>
                </div>
            </section>

            {/* ── VISUAL PREVIEW GALLERY (Google Images + Trust) ── */}
            <section id="preview" className="mb-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                    <h2 className="font-display text-[20px] sm:text-[23px] font-extrabold text-[#1A2B6B] flex items-center gap-2">
                        <FileText size={20} className="text-[#4C6EF5]" />
                        Preview Pages Inside the PDF
                    </h2>
                    <span className="font-sans text-[12px] font-semibold text-[#6B7FA3]">4 of 42 pages</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PREVIEW_IMAGES.map((img) => (
                        <figure
                            key={img.src}
                            className="overflow-hidden rounded-[16px] border border-[#E8EDFF] bg-white shadow-sm"
                        >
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

            {/* ── COMPLETE 16-EXPERIMENT INDEX TABLE (≤4 columns per AEO rules) ── */}
            <section className="mb-10">
                <h2 className="font-display text-[20px] sm:text-[23px] font-extrabold text-[#1A2B6B] mb-2">
                    Which experiments are included in BP107P General Pharmacy Practical?
                </h2>
                <p className="answer-block font-sans text-[14px] text-[#4B5563] leading-[1.65] mb-4">
                    All 16 official PCI experiments are mapped to Course Outcomes CO1 through CO5. Experiments 2 to 16 use a clean 2-page spread format: Aim, Theory, Diagram, and Formula table on the left page, followed by Procedure, Observation blanks, Dispensing Label, Precautions, and Viva Q&amp;As on the right page.
                </p>

                <div className="overflow-x-auto rounded-[14px] border border-[#E8EDFF] bg-white shadow-sm">
                    <table className="w-full text-left border-collapse font-sans text-[13px]">
                        <thead>
                            <tr className="bg-[#F0F4FF] text-[#1A2B6B] border-b border-[#DBEAFE]">
                                <th className="py-3 px-3.5 font-bold w-12">No.</th>
                                <th className="py-3 px-3.5 font-bold">Experiment Title</th>
                                <th className="py-3 px-3.5 font-bold w-16">CO</th>
                                <th className="py-3 px-3.5 font-bold w-20">Pages</th>
                            </tr>
                        </thead>
                        <tbody>
                            {EXPERIMENTS.map((exp, idx) => (
                                <tr
                                    key={exp.no}
                                    className={idx % 2 === 0 ? "bg-white border-b border-[#F0F4FF]" : "bg-[#FAFCFF] border-b border-[#F0F4FF]"}
                                >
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

            {/* ── SIEVE GRADES & LAB SAFETY (Quick Revision Value) ── */}
            <section className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-[16px] border border-[#E8EDFF] bg-white p-5 shadow-sm">
                    <h2 className="font-display text-[17px] font-extrabold text-[#1A2B6B] flex items-center gap-2 mb-3">
                        <FlaskConical size={18} className="text-[#4C6EF5]" />
                        Sieve Grades Used in BP107P
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse font-sans text-[12.5px]">
                            <thead>
                                <tr className="border-b border-[#E8EDFF] text-[#1A2B6B]">
                                    <th className="py-2 pr-2 font-bold">Powder Grade</th>
                                    <th className="py-2 px-2 font-bold">Sieve No.</th>
                                    <th className="py-2 pl-2 font-bold">Used In</th>
                                </tr>
                            </thead>
                            <tbody>
                                {SIEVE_GRADES.map((row) => (
                                    <tr key={row.grade} className="border-b border-[#F0F4FF] last:border-b-0">
                                        <td className="py-2 pr-2 font-medium text-[#1E293B]">{row.grade}</td>
                                        <td className="py-2 px-2 font-mono font-bold text-[#4C6EF5]">{row.sieve}</td>
                                        <td className="py-2 pl-2 text-[#475569]">{row.usedIn}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="rounded-[16px] border border-[#E8EDFF] bg-white p-5 shadow-sm">
                    <h2 className="font-display text-[17px] font-extrabold text-[#1A2B6B] flex items-center gap-2 mb-3">
                        <ShieldCheck size={18} className="text-[#10B981]" />
                        Key Lab Safety Rules (Do&apos;s &amp; Don&apos;ts)
                    </h2>
                    <ul className="space-y-2 font-sans text-[12.5px] text-[#334155]">
                        <li className="flex items-start gap-2">
                            <CheckCircle2 size={15} className="text-[#10B981] shrink-0 mt-0.5" />
                            <span>Wear a clean lab coat, closed shoes, and zero the balance before weighing.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle2 size={15} className="text-[#10B981] shrink-0 mt-0.5" />
                            <span>Paste the official 6-part dispensing label immediately after filling the bottle.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <AlertTriangle size={15} className="text-[#F59E0B] shrink-0 mt-0.5" />
                            <span>Never pipette acids, ammonia, or cresol by mouth; never pour water into strong acid.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <AlertTriangle size={15} className="text-[#F59E0B] shrink-0 mt-0.5" />
                            <span>Never heat cocoa butter above 36°C during suppository moulding.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <AlertTriangle size={15} className="text-[#F59E0B] shrink-0 mt-0.5" />
                            <span>Keep iodine and ammonia bottles tightly closed to prevent loss of strength.</span>
                        </li>
                    </ul>
                </div>
            </section>

            {/* ── SECOND DOWNLOAD CTA ── */}
            <section className="mb-10 rounded-[18px] border border-[#C7D2FE] bg-[#F0F4FF] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="font-display text-[18px] font-extrabold text-[#1A2B6B]">
                        Ready to download your free BP107P Practical File?
                    </h2>
                    <p className="font-sans text-[13px] text-[#475569] mt-0.5">
                        Direct PharmaCode PDF · 42 pages · 5.64 MB · Printable A4 layout
                    </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                    <a
                        href={LOCAL_PDF_PATH}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#1A2B6B] px-5 py-2.5 font-sans text-[13px] font-bold text-white shadow-sm hover:bg-[#2840A0] transition-colors"
                    >
                        <Download size={15} />
                        Open / Download PDF
                    </a>
                    <Link
                        href={BP107P_SYLLABUS_URL}
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[12px] border border-[#4C6EF5]/40 bg-white px-4 py-2.5 font-sans text-[13px] font-bold text-[#1A2B6B] hover:bg-[#EEF2FF] transition-colors"
                    >
                        <BookOpen size={15} />
                        BP107P Syllabus
                    </Link>
                </div>
            </section>

            {/* ── FAQS (1:1 Schema Parity) ── */}
            <section className="mb-10 rounded-[16px] border border-[#E8EDFF] bg-white p-5 sm:p-6 shadow-sm">
                <h2 className="font-display text-[19px] sm:text-[21px] font-extrabold text-[#1A2B6B] mb-4">
                    Frequently Asked Questions — BP107P Practical PDF
                </h2>
                <div className="space-y-4">
                    {FAQS.map((faq) => (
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

            {/* ── REFERENCES & E-E-A-T ── */}
            <section className="mb-8 rounded-[16px] border border-[#E8EDFF] bg-white p-5 sm:p-6">
                <h2 className="font-display text-[17px] font-extrabold text-[#1A2B6B] flex items-center gap-2 mb-3">
                    <GraduationCap size={18} className="text-[#4C6EF5]" />
                    Official References &amp; Standards Cited
                </h2>
                <ol className="list-decimal list-inside space-y-1.5 font-sans text-[13px] text-[#475569] leading-[1.6]">
                    <li>
                        <a href="https://pci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                            <cite className="not-italic">Pharmacy Council of India (PCI) — B.Pharm Syllabus 2026 (NEP-2020)</cite>
                        </a>, Semester I, BP107P (pp. 56–57).
                    </li>
                    <li>
                        <cite className="not-italic">Indian Pharmacopoeia Commission (IPC)</cite>, Indian Pharmacopoeia, Ghaziabad, India.
                    </li>
                    <li>
                        <cite className="not-italic">British Pharmacopoeia Commission</cite>, British Pharmaceutical Codex (BPC), London.
                    </li>
                    <li>
                        <a href="https://www.who.int/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                            <cite className="not-italic">World Health Organization (WHO)</cite>
                        </a>, Oral Rehydration Salts (ORS) Formulation Guidelines.
                    </li>
                    <li>
                        Carter, S.J., <cite className="not-italic">Cooper and Gunn&apos;s Dispensing for Pharmaceutical Students</cite>, 12th ed., CBS Publishers.
                    </li>
                </ol>
                <p className="mt-4 pt-3 border-t border-[#F0F4FF] font-sans text-[12px] text-[#6B7FA3]">
                    Academic Note: PharmaCode provides educational lab manuals strictly for B.Pharm academic study and exam preparation. Always perform compounding under faculty supervision in an authorized college pharmacy laboratory.
                </p>
            </section>

            {/* ── INTERNAL LINKS ── */}
            <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                    href="/blog/bpharm-1st-semester-nep-2020-notes-study-plan/"
                    className="flex items-center justify-between gap-3 rounded-[14px] border border-[#E8EDFF] bg-white p-4 hover:border-[#4C6EF5] transition-colors"
                >
                    <div>
                        <p className="font-mono text-[10px] font-bold text-[#4C6EF5] uppercase">Sem 1 Guide</p>
                        <p className="font-display text-[14px] font-bold text-[#1A2B6B]">All B.Pharm 1st Sem Subjects &amp; Free Notes</p>
                    </div>
                    <ArrowRight size={16} className="text-[#4C6EF5] shrink-0" />
                </Link>
                <Link
                    href="/notes/"
                    className="flex items-center justify-between gap-3 rounded-[14px] border border-[#E8EDFF] bg-white p-4 hover:border-[#4C6EF5] transition-colors"
                >
                    <div>
                        <p className="font-mono text-[10px] font-bold text-[#10B981] uppercase">PDF Hub</p>
                        <p className="font-display text-[14px] font-bold text-[#1A2B6B]">Browse All Free B.Pharm PDFs (Sem 1–8)</p>
                    </div>
                    <ArrowRight size={16} className="text-[#4C6EF5] shrink-0" />
                </Link>
            </div>

            <PlayStoreBanner campaign="bp107p-general-pharmacy-practical-file-pdf_banner" variant="sem1" subjectCode="BP107P" semesterNum={1} />
        </article>
    );
}
