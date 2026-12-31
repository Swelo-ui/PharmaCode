import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PenLine, ArrowRight, Sparkles } from "lucide-react";

export const metadata: Metadata = {
    title: "Pharmacy Study Tips, Syllabus Guides & Career Advice — Blog",
    description:
        "PharmaCode blog — B.Pharm syllabus guides, GPAT preparation tips, Python & AI in pharmacy, career advice and study strategies for pharmacy students.",
    alternates: { canonical: absUrl("/blog/") },
    keywords: [
        "B.Pharm blog",
        "pharmacy study tips",
        "GPAT preparation tips",
        "B.Pharm NEP 2020 syllabus comparison",
        "Python in pharmacy guides",
        "AI in pharmaceutical sciences blog",
        "pharmacovigilance vs regulatory affairs",
        "pharmacy career advice India",
        "B.Pharm semester 4 internship template",
        "pharmacy student notes updates",
        "pharmacovigilance interview preparation",
        "PV interview guide PDF",
    ],
    ...buildSocialMetadata({
        title: "PharmaCode Blog — Pharmacy Study Guides & Career Tips",
        description: "B.Pharm NEP 2020 syllabus comparison, GPAT preparation tips, Python & AI in pharmacy, and career advice for pharmacy students.",
        path: "/blog/",
        imageAlt: "PharmaCode Blog",
    }),
};

const POSTS: {
    tag: string;
    title: string;
    date: string;
    color: string;
    bg: string;
    href?: string;
    isNew?: boolean;
}[] = [
    {
        tag: "🎯 NBEMS GPAT 2027",
        title: "NBEMS GPAT 2027 Exam Pattern, Negative Marking Math & Free Mock Test",
        date: "Dec 2026",
        color: "#4C6EF5",
        bg: "linear-gradient(135deg, #EEF2FF, #DBEAFE, #F0F4FF)",
        href: "/blog/nbems-gpat-2027-exam-pattern-marking-scheme-mock-test/",
        isNew: true,
    },
    {
        tag: "📊 BP201T · Semester 2",
        title: "BP201T Applied Biostatistics & Data Analytics: Guide & Reality Checks",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #D1FAE5, #F0F4FF)",
        href: "/blog/bp201t-applied-biostatistics-data-analytics-guide/",
        isNew: true,
    },
    {
        tag: "📋 Regulatory & GCP · ₹0 Certs",
        title: "5 Free Regulatory & GCP Courses With Real Certificate (2026)",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #DBEAFE, #EEF2FF)",
        href: "/blog/free-regulatory-affairs-courses-with-certificate/",
        isNew: true,
    },
    {
        tag: "🐍 BP101T · Python Guide",
        title: "BP101T Python Notes, Lab Programs & Free PDF (PCI 2026 NEP)",
        date: "Dec 2026",
        color: "#4C6EF5",
        bg: "linear-gradient(135deg, #EEF2FF, #DBEAFE, #F0F4FF)",
        href: "/blog/bp101t-basics-of-python-programming-notes-lab-programs-pdf/",
        isNew: true,
    },
    {
        tag: "🧪 BP111P · Free Lab PDF",
        title: "BP111P Inorganic & Analytical Chemistry Practical File PDF (40 Pages)",
        date: "Dec 2026",
        color: "#2563EB",
        bg: "linear-gradient(135deg, #EFF6FF, #DBEAFE, #ECFDF5)",
        href: "/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "🌿 BP110P · Free Lab PDF",
        title: "BP110P Pharmacognosy Practical File PDF (36 Pages, 14 Experiments)",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #D1FAE5, #FEF3C7)",
        href: "/blog/bp110p-pharmacognosy-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "🫀 BP109P · Free Lab PDF",
        title: "BP109P HAPP-I Practical File PDF (42 Pages, 17 Experiments & 7 Cases)",
        date: "Dec 2026",
        color: "#BE185D",
        bg: "linear-gradient(135deg, #FCE7F3, #FFE4E6, #EFF6FF)",
        href: "/blog/bp109p-happ-1-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "💬 BP108P · Free Lab PDF",
        title: "BP108P Healthcare Psychology & Communication Practical PDF (32 Pages)",
        date: "Dec 2026",
        color: "#4338CA",
        bg: "linear-gradient(135deg, #EEF2FF, #E0E7FF, #ECFDF5)",
        href: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "🧪 BP107P · Free Lab PDF",
        title: "BP107P General Pharmacy Practical File PDF (42 Pages, All 16 Experiments)",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #D1FAE5, #EFF6FF)",
        href: "/blog/bp107p-general-pharmacy-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "🎓 PCI 2026 NEP Rules",
        title: "B.Pharm Lateral Entry After D.Pharm (2026 NEP): Bridge Courses & 47 Credits",
        date: "Dec 2026",
        color: "#1A2B6B",
        bg: "linear-gradient(135deg, #F0F4FF, #E0E7FF, #F8FAFC)",
        href: "/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/",
        isNew: true,
    },
    {
        tag: "🧪 PCI 2026 NEP Rules",
        title: "B.Pharm Internship (240 Hours) & Research Project Rules (PCI 2026 NEP)",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #D1FAE5, #F8FAFC)",
        href: "/blog/bpharm-mandatory-internship-240-hours-research-project-guide/",
        isNew: true,
    },
    {
        tag: "📝 PCI 2026 NEP Rules",
        title: "PCI B.Pharm Passing Marks & Exam Rules: 2026 NEP (40+60) vs Old (75+25)",
        date: "Dec 2026",
        color: "#2563EB",
        bg: "linear-gradient(135deg, #EFF6FF, #DBEAFE, #EEF2FF)",
        href: "/blog/pci-bpharm-passing-marks-75-25-exam-rules/",
        isNew: true,
    },
    {
        tag: "🪪 Pharmacist License",
        title: "How to Register as a Pharmacist in India After B.Pharm (State Council & DigiPharmed)",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #D1FAE5, #F0FDFA)",
        href: "/blog/pharmacist-license-registration-india-state-pharmacy-council/",
        isNew: true,
    },
    {
        tag: "💼 Career & Salary 2026",
        title: "Jobs & Fresher Salary After B.Pharm in India (PV, QA, QC & Medical Coding)",
        date: "Dec 2026",
        color: "#EA580C",
        bg: "linear-gradient(135deg, #FFF7ED, #FFEDD5, #FEF3C7)",
        href: "/blog/bpharm-jobs-fresher-salary-india-2026/",
        isNew: true,
    },
    {
        tag: "🎓 Free Clinical Research",
        title: "Free Clinical Research & ICH-GCP Courses with Certificates (NIDA & Global Health Network)",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #D1FAE5, #F0FDFA)",
        href: "/blog/free-clinical-research-courses-with-certificate/",
        isNew: true,
    },
    {
        tag: "📊 GPAT 2027 Guide",
        title: "GPAT 2027 Syllabus, Subject-Wise Weightage & Standard Books (NBEMS Blueprint)",
        date: "Dec 2026",
        color: "#4338CA",
        bg: "linear-gradient(135deg, #EEF2FF, #E0E7FF, #F5F3FF)",
        href: "/blog/gpat-2027-syllabus-subject-wise-weightage-books/",
        isNew: true,
    },
    {
        tag: "📘 BPharm Sem 1",
        title: "BPharm 1st Semester NEP 2020: Subjects, 21 Credits & Free Notes PDF",
        date: "Dec 2026",
        color: "#4C6EF5",
        bg: "linear-gradient(135deg, #EFF6FF, #DBEAFE, #EEF2FF)",
        href: "/blog/bpharm-1st-semester-nep-2020-notes-study-plan/",
        isNew: true,
    },
    {
        tag: "🔬 BP701T · Spectroscopy Kit",
        title: "UV-Visible-IR Spectroscopy: Practical Training Manual (51 Pages)",
        date: "Dec 2026",
        color: "#4338CA",
        bg: "linear-gradient(135deg, #EEF2FF, #E0E7FF, #F5F3FF)",
        href: "/blog/uv-visible-ir-spectroscopy-practical-manual/",
        isNew: true,
    },
    {
        tag: "💊 GPAT 2027 · Pharmacology",
        title: "GPAT Pharmacology Quick Revision Notes — 10 Units, Master Tables & 25 MCQs",
        date: "Dec 2026",
        color: "#0F766E",
        bg: "linear-gradient(135deg, #F0FDFA, #CCFBF1, #ECFDF5)",
        href: "/blog/gpat-pharmacology-quick-revision-notes/",
        isNew: true,
    },
    {
        tag: "🔥 QA & QMS Mastery Kit · ₹199",
        title: "Pharma Quality Assurance & QMS Mastery Kit — Industrial QA, IPQA & QMS Playbook",
        date: "Dec 2026",
        color: "#EA580C",
        bg: "linear-gradient(135deg, #FFF7ED, #FFEDD5, #FEF3C7)",
        href: "/blog/qa-qms-mastery-kit/",
        isNew: true,
    },
    {
        tag: "CDM Training Manual · ₹149",
        title: "Clinical Data Management (CDM) — Training Manual: From Protocol to DB Lock",
        date: "Dec 2026",
        color: "#0D9488",
        bg: "linear-gradient(135deg, #F0FDFA, #CCFBF1, #E0F2FE)",
        href: "/blog/clinical-data-management-guide/",
        isNew: true,
    },
    {
        tag: "Interview Kit · ₹149",
        title: "Pharma Interview Complete Preparation Kit (QA | QC | Production · 58 Pages)",
        date: "Dec 2026",
        color: "#7C3AED",
        bg: "linear-gradient(135deg, #F5F3FF, #EDE9FE, #EEF2FF)",
        href: "/blog/pharma-interview-preparation-kit/",
        isNew: true,
    },
    {
        tag: "CRO Manual · 100% Free",
        title: "CRO Operations Manual (2026 Edition) — ICH-GCP, Monitoring & 50+ CRA Q&A",
        date: "Dec 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #D1FAE5, #F0FDFA)",
        href: "/blog/cro-operations-manual/",
        isNew: true,
    },
    {
        tag: "RA Complete Guide",
        title: "Regulatory Affairs (RA) — Complete Guide: From Dossier to Drug Approval",
        date: "Sep 2026",
        color: "#4C6EF5",
        bg: "linear-gradient(135deg, #EEF2FF, #E0E7FF, #DBEAFE)",
        href: "/blog/regulatory-affairs-complete-guide/",
        isNew: true,
    },
    {
        tag: "Free QA Course",
        title: "Free Pharmaceutical Quality Assurance (QA) Course with Certificate — Pharma Lesson",
        date: "Aug 2026",
        color: "#0D9488",
        bg: "linear-gradient(135deg, #F0FDFA, #ECFDF5, #EEF2FF)",
        href: "/blog/free-pharmaceutical-quality-assurance-certification/",
        isNew: true,
    },
    {
        tag: "🎓 Free PV Courses",
        title: "10 Free Pharmacovigilance Courses with Certificates — WHO-UMC Platform",
        date: "Aug 2026",
        color: "#059669",
        bg: "linear-gradient(135deg, #ECFDF5, #F0FDF4, #EEF2FF)",
        href: "/blog/free-pharmacovigilance-courses-who-umc/",
        isNew: true,
    },
    {
        tag: "🔥 PV Interview Kit",
        title: "Pharmacovigilance — Complete Guide & Interview Preparation Kit (44 Pages)",
        date: "Aug 2026",
        color: "#DC2626",
        bg: "linear-gradient(135deg, #FEF2F2, #FFF1F2, #EEF2FF)",
        href: "/blog/pharmacovigilance-interview-preparation-kit/",
        isNew: true,
    },
    {
        tag: "Syllabus Guide",
        title: "B.Pharm NEP 2020 vs Old Curriculum — Complete Comparison",
        date: "May 2026",
        color: "#4C6EF5",
        bg: "#EEF2FF",
    },
    {
        tag: "Python in Pharma",
        title: "BP101T Python Programming — Beginner's Guide for Pharmacy Students",
        date: "May 2026",
        color: "#10B981",
        bg: "#ECFDF5",
    },
    {
        tag: "AI & Pharma",
        title: "BP604T AI in Pharmaceutical Sciences — All Units Explained",
        date: "Apr 2026",
        color: "#06B6D4",
        bg: "#ECFEFF",
    },
    {
        tag: "Career",
        title: "Pharmacovigilance vs Regulatory Affairs — Which Career to Choose?",
        date: "Apr 2026",
        color: "#F97316",
        bg: "#FFF7ED",
    },
    {
        tag: "GPAT Prep",
        title: "GPAT 2027 High-Weightage Topics from NEP 2020 Syllabus",
        date: "Mar 2026",
        color: "#8B5CF6",
        bg: "#F5F3FF",
    },
    {
        tag: "Internship",
        title: "How to Make the Most of Your Semester 4 Mandatory Internship",
        date: "Mar 2026",
        color: "#EC4899",
        bg: "#FDF2F8",
    },
];

export default function BlogPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
    ];

    return (
        <div className="mx-auto w-full max-w-[960px] px-5 sm:px-8 py-8 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <Breadcrumb items={breadcrumbs} />

            <h1 className="fade-up mb-2 font-display text-[26px] sm:text-[32px] font-black text-primary leading-tight flex items-center gap-3">
                <PenLine size={28} strokeWidth={2.5} className="text-secondary shrink-0" />
                PharmaCode Blog
            </h1>
            <p className="fade-up fade-up-1 mb-7 font-sans text-[13px] sm:text-[14px] text-[#6B7FA3]">
                Study guides, career tips, syllabus analysis and more
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {POSTS.map((p, i) => {
                    const CardWrapper = p.href ? Link : "div";
                    const wrapperProps = p.href ? { href: p.href } : {};

                    return (
                        <article
                            key={i}
                            className={`fade-up fade-up-${Math.min(i + 1, 8)} lift flex flex-col justify-between overflow-hidden rounded-[16px] border bg-white ${p.isNew ? "border-[#FCA5A5] ring-2 ring-[#FCA5A5]/30 shadow-lg" : "border-[#E8EDFF]"}`}
                        >
                            {/* @ts-expect-error polymorphic wrapper */}
                            <CardWrapper {...wrapperProps} className={p.href ? "block" : ""}>
                                <div>
                                    <div
                                        className="px-[18px] pb-3.5 pt-5 relative"
                                        style={{ background: p.bg }}
                                    >
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span
                                                className="rounded-md px-2.5 py-[3px] text-[10px] sm:text-[11px] font-bold"
                                                style={{
                                                    background: `${p.color}22`,
                                                    color: p.color,
                                                }}
                                            >
                                                {p.tag}
                                            </span>
                                            {p.isNew && (
                                                <span className="inline-flex items-center gap-1 rounded-full bg-[#DC2626] px-2 py-[2px] text-[9px] font-bold text-white uppercase tracking-wider">
                                                    <Sparkles size={9} strokeWidth={2.5} /> New
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="px-[18px] pt-4">
                                        <h3
                                            className="mb-2.5 font-display text-[14px] sm:text-[15px] font-extrabold leading-tight text-primary line-clamp-2"
                                            style={{ minHeight: "2.5rem" }}
                                        >
                                            {p.title}
                                        </h3>
                                    </div>
                                </div>
                                <div className="px-[18px] pb-[18px] pt-2">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="text-[11px] sm:text-[12px] text-[#9CA3AF]">{p.date}</span>
                                        <span
                                            className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] bg-transparent px-3.5 py-1.5 text-[11px] sm:text-[12px] font-bold transition-all duration-150 hover:bg-[#F8FAFF]"
                                            style={{ borderColor: p.color, color: p.color }}
                                        >
                                            {p.href ? (
                                                <>
                                                    View <ArrowRight size={12} strokeWidth={2.5} />
                                                </>
                                            ) : (
                                                "Coming Soon"
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </CardWrapper>
                        </article>
                    );
                })}
            </div>
        </div>
    );
}
