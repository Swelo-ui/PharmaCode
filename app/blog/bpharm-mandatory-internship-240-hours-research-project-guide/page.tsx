import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";

const PAGE_PATH = "/blog/bpharm-mandatory-internship-240-hours-research-project-guide/";
const PCI_PDF_URL =
    "https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf";

export const metadata: Metadata = {
    title: "B.Pharm Internship (240 Hours) & Research Project Rules (PCI 2026 NEP)",
    description:
        "Official PCI 2026 NEP 2020 guide to B.Pharm mandatory internships (BP411I & BP612I: 240 hours, 100 marks) and final-year research projects (BP710RP & BP810RP: 150 marks, 60 book + 90 presentation, max 3 students, 25+ pages).",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "B.Pharm mandatory internship rules PCI",
        "B.Pharm 240 hours internship 2026",
        "B.Pharm internship marks distribution",
        "BP411I BP612I internship guide",
        "B.Pharm research project rules PCI",
        "BP710RP BP810RP marks distribution",
        "B.Pharm project report minimum pages",
        "B.Pharm industrial visit rules PCI 2026",
    ],
    ...buildSocialMetadata({
        title: "B.Pharm Internship (240 Hours) & Research Project Rules (PCI 2026 NEP)",
        description:
            "Exact marks split, hours, group size, report page count, and viva rules for B.Pharm internships and final-year projects straight from the official PCI 2026 PDF.",
        path: PAGE_PATH,
        imageAlt: "B.Pharm 240-Hour Internship and Final Year Research Project Rules PCI 2026",
        type: "article",
    }),
};

const INTERNSHIP_SPLIT = [
    { item: "Certificate and Report Submission", marks: "75", note: "Evaluated separately for each internship" },
    { item: "Presentation and Discussion (Viva)", marks: "25", note: "Individual understanding of training work" },
    { item: "Total per Internship", marks: "100", note: "Minimum 50/100 required to pass" },
];

const DISSERTATION_BOOK = [
    { part: "Objectives of the work undertaken", marks: "10", type: "Same for whole group" },
    { part: "Methodology adopted", marks: "20", type: "Same for whole group" },
    { part: "Results and discussion", marks: "20", type: "Same for whole group" },
    { part: "Conclusion and outcome", marks: "10", type: "Same for whole group" },
    { part: "Dissertation Book Total", marks: "60", type: "Group score" },
];

const PRESENTATION_MARKS = [
    { part: "Presentation of work", marks: "40", type: "Individual score" },
    { part: "Communication skills", marks: "20", type: "Individual score" },
    { part: "Question and answer (viva) skills", marks: "30", type: "Individual score" },
    { part: "Presentation Total", marks: "90", type: "Individual score" },
];

const INDUSTRY_REQUIREMENTS = [
    {
        title: "At least 1 industrial or field visit every year",
        body: "Under Section 23.1, colleges must take students to a facility involved in APIs, excipients, formulations, medical devices, food, cosmetics, a government/NABL-approved testing lab, or an NABH-accredited hospital. The same facility cannot be repeated in consecutive years.",
    },
    {
        title: "Individual visit reports count toward continuous marks",
        body: "Each student writes an individual report after the visit. Colleges evaluate these reports as part of continuous internal assessment in one core course each year, as decided by the Programme Committee.",
    },
    {
        title: "Minimum 10 college MoUs (5 with pharma industry)",
        body: "Section 23.2 requires every pharmacy institution to sign at least 10 formal Memorandums of Understanding (MoUs) with pharma companies, NABL/government testing labs, or NABH hospitals. At least 5 must be with pharmaceutical industries.",
    },
    {
        title: "Adopted village or ward community service",
        body: "Under Section 23.3, colleges must adopt a village or municipal ward for community activities such as prescription surveys, rational drug use awareness, and patient counselling.",
    },
];

const FAQS = [
    {
        q: "How many hours of internship are mandatory in B.Pharm under PCI 2026 NEP?",
        a: "Section 22 of the official PCI B.Pharm Syllabus 2026 (NEP 2020) requires at least 240 hours of practical training spread across two semesters. In the curriculum tables, mandatory internships carry 4 credits each in Semester IV (BP411I) and Semester VI (BP612I), with two separate reports submitted and evaluated.",
    },
    {
        q: "Where can I do my B.Pharm mandatory internship?",
        a: "PCI allows internships in a pharmaceutical, cosmetics, medical devices, or food industry, a hospital pharmacy, a community pharmacy, or another relevant approved field aligned with your course content. An external mentor supervises your work at the site.",
    },
    {
        q: "What is the marks split for the B.Pharm internship?",
        a: "Each internship carries 100 marks (and a 4-hour evaluation exam slot in the scheme). Out of 100, 75 marks are for your certificate and report submission, and 25 marks are for your presentation and discussion. You need 50/100 combined to pass.",
    },
    {
        q: "How many students can be in one B.Pharm final-year research project group?",
        a: "Section 21 allows a maximum of 3 students per project group. The bound dissertation report must be submitted in triplicate (3 copies) and be at least 25 typed pages long.",
    },
    {
        q: "Are research project marks the same for everyone in a group?",
        a: "No—only part of them. Out of 150 total marks, the 60 marks for the dissertation book are shared equally by all members of the group. The remaining 90 marks (Presentation 40, Communication 20, Q&A 30) are graded individually, so your own viva decides 60% of your project grade.",
    },
    {
        q: "Can my Semester VII and VIII research projects be on the same topic?",
        a: "Yes. Section 21 explicitly allows a continuous research theme starting in Semester VII (BP710RP, 6 credits) and continuing through Semester VIII (BP810RP, 6 credits). Appointed examiners evaluate the milestones completed by the end of Semester VII during that semester's final exam.",
    },
];

const PROSE = "font-sans text-[15px] text-[#334155] leading-[1.75] text-justify hyphens-auto";

export default function BpharmInternshipProjectGuidePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "B.Pharm Internship & Research Project Rules", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "B.Pharm Internship (240 Hours) & Research Project Rules (PCI 2026 NEP)",
                    description:
                        "Complete PCI 2026 NEP 2020 guide covering BP411I/BP612I mandatory internships (240 hours, 100 marks) and BP710RP/BP810RP research projects (150 marks, max 3 students, 25+ pages).",
                    url: PAGE_PATH,
                    datePublished: "2026-12-22",
                    dateModified: "2026-12-22",
                    reviewedBy: "PharmaCode Academic Editorial Board",
                    citations: [PCI_PDF_URL, "https://www.pci.nic.in/"],
                    about: [
                        "Pharmacy Council of India",
                        "Bachelor of Pharmacy Internship",
                        "BP411I",
                        "BP612I",
                        "BP710RP",
                        "BP810RP",
                        "B.Pharm Research Project",
                    ],
                    keywords: [
                        "B.Pharm mandatory internship rules PCI",
                        "B.Pharm 240 hours internship",
                        "B.Pharm research project rules PCI",
                        "BP710RP BP810RP marks distribution",
                    ],
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            {/* HEADER */}
            <header className="mt-5 mb-8 pb-6 border-b border-[#E2E8F0]">
                <p className="font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-[#4C6EF5] mb-2.5 text-left">
                    PCI 2026 NEP Guide · Practical &amp; Projects
                </p>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-[1.2] tracking-[-0.015em] mb-4 text-left">
                    B.Pharm Internship (240 Hours) &amp; Research Project Rules (PCI 2026 NEP)
                </h1>
                <p className={`article-summary ${PROSE} text-[#475569] mb-4`}>
                    Practical training and the final-year dissertation now carry 20 full credits under the 2026 NEP 2020 B.Pharm syllabus—almost 10% of your entire degree. Most students only hear half-accurate rules from seniors about hours, group sizes, or page counts. Here is the exact breakdown directly from Sections 21–23 of the official PCI 2026 PDF.
                </p>
                <p className="font-sans text-[12.5px] text-[#6B7FA3] text-left leading-relaxed">
                    Published Dec 22, 2026 · Source: Official PCI B.Pharm Syllabus 2026 (NEP 2020) PDF · By PharmaCode Editorial Team
                </p>

                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#F1F5F9]">
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Internship Hours</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">240 Hours</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Internship Marks</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">100 Each</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Project Marks</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">150 Each</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Group / Report</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">Max 3 / 25+ pg</dd>
                    </div>
                </dl>
            </header>

            {/* QUICK SUMMARY */}
            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-3 text-left">
                    Quick summary
                </h2>
                <ul className="space-y-2 font-sans text-[14.5px] text-[#334155] leading-[1.68] list-disc pl-5">
                    <li className="text-justify hyphens-auto">
                        <strong>Mandatory internships (BP411I &amp; BP612I):</strong> Minimum <strong>240 hours total</strong> spread across two semesters, 4 credits and 100 marks each (75 report + certificate, 25 presentation).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Research projects (BP710RP &amp; BP810RP):</strong> 6 credits and <strong>150 marks each</strong> in Semesters VII and VIII. You can continue one research topic across both semesters.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Project group &amp; report rules:</strong> Maximum <strong>3 students</strong> per group, typed &amp; bound report of at least <strong>25 pages</strong> submitted in <strong>3 copies (triplicate)</strong>.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Group vs individual marks:</strong> Out of 150, <strong>60 marks</strong> (book) are the same for the whole group; <strong>90 marks</strong> (presentation + viva) are graded individually.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Industrial visits:</strong> At least <strong>1 visit every year</strong> to a non-repeated facility, with an individual report counted in continuous assessment.
                    </li>
                </ul>
            </section>

            {/* 1. INTERNSHIP RULES */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    How do the 240-hour mandatory B.Pharm internships work?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#1E293B] leading-[1.72] text-justify hyphens-auto border-l-[3px] border-[#1A2B6B] pl-4 py-1 mb-3.5">
                    Under Section 22 of the PCI 2026 NEP 2020 regulations, every B.Pharm student must finish at least 240 hours of practical training across two semesters in an approved pharma, cosmetics, food, medical device, hospital, or community pharmacy setting. Two separate reports are evaluated at 100 marks each.
                </p>
                <p className={`${PROSE} mb-4`}>
                    In the semester tables, mandatory internships appear in{" "}
                    <Link href="/syllabus/semester-4/" className="text-[#2563EB] hover:underline font-medium">
                        Semester IV (BP411I)
                    </Link>{" "}
                    and{" "}
                    <Link href="/syllabus/semester-6/" className="text-[#2563EB] hover:underline font-medium">
                        Semester VI (BP612I)
                    </Link>
                    , worth 4 credits each. (Note: The glossary at the front of the PDF mentions 120 hours per stint—which matches 120 + 120 = 240 hours total across the two internships.)
                </p>

                <div className="rounded-xl border border-[#E2E8F0] overflow-hidden bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3 sm:p-3.5">Internship Evaluation Part</th>
                                <th className="p-3 sm:p-3.5 whitespace-nowrap">Marks</th>
                                <th className="p-3 sm:p-3.5">Details</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {INTERNSHIP_SPLIT.map((row, idx) => (
                                <tr key={row.item} className={idx === INTERNSHIP_SPLIT.length - 1 ? "bg-[#F8FAFC] font-bold text-[#1A2B6B]" : ""}>
                                    <td className="p-3 sm:p-3.5 font-medium text-[#1A2B6B]">{row.item}</td>
                                    <td className="p-3 sm:p-3.5 font-mono whitespace-nowrap">{row.marks}</td>
                                    <td className="p-3 sm:p-3.5">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Section 22 and Tables Xd, Xf, PCI 2026 PDF.
                </p>
            </section>

            {/* 2. RESEARCH PROJECT RULES */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    How is the final-year B.Pharm research project graded (150 marks)?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#1E293B] leading-[1.72] text-justify hyphens-auto border-l-[3px] border-[#1A2B6B] pl-4 py-1 mb-3.5">
                    Research projects in Semester VII (BP710RP) and Semester VIII (BP810RP) carry 6 credits and 150 marks each. Groups can have up to 3 students and must submit a bound 25+ page report in triplicate. Out of 150 marks, 60 go to the shared dissertation book and 90 to your individual presentation and viva.
                </p>
                <p className={`${PROSE} mb-4`}>
                    PCI encourages involving an <strong>external mentor</strong> from industry, a hospital, an NABL or CDSCO-approved lab, or an allied field. Both an internal and an external examiner appointed by the university evaluate the project during practical exams.
                </p>

                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2.5 text-left">
                    Part A: Dissertation Book (60 marks — same for all group members)
                </h3>
                <div className="rounded-xl border border-[#E2E8F0] overflow-hidden bg-white mb-5">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3 sm:p-3.5">Report Section</th>
                                <th className="p-3 sm:p-3.5 whitespace-nowrap">Marks</th>
                                <th className="p-3 sm:p-3.5">Scoring</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {DISSERTATION_BOOK.map((row, idx) => (
                                <tr key={row.part} className={idx === DISSERTATION_BOOK.length - 1 ? "bg-[#F8FAFC] font-bold text-[#1A2B6B]" : ""}>
                                    <td className="p-3 sm:p-3.5 font-medium text-[#1A2B6B]">{row.part}</td>
                                    <td className="p-3 sm:p-3.5 font-mono whitespace-nowrap">{row.marks}</td>
                                    <td className="p-3 sm:p-3.5">{row.type}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2.5 text-left">
                    Part B: Presentation &amp; Viva (90 marks — individual score)
                </h3>
                <div className="rounded-xl border border-[#E2E8F0] overflow-hidden bg-white mb-3">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3 sm:p-3.5">Evaluation Criteria</th>
                                <th className="p-3 sm:p-3.5 whitespace-nowrap">Marks</th>
                                <th className="p-3 sm:p-3.5">Scoring</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {PRESENTATION_MARKS.map((row, idx) => (
                                <tr key={row.part} className={idx === PRESENTATION_MARKS.length - 1 ? "bg-[#F8FAFC] font-bold text-[#1A2B6B]" : ""}>
                                    <td className="p-3 sm:p-3.5 font-medium text-[#1A2B6B]">{row.part}</td>
                                    <td className="p-3 sm:p-3.5 font-mono whitespace-nowrap">{row.marks}</td>
                                    <td className="p-3 sm:p-3.5">{row.type}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className={`${PROSE} text-[14px] text-[#475569]`}>
                    Because <strong>90 out of 150 marks (60%)</strong> come from your own presentation, communication, and Q&amp;A, never rely on one teammate to explain the project. Make sure you can defend the objectives, instruments, and results yourself.
                </p>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Section 21, Tables XVIII &amp; XIX, PCI 2026 PDF.
                </p>
            </section>

            {/* 3. CONTINUOUS PROJECT OPTION */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Can you run one research project across Semesters VII and VIII?
                </h2>
                <p className={PROSE}>
                    Yes. Section 21 lets you pick a continuous research theme that starts in{" "}
                    <Link href="/syllabus/semester-7/" className="text-[#2563EB] hover:underline font-medium">
                        Semester VII (BP710RP)
                    </Link>{" "}
                    and extends through{" "}
                    <Link href="/syllabus/semester-8/" className="text-[#2563EB] hover:underline font-medium">
                        Semester VIII (BP810RP)
                    </Link>
                    . At the end of Semester VII, the appointed examiners formally grade the milestones you have finished so far, and you complete the remaining work and final defense in Semester VIII. Remember that under Section 16, you must clear all Semester I–VII courses (including BP710RP) before sitting for Semester VIII final exams.
                </p>
            </section>

            {/* 4. INDUSTRIAL VISITS & MOUs */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Industrial visits, college MoUs, and community service rules
                </h2>
                <ol className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] list-decimal pl-5">
                    {INDUSTRY_REQUIREMENTS.map((item) => (
                        <li key={item.title} className="py-4 pl-1.5 marker:font-display marker:font-bold marker:text-[#1A2B6B]">
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1 text-left leading-snug">
                                {item.title}
                            </h3>
                            <p className="font-sans text-[14.5px] text-[#475569] leading-[1.68] text-justify hyphens-auto">
                                {item.body}
                            </p>
                        </li>
                    ))}
                </ol>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Sections 23.1, 23.2, and 23.3, PCI 2026 PDF.
                </p>
            </section>

            {/* INTERNAL CTA */}
            <section className="mb-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2 text-left">
                    Plan your degree &amp; career early
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-[1.68] text-justify hyphens-auto mb-4">
                    Use your internship to build real experience for Pharmacovigilance, QA, QC, or Regulatory Affairs roles. Check our related guides below.
                </p>
                <div className="flex flex-wrap gap-2.5">
                    <Link
                        href="/career/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#1A2B6B] text-white font-display text-[13.5px] font-bold hover:bg-[#283E8E] transition-colors"
                    >
                        Pharma Career Guides
                    </Link>
                    <Link
                        href="/blog/pci-bpharm-passing-marks-75-25-exam-rules/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] font-display text-[13.5px] font-bold hover:bg-[#F1F5F9] transition-colors"
                    >
                        Passing Marks Rules
                    </Link>
                    <Link
                        href="/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] font-display text-[13.5px] font-bold hover:bg-[#F1F5F9] transition-colors"
                    >
                        Lateral Entry Guide
                    </Link>
                </div>
            </section>

            {/* FAQ */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-4 text-left">
                    Frequently asked questions
                </h2>
                <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                    {FAQS.map((f) => (
                        <div key={f.q} className="py-4">
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5 text-left leading-snug">
                                {f.q}
                            </h3>
                            <p className="font-sans text-[14px] text-[#475569] leading-[1.68] text-justify hyphens-auto">
                                {f.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* OFFICIAL SOURCES */}
            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2">
                <h3 className="font-display text-[14.5px] font-bold text-[#1A2B6B] text-left">
                    Official References
                </h3>
                <p className="text-[13.5px] font-sans text-[#475569] text-left leading-relaxed">
                    <cite className="not-italic font-semibold text-[#1A2B6B]">Pharmacy Council of India (Primary PDF):</cite>{" "}
                    <a href={PCI_PDF_URL} target="_blank" rel="noopener noreferrer" className="text-[#2563EB] hover:underline">
                        B.Pharm Syllabus 2026 (NEP 2020) Official Regulation PDF (pci.gov.in)
                    </a>
                </p>
                <p className="text-[13.5px] font-sans text-[#475569] text-left leading-relaxed">
                    <cite className="not-italic font-semibold text-[#1A2B6B]">Pharmacy Council of India Portal:</cite>{" "}
                    <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] hover:underline">
                        pci.nic.in — Bachelor of Pharmacy (B.Pharm) Course Regulations
                    </a>
                </p>
                <p className="text-[12.5px] font-sans text-[#6B7FA3] text-left leading-relaxed pt-1 border-t border-[#E2E8F0]">
                    <strong className="text-[#1A2B6B]">How to cite:</strong> PharmaCode, &ldquo;B.Pharm Internship (240 Hours) &amp; Research Project Rules (PCI 2026 NEP),&rdquo; verified against the 358-page PCI 2026 NEP 2020 PDF, {absUrl(PAGE_PATH)}
                </p>
            </section>

            <PlayStoreBanner campaign="bpharm-mandatory-internship-240-hours-research-project-guide_banner" />
        </article>
    );
}
