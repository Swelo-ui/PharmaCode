import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import {
    PenLine,
    ArrowRight,
    Sparkles,
    Target,
    BarChart3,
    ClipboardCheck,
    Code2,
    FlaskConical,
    Leaf,
    HeartPulse,
    MessageSquare,
    GraduationCap,
    FileText,
    BadgeCheck,
    Briefcase,
    Microscope,
    Pill,
    ShieldCheck,
    BookOpen,
    Cpu,
    Calendar,
    Flame,
    Database,
    Award,
    type LucideIcon,
} from "lucide-react";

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

interface BlogPost {
    tag: string;
    icon: LucideIcon;
    title: string;
    date: string;
    color: string;
    tint: string;
    href?: string;
    isNew?: boolean;
}

const POSTS: BlogPost[] = [
    {
        tag: "GPAT 2027 · 49-Day Plan",
        icon: Target,
        title: "GPAT 2027 High-Weightage Topics, Priority Map & 49-Day Plan",
        date: "Jan 2027",
        color: "#BE185D",
        tint: "#FDF2F8",
        href: "/blog/gpat-2027-high-weightage-topics-priority-map-49-day-plan/",
        isNew: true,
    },
    {
        tag: "NBEMS GPAT 2027",
        icon: Target,
        title: "GPAT 2027 Preparation: Mock Test, Pacing & Scoring Examples",
        date: "Dec 2026",
        color: "#4C6EF5",
        tint: "#EEF2FF",
        href: "/blog/nbems-gpat-2027-exam-pattern-marking-scheme-mock-test/",
        isNew: true,
    },
    {
        tag: "BP201T · Semester 2",
        icon: BarChart3,
        title: "BP201T Applied Biostatistics: Worked Examples & Python",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/bp201t-applied-biostatistics-data-analytics-guide/",
        isNew: true,
    },
    {
        tag: "Regulatory & GCP",
        icon: ClipboardCheck,
        title: "5 Regulatory Affairs & GCP Study Options: Fees and Certificates",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/free-regulatory-affairs-courses-with-certificate/",
        isNew: true,
    },
    {
        tag: "BP101T · Python Guide",
        icon: Code2,
        title: "BP101T Python Notes, Lab Programs & Free Unit PDFs",
        date: "Dec 2026",
        color: "#4C6EF5",
        tint: "#EEF2FF",
        href: "/blog/bp101t-basics-of-python-programming-notes-lab-programs-pdf/",
        isNew: true,
    },
    {
        tag: "BP111P · Free Lab PDF",
        icon: FlaskConical,
        title: "BP111P Inorganic & Analytical Chemistry Practical File PDF (40 Pages)",
        date: "Dec 2026",
        color: "#2563EB",
        tint: "#EFF6FF",
        href: "/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "BP110P · Free Lab PDF",
        icon: Leaf,
        title: "BP110P Pharmacognosy Practical File PDF (36 Pages, 14 Experiments)",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/bp110p-pharmacognosy-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "BP109P · Free Lab PDF",
        icon: HeartPulse,
        title: "BP109P HAPP-I Practical File PDF (42 Pages, 17 Experiments & 7 Cases)",
        date: "Dec 2026",
        color: "#BE185D",
        tint: "#FCE7F3",
        href: "/blog/bp109p-happ-1-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "BP108P · Free Lab PDF",
        icon: MessageSquare,
        title: "BP108P Healthcare Psychology & Communication Practical PDF (32 Pages)",
        date: "Dec 2026",
        color: "#4338CA",
        tint: "#EEF2FF",
        href: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "BP107P · Free Lab PDF",
        icon: FlaskConical,
        title: "BP107P General Pharmacy Practical File PDF (42 Pages, All 16 Experiments)",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/bp107p-general-pharmacy-practical-file-pdf/",
        isNew: true,
    },
    {
        tag: "PCI 2026 NEP Rules",
        icon: GraduationCap,
        title: "B.Pharm Lateral Entry After D.Pharm (2026 NEP): Bridge Courses & 47 Credits",
        date: "Dec 2026",
        color: "#1A2B6B",
        tint: "#F0F4FF",
        href: "/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/",
        isNew: true,
    },
    {
        tag: "PCI 2026 NEP Rules",
        icon: FlaskConical,
        title: "B.Pharm Internship (240 Hours) & Research Project Rules (PCI 2026 NEP)",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/bpharm-mandatory-internship-240-hours-research-project-guide/",
        isNew: true,
    },
    {
        tag: "PCI 2026 NEP Rules",
        icon: FileText,
        title: "PCI B.Pharm Passing Marks & Exam Rules: 2026 NEP (40+60) vs Old (75+25)",
        date: "Dec 2026",
        color: "#2563EB",
        tint: "#EFF6FF",
        href: "/blog/pci-bpharm-passing-marks-75-25-exam-rules/",
        isNew: true,
    },
    {
        tag: "Pharmacist License",
        icon: BadgeCheck,
        title: "How to Register as a Pharmacist in India After B.Pharm (State Council & DigiPharmed)",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/pharmacist-license-registration-india-state-pharmacy-council/",
        isNew: true,
    },
    {
        tag: "Career & Salary",
        icon: Briefcase,
        title: "Jobs & Fresher Salary After B.Pharm in India (PV, QA, QC & Medical Coding)",
        date: "Dec 2026",
        color: "#EA580C",
        tint: "#FFF7ED",
        href: "/blog/bpharm-jobs-fresher-salary-india-2026/",
        isNew: true,
    },
    {
        tag: "Free Clinical Research",
        icon: Award,
        title: "Free Clinical Research & ICH-GCP Courses with Certificates (NIDA & Global Health Network)",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/free-clinical-research-courses-with-certificate/",
        isNew: true,
    },
    {
        tag: "GPAT 2027 Guide",
        icon: BarChart3,
        title: "GPAT 2027 Preparation: 2026 NBEMS Blueprint, Weightage & Books",
        date: "Dec 2026",
        color: "#4338CA",
        tint: "#EEF2FF",
        href: "/blog/gpat-2027-syllabus-subject-wise-weightage-books/",
        isNew: true,
    },
    {
        tag: "B.Pharm Sem 1",
        icon: BookOpen,
        title: "BPharm 1st Semester NEP 2020: Subjects, 21 Credits & Free Notes PDF",
        date: "Dec 2026",
        color: "#4C6EF5",
        tint: "#EFF6FF",
        href: "/blog/bpharm-1st-semester-nep-2020-notes-study-plan/",
        isNew: true,
    },
    {
        tag: "BP701T · Spectroscopy",
        icon: Microscope,
        title: "UV-Visible-IR Spectroscopy: Practical Training Manual (51 Pages)",
        date: "Dec 2026",
        color: "#4338CA",
        tint: "#EEF2FF",
        href: "/blog/uv-visible-ir-spectroscopy-practical-manual/",
        isNew: true,
    },
    {
        tag: "GPAT · Pharmacology",
        icon: Pill,
        title: "GPAT Pharmacology Quick Revision Notes — 10 Units, Master Tables & 25 MCQs",
        date: "Dec 2026",
        color: "#0F766E",
        tint: "#F0FDFA",
        href: "/blog/gpat-pharmacology-quick-revision-notes/",
        isNew: true,
    },
    {
        tag: "QA & QMS Kit · ₹199",
        icon: Flame,
        title: "Pharma Quality Assurance & QMS Mastery Kit — Industrial QA, IPQA & QMS Playbook",
        date: "Dec 2026",
        color: "#EA580C",
        tint: "#FFF7ED",
        href: "/blog/qa-qms-mastery-kit/",
        isNew: true,
    },
    {
        tag: "CDM Manual · ₹149",
        icon: Database,
        title: "Clinical Data Management (CDM) — Training Manual: From Protocol to DB Lock",
        date: "Dec 2026",
        color: "#0D9488",
        tint: "#F0FDFA",
        href: "/blog/clinical-data-management-guide/",
        isNew: true,
    },
    {
        tag: "Interview Kit · ₹149",
        icon: Briefcase,
        title: "Pharma Interview Complete Preparation Kit (QA | QC | Production · 58 Pages)",
        date: "Dec 2026",
        color: "#7C3AED",
        tint: "#F5F3FF",
        href: "/blog/pharma-interview-preparation-kit/",
        isNew: true,
    },
    {
        tag: "CRO Manual · Free",
        icon: ShieldCheck,
        title: "CRO Operations Manual (2026 Edition) — ICH-GCP, Monitoring & 50+ CRA Q&A",
        date: "Dec 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/cro-operations-manual/",
        isNew: true,
    },
    {
        tag: "RA Complete Guide",
        icon: FileText,
        title: "Regulatory Affairs (RA) — Complete Guide: From Dossier to Drug Approval",
        date: "Sep 2026",
        color: "#4C6EF5",
        tint: "#EEF2FF",
        href: "/blog/regulatory-affairs-complete-guide/",
        isNew: true,
    },
    {
        tag: "Free QA Course",
        icon: ShieldCheck,
        title: "Free Pharmaceutical Quality Assurance (QA) Course with Certificate — Pharma Lesson",
        date: "Aug 2026",
        color: "#0D9488",
        tint: "#F0FDFA",
        href: "/blog/free-pharmaceutical-quality-assurance-certification/",
        isNew: true,
    },
    {
        tag: "Free PV Courses",
        icon: GraduationCap,
        title: "10 Free Pharmacovigilance Courses with Certificates — WHO-UMC Platform",
        date: "Aug 2026",
        color: "#059669",
        tint: "#ECFDF5",
        href: "/blog/free-pharmacovigilance-courses-who-umc/",
        isNew: true,
    },
    {
        tag: "PV Interview Kit",
        icon: Flame,
        title: "Pharmacovigilance — Complete Guide & Interview Preparation Kit (44 Pages)",
        date: "Aug 2026",
        color: "#DC2626",
        tint: "#FEF2F2",
        href: "/blog/pharmacovigilance-interview-preparation-kit/",
        isNew: true,
    },
    {
        tag: "Syllabus Guide",
        icon: BookOpen,
        title: "B.Pharm NEP 2020 vs Old Curriculum — Complete Comparison",
        date: "May 2026",
        color: "#4C6EF5",
        tint: "#EEF2FF",
    },
    {
        tag: "Python in Pharma",
        icon: Code2,
        title: "BP101T Python Programming — Beginner's Guide for Pharmacy Students",
        date: "May 2026",
        color: "#10B981",
        tint: "#ECFDF5",
    },
    {
        tag: "AI & Pharma",
        icon: Cpu,
        title: "BP604T AI in Pharmaceutical Sciences — All Units Explained",
        date: "Apr 2026",
        color: "#06B6D4",
        tint: "#ECFEFF",
    },
    {
        tag: "Career",
        icon: Briefcase,
        title: "Pharmacovigilance vs Regulatory Affairs — Which Career to Choose?",
        date: "Apr 2026",
        color: "#F97316",
        tint: "#FFF7ED",
    },
    {
        tag: "Internship",
        icon: GraduationCap,
        title: "How to Make the Most of Your Semester 4 Mandatory Internship",
        date: "Mar 2026",
        color: "#EC4899",
        tint: "#FDF2F8",
    },
];

export default function BlogPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
    ];
    const publishedCount = POSTS.filter((p) => p.href).length;

    return (
        <div className="mx-auto w-full max-w-[1080px] px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <Breadcrumb items={breadcrumbs} />

            {/* Branded PharmaCode Header */}
            <header className="mt-4 mb-8 rounded-[22px] bg-gradient-to-br from-[#0F1D5C] via-[#1A2B6B] to-[#4C6EF5] p-6 sm:p-8 text-white shadow-lg">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-wider text-[#C7D2FE]">
                    <PenLine size={13} strokeWidth={2.4} aria-hidden="true" />
                    PharmaCode Editorial Desk
                </div>
                <h1 className="font-display text-[28px] sm:text-[36px] font-black leading-tight text-white">
                    PharmaCode Blog &amp; Study Guides
                </h1>
                <p className="mt-2 max-w-[64ch] font-sans text-[13.5px] sm:text-[15px] leading-relaxed text-[#E0E7FF]">
                    Practical lab manuals, PCI NEP 2020 rule breakdowns, GPAT preparation blueprints, and pharmacy career guides reviewed for B.Pharm students in India.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5 text-[12px] font-bold">
                    <span className="rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-white">
                        {publishedCount} Published Guides
                    </span>
                    <span className="rounded-xl border border-[#6EE7B7]/35 bg-[#10B981]/20 px-3 py-1.5 text-[#A7F3D0]">
                        PCI NEP 2020 Aligned
                    </span>
                    <span className="rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-[#DBEAFE]">
                        Free Lab Manuals &amp; Career Kits
                    </span>
                </div>
            </header>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {POSTS.map((p, i) => {
                    const Icon = p.icon;
                    const cardClass =
                        "group flex h-full flex-col overflow-hidden rounded-[18px] border border-[#E0E8FF] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4C6EF5]/45 hover:shadow-md";

                    const inner = (
                        <>
                            {/* Top tinted accent strip */}
                            <div
                                className="flex items-center justify-between gap-2 border-b border-[#E8EDFF]/80 px-4 py-3"
                                style={{ background: p.tint }}
                            >
                                <span
                                    className="inline-flex min-w-0 items-center gap-1.5 font-sans text-[11px] font-bold"
                                    style={{ color: p.color }}
                                >
                                    <span
                                        className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white shadow-2xs"
                                        style={{ color: p.color }}
                                    >
                                        <Icon size={13} strokeWidth={2.3} aria-hidden="true" />
                                    </span>
                                    <span className="truncate">{p.tag}</span>
                                </span>
                                {p.isNew && (
                                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#1A2B6B] px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-white">
                                        <Sparkles size={9} strokeWidth={2.5} aria-hidden="true" />
                                        New
                                    </span>
                                )}
                            </div>

                            {/* Body */}
                            <div className="flex flex-1 flex-col p-4 sm:p-5">
                                <h2 className="mb-4 font-display text-[15px] sm:text-[15.5px] font-extrabold leading-snug text-[#1A2B6B] transition-colors group-hover:text-[#4C6EF5] line-clamp-3">
                                    {p.title}
                                </h2>

                                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#F0F4FF] pt-3.5">
                                    <span className="inline-flex items-center gap-1.5 font-sans text-[11.5px] font-medium text-[#6B7FA3]">
                                        <Calendar size={12} className="text-[#94A3B8]" aria-hidden="true" />
                                        {p.date}
                                    </span>
                                    <span
                                        className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-sans text-[12px] font-bold transition-colors ${
                                            p.href
                                                ? "bg-[#F0F4FF] text-[#1A2B6B] group-hover:bg-[#4C6EF5] group-hover:text-white"
                                                : "bg-[#F8FAFC] text-[#94A3B8]"
                                        }`}
                                    >
                                        {p.href ? (
                                            <>
                                                Read <ArrowRight size={12} strokeWidth={2.5} aria-hidden="true" />
                                            </>
                                        ) : (
                                            "Soon"
                                        )}
                                    </span>
                                </div>
                            </div>
                        </>
                    );

                    return (
                        <article
                            key={p.href ?? `${p.tag}-${i}`}
                            className={`fade-up fade-up-${Math.min(i + 1, 8)} h-full`}
                        >
                            {p.href ? (
                                <Link href={p.href} className={cardClass}>
                                    {inner}
                                </Link>
                            ) : (
                                <div className={cardClass}>{inner}</div>
                            )}
                        </article>
                    );
                })}
            </div>
        </div>
    );
}
