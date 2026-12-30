import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { ProtectedDemoGrid, type DemoPageItem } from "@/components/ProtectedDemoGrid";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import {
    ArrowRight,
    BookOpen,
    CheckCircle2,
    ClipboardCheck,
    FileCheck,
    ShieldCheck,
    Workflow,
} from "lucide-react";

const PAGE_PATH = "/blog/qa-qms-mastery-kit/";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.pharmacode.bpharm";

export const metadata: Metadata = {
    title: "Pharma Quality Assurance & QMS Mastery Kit (55 Pages)",
    description:
        "55-page Industrial QA, IPQA & QMS Playbook covering Deviations, CAPA, OOS/OOT decision trees, Change Control, ALCOA+ Data Integrity, Revised Schedule M, 5 sample forms & Top 30 Technical QA/QC Interview Q&A.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "pharma QA QMS mastery kit",
        "IPQA interview questions answers",
        "OOS OOT investigation FDA 2022",
        "CAPA root cause analysis 6M fishbone",
        "ALCOA+ data integrity 21 CFR Part 11",
        "revised schedule M 2024 pharma",
        "PharmaCode QA QMS playbook",
    ],
    ...buildSocialMetadata({
        title: "Pharma Quality Assurance & QMS Mastery Kit — PharmaCode",
        description:
            "55-page Industrial QA, IPQA & QMS Playbook with 8 technical visuals, 5 sample QMS forms, Revised Schedule M & Top 30 QA/QC interview Q&A.",
        path: PAGE_PATH,
        imagePath: "/images/qa-preview/qa-01.webp",
        imageAlt: "PharmaCode Pharma Quality Assurance and QMS Mastery Kit",
        type: "article",
    }),
};

const DEMO_PAGES: DemoPageItem[] = [
    {
        num: "01",
        title: "Official QA & QMS Playbook Cover",
        url: "/images/qa-preview/qa-01.webp",
        subtitle: "55-Page Industrial QA, IPQA & QMS Mastery Kit",
    },
    {
        num: "02",
        title: "Master OOS Decision Tree",
        url: "/images/qa-preview/qa-02.webp",
        subtitle: "US FDA Phase I Lab & Phase II Manufacturing Flow",
    },
    {
        num: "03",
        title: "6M Fishbone & CAPA Form",
        url: "/images/qa-preview/qa-03.webp",
        subtitle: "Root Cause Analysis & Sample Deviation/CAPA Record",
    },
    {
        num: "04",
        title: "ALCOA+ & Revised Schedule M",
        url: "/images/qa-preview/qa-04.webp",
        subtitle: "21 CFR Part 11 & WHO/CDSCO Compliance Matrix",
    },
];

const CHAPTERS = [
    { ch: "Ch 01", title: "QA vs QC vs Production", desc: "Three plant departments, reporting hierarchy & independent QA authority." },
    { ch: "Ch 02", title: "GMP, cGMP & Revised Schedule M", desc: "Schedule M 2023/2024 compliance cross-mapped with WHO & US FDA 21 CFR 211." },
    { ch: "Ch 03", title: "Pharmaceutical Quality System (QMS)", desc: "ICH Q10 lifecycle model, management responsibility & continuous improvement." },
    { ch: "Ch 04", title: "Deviations & Incidents", desc: "Minor/Major/Critical classification, 24h reporting, 30-day closure & sample form." },
    { ch: "Ch 05", title: "CAPA & Root Cause Analysis (RCA)", desc: "Corrective vs Preventive Action, Fishbone 6M, 5-Why methodology & CAPA form." },
    { ch: "Ch 06", title: "Change Control Management", desc: "Formal change triggers, Minor vs Major changes, risk assessment & CCR form." },
    { ch: "Ch 07", title: "OOS, OOT & OOC Investigation", desc: "US FDA May 2022 guidance, Phase I Lab & Phase II Manufacturing Decision Tree." },
    { ch: "Ch 08", title: "Data Integrity, ALCOA+ & 21 CFR Part 11", desc: "Attributable, Legible, Contemporaneous, Original, Accurate+, audit trails & e-signatures." },
    { ch: "Ch 09", title: "IPQA in Action — Shop Floor Mastery", desc: "Line clearance (A/B/C), environmental monitoring, AQL sampling & in-process checks." },
    { ch: "Ch 10", title: "Validation & Qualification", desc: "URS, DQ, IQ, OQ, PQ (V-Model), Process Validation (Stages 1–3) & Cleaning MAC." },
    { ch: "Ch 11", title: "Market Complaints & Product Recall", desc: "Complaint triage, retain sample testing, CDSCO Class I/II/III recall & mock recalls." },
    { ch: "Ch 12", title: "Audit Facing & US FDA Form 483", desc: "Front/back room strategy, 15-day Form 483 response roadmap & Warning Letters." },
    { ch: "Ch 13", title: "Top 30 Technical QA/QC Interview Q&A", desc: "4-part model answers: Definition, Plant Explanation, Example & Audit Keywords." },
    { ch: "Ch 14", title: "One-Page Industrial Cheat Sheet", desc: "Last-minute revision of timelines, formulas, investigation steps & audit rules." },
];

export default function QaQmsMasteryKitPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "QA & QMS Mastery Kit", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Pharma Quality Assurance & QMS Mastery Kit — 55-Page Industrial Playbook",
                    description:
                        "Complete 55-page QA, IPQA & QMS playbook covering Deviations, CAPA, OOS/OOT, ALCOA+, Revised Schedule M, 5 sample forms & Top 30 interview Q&A.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-16",
                    dateModified: "2026-12-29",
                    imageUrl: "/images/qa-preview/qa-01.webp",
                })}
            />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#7C2D12] via-[#C2410C] to-[#EA580C] p-6 sm:p-10 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider">
                        Industrial QA · IPQA · QMS Playbook
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FEF08A] text-[#7C2D12] text-[11px] font-black uppercase tracking-wider">
                        55 Pages · ₹199 on Android App
                    </span>
                </div>
                <h1 className="font-display text-[26px] sm:text-[38px] font-black leading-tight mb-3">
                    Pharma Quality Assurance &amp; QMS Mastery Kit (2026 Edition)
                </h1>
                <p className="font-sans text-[14px] sm:text-[16px] text-white/90 max-w-[780px] leading-relaxed mb-5">
                    The complete industrial QA, IPQA, and QMS training handbook for B.Pharm and M.Pharm freshers targeting manufacturing &amp; quality roles. Includes 14 chapters, 8 technical visuals, 5 printable QMS forms, Revised Schedule M mapping, and Top 30 technical interview Q&amp;As.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-[12px] text-white/80 font-sans">
                    <span>Published: Dec 16, 2026</span>
                    <span>•</span>
                    <span>Updated: Dec 29, 2026</span>
                    <span>•</span>
                    <span>Reviewed by PharmaCode Editorial &amp; Academic Team</span>
                </div>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    What is covered in the Pharma QA &amp; QMS Mastery Kit?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#FFF7ED] border-l-4 border-[#EA580C] p-4 rounded-r-xl">
                    This 55-page industrial playbook covers QA, QC, and Production workflows, Revised Schedule M (2023/2024), ICH Q10 QMS, Deviations, CAPA with 6M Fishbone RCA, Change Control, US FDA Phase I/II OOS/OOT investigations, ALCOA+ Data Integrity, IPQA line clearance, V-Model qualification, and 30 technical QA interview Q&amp;As.
                </p>
            </section>

            <section id="demo-preview" className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-1">
                    Inside the Playbook · Verified Sample Pages
                </h2>
                <p className="font-sans text-[13px] text-[#64748B] mb-4">
                    Real pages from the 55-page QA &amp; QMS Mastery Kit
                </p>
                <ProtectedDemoGrid pages={DEMO_PAGES} targetHref="#get-guide" />
            </section>

            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-5">
                    14-Chapter Industrial Curriculum
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {CHAPTERS.map((item) => (
                        <div key={item.ch} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs">
                            <span className="text-[11px] font-black uppercase tracking-wider text-[#EA580C]">
                                {item.ch}
                            </span>
                            <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mt-0.5 mb-1">
                                {item.title}
                            </h3>
                            <p className="font-sans text-[13px] text-[#475569] leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    How do QMS timelines and investigation rules work in cGMP plants?
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#FFF7ED] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">QMS Process</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Investigation principle</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Key Regulatory Reference</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            <tr>
                                <td className="p-3.5 font-semibold">Deviation Reporting</td>
                                <td className="p-3.5">Record the deviation promptly. Follow the approved site procedure for deadlines and match the investigation to the risk.</td>
                                <td className="p-3.5"><cite><a href="https://database.ich.org/sites/default/files/Q10_Guideline.pdf" target="_blank" rel="noopener noreferrer" className="underline">ICH Q10 §3.2.2: CAPA system</a></cite></td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">OOS Investigation</td>
                                <td className="p-3.5">Phase I (Lab) before Phase II (Manufacturing)</td>
                                <td className="p-3.5">US FDA OOS Guidance (May 2022)</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Form 483 Response</td>
                                <td className="p-3.5">Document corrective actions, supporting evidence and planned completion dates. Check the response instructions in the FDA communication.</td>
                                <td className="p-3.5">FDA Form 483 inspection observations</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Data Integrity</td>
                                <td className="p-3.5">ALCOA+ &amp; Audit Trail Review before batch release</td>
                                <td className="p-3.5">21 CFR Part 11 / WHO TRS 1033</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    What is the difference between Deviation, OOS, OOT, and CAPA?
                </h2>
                <p className="answer-block font-sans text-[14.5px] text-[#334155] leading-relaxed mb-5">
                    A deviation is any departure from an approved SOP, batch record, or cGMP requirement. Out-of-Specification (OOS) means a lab test result falls outside pharmacopoeial or registered limits, while Out-of-Trend (OOT) flags a statistically unusual result still within limits. CAPA addresses the confirmed root cause so the failure does not recur.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white mb-6">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#FFF7ED] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Term</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Where It Happens</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Immediate Action</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            <tr>
                                <td className="p-3.5 font-semibold">Incident</td>
                                <td className="p-3.5">Shop floor / Lab (minor event)</td>
                                <td className="p-3.5">Document event, assess if product quality is affected</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Deviation</td>
                                <td className="p-3.5">Manufacturing, Packaging, Warehouse</td>
                                <td className="p-3.5">Notify QA according to the site procedure, assess severity and determine whether the batch needs to be held</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">OOS Result</td>
                                <td className="p-3.5">Quality Control (QC) Lab</td>
                                <td className="p-3.5">Preserve original flasks/solutions; run Phase I lab check first</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">OOT Result</td>
                                <td className="p-3.5">Stability / Trending / SPC Charts</td>
                                <td className="p-3.5">Evaluate historical batch slope and investigate drift before failure</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                    Top 5 Free QA, IPQA &amp; QMS Interview Questions with Model Answers
                </h2>
                <div className="space-y-4">
                    {[
                        {
                            q: "1. What is ALCOA+ in pharmaceutical data integrity?",
                            a: "ALCOA stands for Attributable, Legible, Contemporaneous, Original, and Accurate. The '+' adds Complete, Consistent, Enduring, and Available. For example, an investigator should be able to trace a changed result to the original entry, the person who changed it, the time and the documented reason.",
                        },
                        {
                            q: "2. Why can QC analysts never discard an OOS result and simply retest?",
                            a: "Testing into compliance violates US FDA May 2022 OOS guidance and cGMP. The original volumetric flasks, standards, and HPLC vials must be retained until a documented Phase I laboratory investigation either proves an assignable lab error (such as dilution error or instrument fault) or escalates the case to Phase II manufacturing investigation.",
                        },
                        {
                            q: "3. What is the difference between Corrective Action and Preventive Action (CAPA)?",
                            a: "Corrective Action eliminates the root cause of a deviation or non-conformance that has already occurred so it does not repeat. Preventive Action removes the root cause of a potential non-conformance before any failure occurs, usually identified through risk assessments, trending, or internal audits.",
                        },
                        {
                            q: "4. What are the core checks performed during IPQA line clearance?",
                            a: "Before starting a new batch, IPQA verifies that all materials, labels, and documents from the previous product are removed, equipment is cleaned and within valid status tag limits, room differential pressure, temperature, and relative humidity are within range, and the approved Batch Manufacturing Record (BMR) matches the dispensed raw materials.",
                        },
                        {
                            q: "5. What is Revised Schedule M (2023/2024) in India?",
                            a: "Revised Schedule M updates India's Drugs and Cosmetics Rules cGMP requirements to align closer with WHO GMP. It strengthens requirements for Pharmaceutical Quality Systems (PQS), Quality Risk Management (QRM), computerised systems validation, data integrity, and stability studies across Indian manufacturing plants.",
                        },
                    ].map((item) => (
                        <div key={item.q} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 sm:p-5">
                            <h3 className="font-display text-[15.5px] sm:text-[16.5px] font-bold text-[#1A2B6B] mb-1.5">
                                {item.q}
                            </h3>
                            <p className="font-sans text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.7]">
                                {item.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section
                id="get-guide"
                className="mb-10 rounded-[18px] border-2 border-[#FED7AA] bg-gradient-to-r from-[#FFF7ED] via-white to-[#FFFBEB] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
                <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#EA580C] mb-1">
                        <ShieldCheck size={14} /> Lifetime In-App Access · Included in ₹499 VIP Pass
                    </div>
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B] mb-1">
                        Unlock the 55-Page QA &amp; QMS Mastery Kit for ₹199
                    </h2>
                    <p className="font-sans text-[13px] sm:text-[14px] text-[#4B5563]">
                        Get offline smart PDF reader access with 8 technical diagrams, 5 QMS forms (Deviation, CAPA, Change Control, OOS, Line Clearance), and 30 structured interview answers.
                    </p>
                </div>
                <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#EA580C] text-white font-display font-extrabold text-[14px] shadow-md hover:bg-[#C2410C] transition-colors"
                >
                    Buy Kit · ₹199 on App <ArrowRight size={16} />
                </a>
            </section>

            <section className="mb-10 rounded-xl border border-[#DDE8FF] bg-[#F8FAFF] p-5">
                <h2 className="font-display text-[17px] font-extrabold text-[#1A2B6B] mb-3">
                    Related Free QA, Regulatory &amp; B.Pharm Study Guides
                </h2>
                <div className="flex flex-wrap gap-2.5 text-[13px] font-sans font-semibold">
                    <Link href="/blog/free-pharmaceutical-quality-assurance-certification/" className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[#1A2B6B] hover:border-[#EA580C] hover:text-[#EA580C] transition-colors">
                        Free QA Certification Guide
                    </Link>
                    <Link href="/blog/regulatory-affairs-complete-guide/" className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[#1A2B6B] hover:border-[#EA580C] hover:text-[#EA580C] transition-colors">
                        Regulatory Affairs Complete Guide
                    </Link>
                    <Link href="/blog/pharma-interview-preparation-kit/" className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[#1A2B6B] hover:border-[#EA580C] hover:text-[#EA580C] transition-colors">
                        Pharma Interview Prep Kit
                    </Link>
                    <Link href="/syllabus/semester-8/bp805t-sterile-dosage-forms-and-novel-drug-delivery-system/" className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[#1A2B6B] hover:border-[#EA580C] hover:text-[#EA580C] transition-colors">
                        BP805T · Sterile Dosage Forms
                    </Link>
                    <Link href="/syllabus/semester-1/bp102t-general-pharmacy/" className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[#1A2B6B] hover:border-[#EA580C] hover:text-[#EA580C] transition-colors">
                        BP102T · General Pharmacy
                    </Link>
                    <Link href="/syllabus/semester-2/bp201t-applied-biostatistics-and-data-analytics-for-pharmaceutical-sciences/" className="rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2 text-[#1A2B6B] hover:border-[#EA580C] hover:text-[#EA580C] transition-colors">
                        BP201T · Biostatistics
                    </Link>
                </div>
            </section>

            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Authoritative Regulatory References
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">CDSCO Revised Schedule M:</cite>{" "}
                        <a href="https://cdsco.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#EA580C] hover:underline">
                            cdsco.gov.in — Good Manufacturing Practices (GMP) Requirements
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">ICH Q10 Pharmaceutical Quality System:</cite>{" "}
                        <a href="https://www.ich.org/" target="_blank" rel="noopener noreferrer" className="text-[#EA580C] hover:underline">
                            ich.org — Quality Guidelines (Q8, Q9, Q10)
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">WHO GMP &amp; Data Integrity:</cite>{" "}
                        <a href="https://www.who.int/" target="_blank" rel="noopener noreferrer" className="text-[#EA580C] hover:underline">
                            who.int — Good Data and Record Management Practices
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
