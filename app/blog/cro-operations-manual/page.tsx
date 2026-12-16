import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { ProtectedDemoGrid, type DemoPageItem } from "@/components/ProtectedDemoGrid";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";

const PAGE_PATH = "/blog/cro-operations-manual/";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.pharmacode.bpharm";

export const metadata: Metadata = {
    title: "CRO Operations Manual (2026 Edition) — 100% Free Clinical Research Guide — PharmaCode",
    description:
        "Free 15-chapter CRO Operations Manual covering ICH-GCP E6(R2), clinical trial phases I–IV, SIV, IMV, SDV, ALCOA+, 24-hour SAE reporting, eTMF, Close-Out Visits & 50+ CRA/CRC interview Q&As.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "CRO operations manual PDF free",
        "clinical research associate CRA guide freshers",
        "ICH GCP E6 R2 clinical trial monitoring",
        "SIV IMV SDV COV clinical research",
        "TMF eTMF trial master file guide",
        "PharmaCode CRO manual",
    ],
    ...buildSocialMetadata({
        title: "CRO Operations Manual (2026 Edition) — 100% Free on PharmaCode",
        description:
            "15-chapter Clinical Research Organization operations manual covering ICH-GCP, trial monitoring, SAE reporting, TMF & 50+ CRA/CRC Q&As.",
        path: PAGE_PATH,
        imagePath: "/images/cro-preview/cro-01.webp",
        imageAlt: "PharmaCode CRO Operations Manual",
        type: "article",
    }),
};

const DEMO_PAGES: DemoPageItem[] = [
    {
        num: "01",
        title: "Official CRO Manual Cover",
        url: "/images/cro-preview/cro-01.webp",
        subtitle: "2026 Edition · 100% Free Sponsored Career Access",
    },
    {
        num: "02",
        title: "CRO Anatomy & Fresher Roles",
        url: "/images/cro-preview/cro-02.webp",
        subtitle: "Where CRA, CRC, CTA & Safety Freshers Fit",
    },
    {
        num: "03",
        title: "ICH-GCP & Monitoring Visits",
        url: "/images/cro-preview/cro-03.webp",
        subtitle: "SIV, IMV, SDV & IMP Accountability Workflows",
    },
    {
        num: "04",
        title: "The Clinical Trial Journey",
        url: "/images/cro-preview/cro-04.webp",
        subtitle: "Phases I–IV Lifecycle from Protocol to Closeout",
    },
];

const CHAPTERS = [
    { ch: "Ch 01", title: "What Exactly Is a CRO?", desc: "Why Contract Research Organizations exist, 4 CRO types & fresher entry points." },
    { ch: "Ch 02", title: "Anatomy of a CRO", desc: "Core departments, career ladders, governance & the SOP hierarchy." },
    { ch: "Ch 03", title: "Business Development & Contracts", desc: "RFP lifecycle, proposals, contract models & change orders." },
    { ch: "Ch 04", title: "The Clinical Trial Journey", desc: "Phases I to IV, end-to-end trial lifecycle & daily terminology." },
    { ch: "Ch 05", title: "ICH-GCP & Ethical Oversight", desc: "13 core principles, Institutional Ethics Committees & patient rights." },
    { ch: "Ch 06", title: "Site Selection & Feasibility", desc: "Investigator capabilities, site infrastructure & greenlight checks." },
    { ch: "Ch 07", title: "Site Initiation Visits (SIV)", desc: "Site activation checklist, staff training, delegation logs & sign-off." },
    { ch: "Ch 08", title: "Investigational Medicinal Products", desc: "IMP accountability logs, temperature excursions, dispensing & returns." },
    { ch: "Ch 09", title: "Interim Monitoring Visits (IMV)", desc: "On-site monitoring workflows, finding classifications & visit reports." },
    { ch: "Ch 10", title: "Source Document Verification (SDV)", desc: "ALCOA+ principles, hospital source verification & discrepancy queries." },
    { ch: "Ch 11", title: "Safety Desk & SAE Reporting", desc: "24-hour regulatory clock for serious/fatal events & CIOMS-I reporting." },
    { ch: "Ch 12", title: "Clinical Data Management (CDM)", desc: "eCRF specs, automated edit checks, query resolution & DB lock." },
    { ch: "Ch 13", title: "Trial Master File (TMF / eTMF)", desc: "DIA reference model, essential document archiving & audit readiness." },
    { ch: "Ch 14", title: "Close-Out Visits (COV)", desc: "Site closeout, 25-year record retention & Clinical Study Reports (CSR)." },
    { ch: "Ch 15", title: "90-Day Career Roadmap & 50+ Q&A", desc: "CRA/CRC fresher interview Q&As, resume tips & onboarding guide." },
];

export default function CroOperationsManualPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "CRO Operations Manual", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "CRO Operations Manual (2026 Edition) — Free Clinical Research Guide",
                    description:
                        "100% free 15-chapter CRO Operations Manual covering ICH-GCP E6(R2), SIV, IMV, SDV, SAE reporting, eTMF, and 50+ CRA/CRC interview Q&As.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-16",
                    dateModified: "2026-12-16",
                    imageUrl: "/images/cro-preview/cro-01.webp",
                })}
            />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#065F46] via-[#047857] to-[#059669] p-6 sm:p-10 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider">
                        Clinical Research · CRA · CRC Manual
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#A7F3D0] text-[#065F46] text-[11px] font-black uppercase tracking-wider">
                        15 Chapters · 100% FREE on Android App
                    </span>
                </div>
                <h1 className="font-display text-[26px] sm:text-[38px] font-black leading-tight mb-3">
                    CRO Operations Manual (2026 Edition) — Clinical Research &amp; GCP Guide
                </h1>
                <p className="font-sans text-[14px] sm:text-[16px] text-white/90 max-w-[780px] leading-relaxed mb-5">
                    Sponsored 100% free inside PharmaCode for B.Pharm, M.Pharm, Pharm.D, and Life Sciences students aiming for Clinical Research Coordinator (CRC), Clinical Trial Assistant (CTA), and Clinical Research Associate (CRA) roles.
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
                className="mb-10 rounded-[18px] border-2 border-[#A7F3D0] bg-gradient-to-r from-[#ECFDF5] via-white to-[#F0FDFA] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
                <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#059669] mb-1">
                        <ShieldCheck size={14} /> 100% Free Open Access · Zero Registration Fee
                    </div>
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B] mb-1">
                        Read the Complete CRO Operations Manual Free on App
                    </h2>
                    <p className="font-sans text-[13px] sm:text-[14px] text-[#4B5563]">
                        All 15 chapters, ICH-GCP checklists, SIV/IMV/SDV workflows, and 50+ CRA/CRC interview Q&amp;As available free inside PharmaCode.
                    </p>
                </div>
                <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#059669] text-white font-display font-extrabold text-[14px] shadow-md hover:bg-[#047857] transition-colors"
                >
                    Read Free on App <ArrowRight size={16} />
                </a>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    What does the CRO Operations Manual teach clinical research freshers?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#ECFDF5] border-l-4 border-[#059669] p-4 rounded-r-xl">
                    This 15-chapter manual explains Contract Research Organization workflows end-to-end: clinical trial phases I–IV, ICH-GCP E6(R2) ethics, site feasibility, Site Initiation Visits (SIV), IMP accountability, Interim Monitoring Visits (IMV), Source Document Verification (SDV), 24-hour SAE reporting, eTMF management, and 50+ CRA/CRC interview Q&amp;As.
                </p>
            </section>

            <section id="demo-preview" className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-1">
                    Inside the Manual · Verified Sample Pages
                </h2>
                <p className="font-sans text-[13px] text-[#64748B] mb-4">
                    Real pages from the 2026 CRO Operations Manual
                </p>
                <ProtectedDemoGrid pages={DEMO_PAGES} targetHref="#get-guide" />
            </section>

            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-5">
                    15-Chapter Clinical Operations Roadmap
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {CHAPTERS.map((item) => (
                        <div key={item.ch} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs">
                            <span className="text-[11px] font-black uppercase tracking-wider text-[#059669]">
                                {item.ch}
                            </span>
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mt-0.5 mb-1">
                                {item.title}
                            </h3>
                            <p className="font-sans text-[12.5px] text-[#475569] leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Authoritative Clinical Research References
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">ICH E6(R2/R3) Good Clinical Practice:</cite>{" "}
                        <a href="https://www.ich.org/" target="_blank" rel="noopener noreferrer" className="text-[#059669] hover:underline">
                            ich.org — International Council for Harmonisation GCP Guidelines
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">CDSCO Clinical Trials India:</cite>{" "}
                        <a href="https://cdsco.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#059669] hover:underline">
                            cdsco.gov.in — New Drugs and Clinical Trials Rules
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
