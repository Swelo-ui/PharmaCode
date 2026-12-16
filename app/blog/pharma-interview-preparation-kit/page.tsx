import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { ProtectedDemoGrid, type DemoPageItem } from "@/components/ProtectedDemoGrid";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { ArrowRight, BookOpen, ShieldCheck } from "lucide-react";

const PAGE_PATH = "/blog/pharma-interview-preparation-kit/";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.pharmacode.bpharm";

export const metadata: Metadata = {
    title: "Pharma Interview Complete Preparation Kit (QA | QC | Production · 58 Pages) — PharmaCode",
    description:
        "58-page B.Pharm Fresher Interview Handbook covering 200+ QA, QC, Production & HR Q&As, 15+ flow diagrams (granulation, OOS, HPLC, dissolution), 65+ pharma full forms, 7-day plan & 30-question self-test.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "pharma interview preparation kit PDF",
        "B.Pharm fresher interview questions QA QC Production",
        "pharma QA QC production interview answers",
        "pharma full forms written test",
        "granulation tablet defects interview questions",
        "PharmaCode interview prep kit",
    ],
    ...buildSocialMetadata({
        title: "Pharma Interview Complete Preparation Kit (QA | QC | Production) — PharmaCode",
        description:
            "58-page fresher interview handbook with 200+ Q&As, 15+ flow diagrams, 65+ full forms & 7-day preparation plan.",
        path: PAGE_PATH,
        imagePath: "/images/interview-preview/preview-01.webp",
        imageAlt: "PharmaCode Pharma Interview Complete Preparation Kit",
        type: "article",
    }),
};

const DEMO_PAGES: DemoPageItem[] = [
    {
        num: "01",
        title: "Official Kit Cover",
        url: "/images/interview-preview/preview-01.webp",
        subtitle: "QA | QC | Production Complete Interview Kit",
    },
    {
        num: "02",
        title: "11-Section Roadmap",
        url: "/images/interview-preview/preview-02.webp",
        subtitle: "HR, Production, QA, QC, Scenarios & Practice Zone",
    },
    {
        num: "03",
        title: "Granulation Flow Diagrams",
        url: "/images/interview-preview/preview-03.webp",
        subtitle: "Wet, Dry & Direct Compression Process Visuals",
    },
    {
        num: "04",
        title: "65+ Pharma Full Forms",
        url: "/images/interview-preview/preview-04.webp",
        subtitle: "Written-Test Favourites & Rapid Revision Tables",
    },
];

const SECTIONS = [
    { sec: "Sec 01", title: "Introduction: QA vs QC vs Production", desc: "How plant departments coordinate, core regulators, and GMP documentation." },
    { sec: "Sec 02", title: "HR Interview Q&A", desc: "Tell me about yourself, strengths, shift readiness, salary & HR do's and don'ts." },
    { sec: "Sec 03", title: "Production Questions", desc: "BMR, line clearance, granulation, compression, tablet defects, HVAC & yield." },
    { sec: "Sec 04", title: "QA Questions", desc: "Deviation, CAPA, change control, OOS/OOT, validation, audits & ALCOA." },
    { sec: "Sec 05", title: "QC Questions", desc: "HPLC, UV-Vis, dissolution apparatus, limit tests, stability studies & calculations." },
    { sec: "Sec 06", title: "Scenario-Based Questions", desc: "Batch failure, cross-contamination, low yield, calibration drift & data integrity." },
    { sec: "Sec 07", title: "Short Notes", desc: "GMP, GLP, GDP, cleanroom grades, ICH stability zones & pharma water systems." },
    { sec: "Sec 08", title: "65+ Important Full Forms", desc: "Grouped full-form cheat sheet for campus & plant written tests." },
    { sec: "Sec 09", title: "Night-Before Rapid Revision", desc: "One-line crisp answers and master comparison tables." },
    { sec: "Sec 10", title: "Interview-Day & Resume Tips", desc: "Checklist, common fresher mistakes, tough questions & ATS resume strategy." },
    { sec: "Sec 11", title: "Extra Practice Zone", desc: "30-question self-test with answer key, mock sheet & 7-day study plan." },
];

export default function PharmaInterviewPrepKitPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "Pharma Interview Preparation Kit", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Pharma Interview Complete Preparation Kit (QA | QC | Production) — 58 Pages",
                    description:
                        "Complete 58-page interview handbook for B.Pharm freshers with 200+ QA, QC, Production & HR Q&As, 15+ flow diagrams, and 65+ full forms.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-16",
                    dateModified: "2026-12-16",
                    imageUrl: "/images/interview-preview/preview-01.webp",
                })}
            />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#4C1D95] via-[#6D28D9] to-[#7C3AED] p-6 sm:p-10 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider">
                        QA · QC · Production · HR Interview Kit
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#DDD6FE] text-[#4C1D95] text-[11px] font-black uppercase tracking-wider">
                        58 Pages · ₹149 on Android App
                    </span>
                </div>
                <h1 className="font-display text-[26px] sm:text-[38px] font-black leading-tight mb-3">
                    Pharma Interview Complete Preparation Kit (QA | QC | Production)
                </h1>
                <p className="font-sans text-[14px] sm:text-[16px] text-white/90 max-w-[780px] leading-relaxed mb-5">
                    Written in simple, clear English specifically for B.Pharm and D.Pharm freshers preparing for Sun Pharma, Cipla, Dr. Reddy&apos;s, Lupin, Zydus, and Torrent walk-in &amp; campus interviews. Covers 200+ Q&amp;As, 15+ flow diagrams, and a 7-day preparation plan.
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
                className="mb-10 rounded-[18px] border-2 border-[#DDD6FE] bg-gradient-to-r from-[#F5F3FF] via-white to-[#EEF2FF] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
                <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#7C3AED] mb-1">
                        <ShieldCheck size={14} /> Lifetime In-App Access · Included in ₹499 VIP Pass
                    </div>
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B] mb-1">
                        Unlock the 58-Page Interview Prep Kit for ₹149
                    </h2>
                    <p className="font-sans text-[13px] sm:text-[14px] text-[#4B5563]">
                        200+ solved questions, 15+ process flow diagrams, 65+ written-test full forms &amp; 30-question self-test inside the PharmaCode app.
                    </p>
                </div>
                <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#7C3AED] text-white font-display font-extrabold text-[14px] shadow-md hover:bg-[#6D28D9] transition-colors"
                >
                    Buy Kit · ₹149 on App <ArrowRight size={16} />
                </a>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    How does this kit prepare B.Pharm freshers for QA, QC, and Production interviews?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F5F3FF] border-l-4 border-[#7C3AED] p-4 rounded-r-xl">
                    This 58-page handbook combines HR answers, Production (granulation, tablet defects, BMR, HVAC), Quality Assurance (deviations, CAPA, OOS, ALCOA), and Quality Control (HPLC, dissolution, stability) with 15+ visual flow diagrams, 65+ full forms, and a 7-day study plan tailored for fresher interviews.
                </p>
            </section>

            <section id="demo-preview" className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-1">
                    Inside the Kit · Verified Sample Pages
                </h2>
                <p className="font-sans text-[13px] text-[#64748B] mb-4">
                    Real pages from the 58-page Pharma Interview Preparation Kit
                </p>
                <ProtectedDemoGrid pages={DEMO_PAGES} targetHref="#get-guide" />
            </section>

            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-5">
                    11-Section Structured Curriculum
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {SECTIONS.map((item) => (
                        <div key={item.sec} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs">
                            <span className="text-[11px] font-black uppercase tracking-wider text-[#7C3AED]">
                                {item.sec}
                            </span>
                            <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mt-0.5 mb-1">
                                {item.title}
                            </h3>
                            <p className="font-sans text-[13px] text-[#475569] leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Authoritative Pharma References
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                        <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#7C3AED] hover:underline">
                            pci.nic.in — Industrial Pharmacy &amp; Quality Assurance Standards
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">CDSCO Schedule M &amp; GMP:</cite>{" "}
                        <a href="https://cdsco.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#7C3AED] hover:underline">
                            cdsco.gov.in — Indian Pharmaceutical Manufacturing Guidelines
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
