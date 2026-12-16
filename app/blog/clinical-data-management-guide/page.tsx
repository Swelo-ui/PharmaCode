import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { ProtectedDemoGrid, type DemoPageItem } from "@/components/ProtectedDemoGrid";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { ArrowRight, BookOpen, Database, ShieldCheck } from "lucide-react";

const PAGE_PATH = "/blog/clinical-data-management-guide/";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.pharmacode.bpharm";

export const metadata: Metadata = {
    title: "Clinical Data Management (CDM) Training Manual (36 Pages) — PharmaCode",
    description:
        "36-page Clinical Data Management (CDM) Training Manual covering DMP, eCRF design, CDISC (CDASH/SDTM/ADaM), edit checks, query lifecycle, SAE reconciliation, MedDRA/WHO-DD coding, RBQM & Database Lock.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "clinical data management training manual PDF",
        "CDM interview preparation B.Pharm",
        "CDISC CDASH SDTM ADaM Define-XML",
        "database lock DBL soft lock hard lock",
        "SAE reconciliation clinical data management",
        "PharmaCode CDM manual",
    ],
    ...buildSocialMetadata({
        title: "Clinical Data Management (CDM) Training Manual (2026 Edition) — PharmaCode",
        description:
            "36-page practitioner-to-leadership CDM manual covering DMP, eCRF, CDISC, edit checks, SAE reconciliation, MedDRA coding & Database Lock.",
        path: PAGE_PATH,
        imagePath: "/images/cdm-preview/cdm-01.webp",
        imageAlt: "PharmaCode Clinical Data Management Training Manual",
        type: "article",
    }),
};

const DEMO_PAGES: DemoPageItem[] = [
    {
        num: "01",
        title: "Official CDM Manual Cover",
        url: "/images/cdm-preview/cdm-01.webp",
        subtitle: "2026 Edition · 13 Chapters & 4 Appendices",
    },
    {
        num: "02",
        title: "CDISC Standards & SDTM",
        url: "/images/cdm-preview/cdm-02.webp",
        subtitle: "CDASH, SDTM, ADaM & Define-XML Pipeline",
    },
    {
        num: "03",
        title: "Edit Checks & Query Lifecycle",
        url: "/images/cdm-preview/cdm-03.webp",
        subtitle: "Automated Validation & Discrepancy SLA Workflow",
    },
    {
        num: "04",
        title: "Database Lock (DBL) Checklist",
        url: "/images/cdm-preview/cdm-04.webp",
        subtitle: "Soft Lock, Hard Lock & Controlled Unlock Governance",
    },
];

const CHAPTERS = [
    { ch: "Ch 01", title: "Foundations of CDM", desc: "Why clinical data quality is a regulatory mandate across the end-to-end trial lifecycle." },
    { ch: "Ch 02", title: "The Data Management Plan (DMP)", desc: "Core DMP sections and study-level vs program-level governance." },
    { ch: "Ch 03", title: "CRF & eCRF Design", desc: "Translating clinical protocols into validated electronic case report forms." },
    { ch: "Ch 04", title: "Clinical Data Standards (CDISC)", desc: "CDASH acquisition, SDTM tabulation, ADaM analysis & Define-XML metadata." },
    { ch: "Ch 05", title: "Validation & Edit Checks", desc: "Edit check categories, logic specifications & manual listing review." },
    { ch: "Ch 06", title: "Query Management", desc: "Query lifecycle, issue prioritisation, SLA resolution & oversight metrics." },
    { ch: "Ch 07", title: "SAE Reconciliation", desc: "Clinical EDC vs safety database reconciliation matrix & discrepancy handling." },
    { ch: "Ch 08", title: "Medical Coding", desc: "MedDRA hierarchy & WHO Drug Dictionary (WHO-DD) coding workflows and QC." },
    { ch: "Ch 09", title: "External Data Management", desc: "Central labs, eCOA, ePRO, imaging, ECG & wearables via Data Transfer Agreements." },
    { ch: "Ch 10", title: "Risk-Based Quality Management (RBQM)", desc: "Critical-to-Quality (CtQ) factors, Quality Tolerance Limits & central monitoring." },
    { ch: "Ch 11", title: "Database Lock & Unlock (DBL)", desc: "Lock readiness checklist, soft vs hard lock, blind breaking & unlock SOP." },
    { ch: "Ch 12", title: "The CDM Technology Stack", desc: "EDC, CTMS, RTSM/IWRS, safety databases & systems interoperability." },
    { ch: "Ch 13", title: "Quality, Audits & Inspections", desc: "CDM QMS, sponsor audits & common regulatory inspection findings." },
    { ch: "App A–D", title: "4 Practical Appendices", desc: "CDM RACI Matrix, 40+ Term Glossary, Sample DMP TOC & Quality KPIs Dashboard." },
];

export default function CdmManualPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "Clinical Data Management (CDM) Manual", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Clinical Data Management (CDM) Training Manual — From Protocol to DB Lock",
                    description:
                        "36-page CDM training manual covering DMP, eCRF, CDISC standards, edit checks, query lifecycle, SAE reconciliation, MedDRA coding & Database Lock.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-16",
                    dateModified: "2026-12-16",
                    imageUrl: "/images/cdm-preview/cdm-01.webp",
                })}
            />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#042F2E] via-[#0F766E] to-[#0D9488] p-6 sm:p-10 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider">
                        CDM Career &amp; Operations Manual
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#99F6E4] text-[#042F2E] text-[11px] font-black uppercase tracking-wider">
                        36 Pages · ₹149 on Android App
                    </span>
                </div>
                <h1 className="font-display text-[26px] sm:text-[38px] font-black leading-tight mb-3">
                    Clinical Data Management (CDM) Training Manual (2026 Edition)
                </h1>
                <p className="font-sans text-[14px] sm:text-[16px] text-white/90 max-w-[780px] leading-relaxed mb-5">
                    A practitioner-to-leadership handbook for B.Pharm, M.Pharm, and Pharm.D graduates entering CRO and pharma CDM teams (IQVIA, Parexel, Syneos, TCS, Cognizant). Covers 13 chapters and 4 operational appendices from protocol setup to hard Database Lock.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-[12px] text-white/80 font-sans">
                    <span>Published: Dec 16, 2026</span>
                    <span>•</span>
                    <span>Updated: Dec 16, 2026</span>
                    <span>•</span>
                    <span>Reviewed by PharmaCode Editorial &amp; Academic Team</span>
                </div>
            </header>

            <section
                id="get-guide"
                className="mb-10 rounded-[18px] border-2 border-[#99F6E4] bg-gradient-to-r from-[#F0FDFA] via-white to-[#ECFEFF] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
                <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#0D9488] mb-1">
                        <ShieldCheck size={14} /> Lifetime In-App Access · Included in ₹499 VIP Pass
                    </div>
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B] mb-1">
                        Unlock the 36-Page CDM Training Manual for ₹149
                    </h2>
                    <p className="font-sans text-[13px] sm:text-[14px] text-[#4B5563]">
                        Includes all 13 chapters, RACI Matrix, Sample DMP Template, Quality KPI Dashboard &amp; offline smart PDF reader access.
                    </p>
                </div>
                <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0D9488] text-white font-display font-extrabold text-[14px] shadow-md hover:bg-[#0F766E] transition-colors"
                >
                    Buy Manual · ₹149 on App <ArrowRight size={16} />
                </a>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    What does Clinical Data Management (CDM) involve in clinical trials?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F0FDFA] border-l-4 border-[#0D9488] p-4 rounded-r-xl">
                    Clinical Data Management governs the collection, cleaning, coding, and locking of clinical trial patient data in compliance with ICH-GCP and 21 CFR Part 11. Key deliverables include the Data Management Plan (DMP), eCRF build, automated edit checks, SAE reconciliation, MedDRA/WHO-DD coding, and Database Lock.
                </p>
            </section>

            <section id="demo-preview" className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-1">
                    Inside the Manual · Verified Sample Pages
                </h2>
                <p className="font-sans text-[13px] text-[#64748B] mb-4">
                    Real pages from the 36-page 2026 CDM Training Manual
                </p>
                <ProtectedDemoGrid pages={DEMO_PAGES} targetHref="#get-guide" />
            </section>

            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-5">
                    13 Chapters &amp; 4 Appendices Roadmap
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {CHAPTERS.map((item) => (
                        <div key={item.ch} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs">
                            <span className="text-[11px] font-black uppercase tracking-wider text-[#0D9488]">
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
                    How do CDASH, SDTM, and ADaM differ in CDISC standards?
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F0FDFA] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">CDISC Standard</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Stage in Trial</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Primary Purpose</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            <tr>
                                <td className="p-3.5 font-semibold">CDASH</td>
                                <td className="p-3.5">Data Collection (eCRF)</td>
                                <td className="p-3.5">Standardizes CRF fields &amp; variable naming at site entry</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">SDTM</td>
                                <td className="p-3.5">Regulatory Tabulation</td>
                                <td className="p-3.5">Organizes raw study datasets for FDA/PMDA eCTD submission</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">ADaM</td>
                                <td className="p-3.5">Statistical Analysis</td>
                                <td className="p-3.5">Analysis-ready datasets supporting efficacy &amp; safety TLFs</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Define-XML</td>
                                <td className="p-3.5">Metadata Specification</td>
                                <td className="p-3.5">Machine-readable map describing SDTM/ADaM variables</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Authoritative Clinical Data References
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">ICH E6(R2/R3) Good Clinical Practice:</cite>{" "}
                        <a href="https://www.ich.org/" target="_blank" rel="noopener noreferrer" className="text-[#0D9488] hover:underline">
                            ich.org — Efficacy &amp; Clinical Trial Data Governance Guidelines
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">CDSCO New Drugs &amp; Clinical Trials Rules:</cite>{" "}
                        <a href="https://cdsco.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#0D9488] hover:underline">
                            cdsco.gov.in — Indian Clinical Trial Regulatory Framework
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
