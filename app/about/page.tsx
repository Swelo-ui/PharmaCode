import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { StudentReviewsMarquee } from "@/components/StudentReviewsMarquee";
import { breadcrumbSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import {
    Sparkles, ShieldCheck, Compass, FileCheck2,
    Briefcase, GraduationCap, ArrowRight,
    BookOpen, Award, Target, HelpCircle, Newspaper, Library, Users2, FileText,
    TrendingUp, UserCheck, Linkedin, ExternalLink, Mail
} from "lucide-react";

export const revalidate = 86400;

export const metadata: Metadata = {
    title: "About Us and Our Editorial Standards",
    description:
        "Learn about PharmaCode — India's trusted platform for B.Pharm students & graduates. Guiding you into QA, RA, Pharmacovigilance, and Clinical Research roles with free notes and career support.",
    alternates: { canonical: absUrl("/about/") },
    keywords: [
        "About PharmaCode",
        "PharmaCode career guidance",
        "B.Pharm career opportunities",
        "Pharmacovigilance guidance freshers",
        "Regulatory Affairs career B.Pharm",
        "QA QC pharmacy jobs India",
        "PCI NEP 2020 free study material",
    ],
    ...buildSocialMetadata({
        title: "About PharmaCode — Code · Cure · Care",
        description: "Your Career. Our Guidance. Real Opportunities. Empowering B.Pharm students and graduates with free NEP 2020 study notes and career support.",
        path: "/about/",
        imageAlt: "PharmaCode Career Guidance & Notes",
    }),
};

export default function AboutPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about/" },
    ];

    const aboutSchema = {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About PharmaCode",
        description: "India's trusted career guidance & NEP 2020 syllabus platform for B.Pharm students.",
        url: absUrl("/about/"),
        mainEntity: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode",
            url: absUrl("/"),
            logo: absUrl("/logo.png"),
            description: "Guiding B.Pharm graduates into QA, RA, Pharmacovigilance, and Clinical Research.",
            sameAs: [SITE.linkedInUrl],
            founder: {
                "@type": "Person",
                name: "Himanshu Sharma",
                jobTitle: "Founder & Registered Pharmacist",
                email: "himanshusharma.shriram@gmail.com",
                image: absUrl("/images/himanshu-sharma-founder.jpg"),
                url: absUrl("/about/#founder"),
                sameAs: ["https://www.linkedin.com/in/himanshu-sharma-374421326/"],
                alumniOf: {
                    "@type": "CollegeOrUniversity",
                    name: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV University)",
                },
                hasCredential: [
                    {
                        "@type": "EducationalOccupationalCredential",
                        name: "Bachelor of Pharmacy (B.Pharm)",
                    },
                    {
                        "@type": "EducationalOccupationalCredential",
                        name: "Registered Pharmacist — Madhya Pradesh State Pharmacy Council",
                    },
                ],
            },
        },
    };

    return (
        <div className="mx-auto w-full max-w-[1080px] px-3.5 xs:px-5 sm:px-8 py-6 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd data={aboutSchema} />
            <Breadcrumb items={breadcrumbs} />

            {/* ── HERO BANNER ── */}
            <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#0F1D5C] via-[#1A2B6B] to-[#3B59C8] p-5 xs:p-6 sm:p-10 text-white mb-6 sm:mb-8 shadow-xl border border-white/10">
                {/* Glow Background blobs */}
                <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#4C6EF5]/25 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#93C5FD]/15 blur-3xl pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                    <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                        {/* 2-Pill Badge System — PV Kit Style */}
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/25 border border-[#10B981]/40 px-3.5 py-1 text-[11px] font-extrabold text-[#6EE7B7] uppercase tracking-wider shadow-sm">
                                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                                ✨ PharmaCode Platform
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[11px] font-extrabold text-[#93C5FD] uppercase tracking-wider">
                                Code • Cure • Care
                            </span>
                        </div>

                        <h1 className="font-display text-[24px] xs:text-[28px] sm:text-[40px] font-black leading-[1.15] tracking-tight">
                            Your Career. <span className="text-[#6EE7B7]">Our Guidance.</span>
                            <br />
                            <span className="text-[#FCA5A5]">Real Opportunities.</span>
                        </h1>

                        <p className="font-sans text-[13.5px] sm:text-[16px] text-[#C7D2FE] leading-relaxed max-w-[580px]">
                            Guiding B.Pharm graduates and students into pharma industry roles — QA, RA, Pharmacovigilance, and Clinical Research.
                        </p>

                        {/* Speech Bubble Pill */}
                        <div className="inline-flex items-center gap-2 rounded-xl bg-white/15 border border-white/20 px-3.5 py-2 text-[12px] sm:text-[13px] font-bold text-white backdrop-blur-sm max-w-full">
                            <span>💬 Let&apos;s build your future together!</span>
                        </div>

                        {/* CTA Row */}
                        <div className="pt-2 flex flex-col xs:flex-row flex-wrap gap-2.5 sm:gap-3">
                            <Link
                                href="/career/"
                                className="w-full xs:w-auto px-5 sm:px-6 py-3 rounded-[12px] bg-white text-[#0F1D5C] font-sans font-bold text-[13px] sm:text-[14px] hover:bg-[#EEF2FF] shadow-lg transition-all flex items-center justify-center gap-2"
                            >
                                Explore Career Guidance <ArrowRight size={16} />
                            </Link>
                            <Link
                                href="/notes/"
                                className="w-full xs:w-auto px-5 sm:px-6 py-3 rounded-[12px] bg-white/10 text-white border border-white/25 font-sans font-semibold text-[13px] sm:text-[14px] hover:bg-white/20 transition-all flex items-center justify-center"
                            >
                                Free Study Notes
                            </Link>
                        </div>
                    </div>

                    {/* Right side poster graphic (pic1.png) */}
                    <div className="lg:col-span-5 flex justify-center">
                        <div className="relative rounded-[16px] sm:rounded-[20px] overflow-hidden border-2 border-white/20 shadow-2xl bg-white/5 backdrop-blur-sm p-1.5 sm:p-2 hover:scale-[1.01] transition-transform duration-300 w-full max-w-[500px]">
                            <Image
                                src="/pic1.png"
                                alt="PharmaCode B.Pharm Career Guidance, Free NEP 2020 Notes and Study Platform"
                                width={600}
                                height={400}
                                sizes="(max-width: 1024px) 100vw, 500px"
                                className="rounded-[12px] sm:rounded-[16px] object-cover w-full h-auto"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── METRICS STATS BAR (FROM PIC3.JPG) ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
                {[
                    { label: "B.Pharm Students", sub: "Study support", icon: UserCheck, color: "#2563EB", bg: "#EFF6FF" },
                    { label: "Subject Guides", sub: "PCI Syllabus Aligned", icon: BookOpen, color: "#059669", bg: "#ECFDF5" },
                    { label: "Career Guides", sub: "QA, QC, PV & RA", icon: TrendingUp, color: "#D97706", bg: "#FFFBEB" },
                    { label: "Exam Practice", sub: "GPAT mock tests", icon: Sparkles, color: "#E11D48", bg: "#FFF1F2" },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-[16px] border border-[#E8EDFF] bg-white p-3.5 sm:p-4 text-center flex flex-col items-center justify-center shadow-2xs hover:shadow-md transition-shadow"
                    >
                        <div
                            className="w-10 h-10 rounded-[12px] flex items-center justify-center mb-2"
                            style={{ background: stat.bg, color: stat.color }}
                        >
                            <stat.icon size={20} />
                        </div>
                        <span className="font-display font-black text-[14px] sm:text-[16px] text-[#1A2B6B] leading-tight">
                            {stat.label}
                        </span>
                        <span className="font-sans text-[11px] sm:text-[12px] text-[#6B7FA3] mt-0.5">
                            {stat.sub}
                        </span>
                    </div>
                ))}
            </div>

            {/* ── TRUST BADGES ROW ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 mb-8 sm:mb-12">
                {[
                    { label: "Industry-Focused Guidance", icon: Target, bg: "#EEF2FF", color: "#3730A3" },
                    { label: "Student Support", icon: Users2, bg: "#ECFDF5", color: "#065F46" },
                    { label: "Real Growth Opportunities", icon: Award, bg: "#FFF7ED", color: "#92400E" },
                    { label: "Trusted by Pharma Students", icon: ShieldCheck, bg: "#FAF5FF", color: "#581C87" },
                ].map((item) => (
                    <div
                        key={item.label}
                        className="rounded-[14px] sm:rounded-[16px] border border-[#E8EDFF] bg-white p-3 sm:p-4 text-center flex flex-col items-center justify-center gap-1.5 sm:gap-2 shadow-2xs hover:shadow-md transition-shadow"
                    >
                        <div
                            className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] sm:rounded-[12px] flex items-center justify-center shrink-0"
                            style={{ background: item.bg, color: item.color }}
                        >
                            <item.icon size={18} />
                        </div>
                        <span className="font-sans font-bold text-[11px] sm:text-[13px] text-[#1A2B6B] leading-tight">
                            {item.label}
                        </span>
                    </div>
                ))}
            </div>

            {/* ── CORE MISSION & SLOGAN CARD ── */}
            <div className="rounded-[18px] sm:rounded-[20px] border-2 border-[#DDE8FF] bg-gradient-to-r from-[#F8FAFF] via-white to-[#EEF2FF] p-5 sm:p-8 mb-8 sm:mb-12 shadow-2xs">
                <div className="max-w-[800px] mx-auto text-center space-y-3 sm:space-y-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#1A2B6B] text-white font-sans text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider">
                        Our Core Philosophy
                    </span>
                    <h2 className="font-display text-[20px] xs:text-[22px] sm:text-[30px] font-black text-[#1A2B6B] leading-tight">
                        &ldquo;We Don&apos;t Just Coach, We Care.&rdquo;
                    </h2>
                    <p className="font-sans text-[13.5px] xs:text-[15px] sm:text-[17px] text-[#4B5563] font-medium leading-relaxed max-w-[720px] mx-auto">
                        &ldquo;Let&apos;s <span className="font-extrabold text-[#2563EB]">Code</span> a Better Career. Let&apos;s <span className="font-extrabold text-[#059669]">Cure</span> with Knowledge. Let&apos;s <span className="font-extrabold text-[#E11D48]">Care</span> for Better Tomorrow.&rdquo;
                    </p>
                    <div className="pt-1">
                        <div className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-[#EEF2FF] text-[#3730A3] font-sans font-bold text-[12px] sm:text-[14px] border border-[#C7D2FE] max-w-full text-center">
                            <span>🎯 Our Mission: Empower Every Pharma Student To Build A Meaningful &amp; Successful Career.</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── SERVICES WE PROVIDE (COMPACT MOBILE FRIENDLY LAYOUT) ── */}
            <div className="mb-10 sm:mb-14">
                <div className="text-center mb-6 sm:mb-8">
                    <h2 className="font-display text-[22px] sm:text-[32px] font-black text-[#1A2B6B]">
                        Services &amp; Career Guidance We Offer
                    </h2>
                    <p className="font-sans text-[13px] sm:text-[14px] text-[#6B7FA3]">
                        Comprehensive support for B.Pharm students from Semester 1 through industry placement
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
                    {[
                        {
                            icon: Compass,
                            title: "Career Guidance",
                            desc: "Choose the right path in QA, QC, Production, Pharmacovigilance (PV), Regulatory Affairs (RA), CRO & clinical research.",
                            bg: "#EEF2FF",
                            color: "#4C6EF5",
                        },
                        {
                            icon: FileCheck2,
                            title: "Resume Building",
                            desc: "ATS-friendly, role-specific resumes crafted to highlight pharmaceutical competencies and get noticed by recruiters.",
                            bg: "#ECFDF5",
                            color: "#10B981",
                        },
                        {
                            icon: Briefcase,
                            title: "Interview Preparation",
                            desc: "HR & Technical rounds with real interview questions, case processing logic, MedDRA coding & mock practice.",
                            bg: "#FFF1F2",
                            color: "#F43F5E",
                        },
                        {
                            icon: Target,
                            title: "Career Path Clarity",
                            desc: "In-depth insights based on real pharma industry trends, salary structures, and growth trajectories.",
                            bg: "#FFF7ED",
                            color: "#F97316",
                        },
                        {
                            icon: GraduationCap,
                            title: "Industry Hiring Insights",
                            desc: "NEP 2020 aligned opportunities, skill maps, and hiring updates from top Indian & multinational pharma companies.",
                            bg: "#F5F3FF",
                            color: "#8B5CF6",
                        },
                        {
                            icon: BookOpen,
                            title: "Preparation Guides",
                            desc: "Unit-wise notes, practical manuals, formula cheat-sheets, SOP summaries & comprehensive study resources.",
                            bg: "#ECFEFF",
                            color: "#06B6D4",
                        },
                    ].map((s) => (
                        <div
                            key={s.title}
                            className="rounded-[14px] sm:rounded-[18px] border border-[#E8EDFF] bg-white p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-start"
                        >
                            <div className="flex items-center gap-3 mb-2.5">
                                <div
                                    className="w-9 h-9 sm:w-11 sm:h-11 rounded-[10px] sm:rounded-[12px] flex items-center justify-center shrink-0"
                                    style={{ background: s.bg, color: s.color }}
                                >
                                    <s.icon size={20} />
                                </div>
                                <h3 className="font-display text-[15px] sm:text-[17px] font-bold text-[#1A2B6B] leading-tight">
                                    {s.title}
                                </h3>
                            </div>
                            <p className="font-sans text-[12.5px] sm:text-[13px] text-[#4B5563] leading-relaxed">
                                {s.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── SMART PREPARATION KNOWLEDGE HUB ── */}
            <div className="rounded-[20px] sm:rounded-[24px] bg-[#F8FAFF] border border-[#E0E8FF] p-5 sm:p-10 mb-10 sm:mb-14">
                <div className="max-w-[700px] mx-auto text-center mb-6 sm:mb-8">
                    <span className="text-[11px] sm:text-[12px] font-bold text-[#4C6EF5] uppercase tracking-wider font-sans block mb-1">
                        Smart Preparation. Strong Knowledge. Successful Interview.
                    </span>
                    <h2 className="font-display text-[22px] sm:text-[30px] font-black text-[#1A2B6B]">
                        PharmaCode Knowledge &amp; Resource Hub
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                    {[
                        {
                            title: "Daily Pharma News Digest",
                            desc: "Stay informed with daily global pharma updates, regulatory warnings, and industry developments.",
                            icon: Newspaper,
                        },
                        {
                            title: "Preparation Guides",
                            desc: "Detailed guides on QA, QC, PV, RA, Production, and clinical research methodologies.",
                            icon: FileText,
                        },
                        {
                            title: "Knowledge Bank",
                            desc: "Essential concepts, SOPs, Abbreviations, Flowcharts, Shortcuts & revision tricks.",
                            icon: Library,
                        },
                        {
                            title: "Job & Internship Updates",
                            desc: "Verified pharma jobs & internship slot guidance from top pharmaceutical companies.",
                            icon: Briefcase,
                        },
                        {
                            title: "Interview Resources",
                            desc: "Common questions, sample answers, scenario-based questions & interview tips.",
                            icon: HelpCircle,
                        },
                        {
                            title: "Study Resources",
                            desc: "PCI NEP 2020 unit-wise PDF notes, ebooks, cheat sheets & exam practice material.",
                            icon: BookOpen,
                        },
                    ].map((item) => (
                        <div key={item.title} className="rounded-[14px] sm:rounded-[16px] bg-white border border-[#E8EDFF] p-4 sm:p-5 shadow-2xs">
                            <div className="flex items-center gap-2.5 mb-2">
                                <div className="p-1.5 rounded-[8px] bg-[#EEF2FF] text-[#4C6EF5] shrink-0">
                                    <item.icon size={16} />
                                </div>
                                <h3 className="font-display text-[14px] sm:text-[15px] font-bold text-[#1A2B6B] leading-tight">
                                    {item.title}
                                </h3>
                            </div>
                            <p className="font-sans text-[12px] sm:text-[12.5px] text-[#4B5563] leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── STUDENT REVIEWS MARQUEE (PharmaLens-style) ── */}
            <div className="-mx-3.5 xs:-mx-5 sm:-mx-8 mb-10 sm:mb-14">
                <StudentReviewsMarquee />
            </div>

            {/* ── FOUNDER PROFILE (E-E-A-T) ── */}
            <section
                id="founder"
                aria-labelledby="founder-heading"
                className="my-10 sm:my-14 border-t border-[#DCE4F5] pt-8 sm:pt-0 sm:border-t-0 sm:rounded-[24px] sm:border sm:border-[#DDE8FF] sm:bg-white sm:p-8 sm:shadow-2xs text-left hyphens-none"
            >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
                    <div className="md:col-span-4 flex flex-col items-center text-center">
                        <div className="relative w-36 h-36 sm:w-48 sm:h-48 rounded-[20px] overflow-hidden shadow-md bg-[#F0F4FF]">
                            <Image
                                src="/images/himanshu-sharma-founder.jpg"
                                alt="Himanshu Sharma — Founder of PharmaCode and Registered Pharmacist"
                                width={400}
                                height={400}
                                sizes="(max-width: 640px) 144px, 192px"
                                className="w-full h-full object-cover object-top"
                            />
                        </div>
                        <h3 className="mt-4 font-display text-[19px] sm:text-[21px] font-black text-[#1A2B6B]">
                            Himanshu Sharma
                        </h3>
                        <p className="font-sans text-[12.5px] font-semibold text-[#4C6EF5] mt-0.5">
                            Founder · Registered Pharmacist (MP)
                        </p>
                        <p className="font-sans text-[12px] text-[#64748B] mt-1">
                            B.Pharm (CGPA 8.09, RGPV University) · Greater Gwalior, India
                        </p>
                        <div className="mt-4 flex flex-col w-full max-w-[260px] gap-2">
                            <a
                                href="https://www.linkedin.com/in/himanshu-sharma-374421326/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#0A66C2] px-4 py-2 font-sans text-[12.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#084d94]"
                            >
                                <Linkedin size={15} aria-hidden="true" />
                                Connect on LinkedIn
                                <ExternalLink size={12} aria-hidden="true" className="opacity-80" />
                            </a>
                            <a
                                href="mailto:himanshusharma.shriram@gmail.com"
                                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-[12px] border border-[#CBD5E1] bg-white px-3 py-2 font-sans text-[11.5px] sm:text-[12px] font-semibold text-[#1A2B6B] transition-colors hover:bg-[#EEF2FF] break-all text-center"
                                aria-label="Email founder Himanshu Sharma"
                            >
                                <Mail size={14} aria-hidden="true" className="text-[#4C6EF5] shrink-0" />
                                <span>himanshusharma.shriram@gmail.com</span>
                            </a>
                            <a
                                href={SITE.linkedInUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[12px] border border-[#CBD5E1] bg-[#F8FAFF] px-4 py-2 font-sans text-[12.5px] font-semibold text-[#1A2B6B] transition-colors hover:bg-[#EEF2FF]"
                            >
                                <Linkedin size={14} aria-hidden="true" className="text-[#0A66C2]" />
                                PharmaCode Page
                            </a>
                        </div>
                    </div>

                    <div className="md:col-span-8 space-y-4 text-left hyphens-none">
                        <div className="space-y-1.5">
                            <span className="inline-block px-3 py-1 rounded-full bg-[#EEF2FF] text-[#3730A3] font-sans text-[11px] font-extrabold uppercase tracking-wider">
                                Meet the Founder
                            </span>
                            <h2
                                id="founder-heading"
                                className="font-display text-[21px] sm:text-[28px] font-black text-[#1A2B6B] leading-snug text-left break-words"
                            >
                                Built by a Pharmacist &amp; Developer for B.Pharm Students
                            </h2>
                        </div>

                        <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#475569] leading-[1.7] text-left break-words">
                            PharmaCode was founded by <strong>Himanshu Sharma</strong>, a B.Pharm graduate (2022–2026, ShriRam Group of Colleges, RGPV University; CGPA 8.09) and <strong>Registered Pharmacist</strong> with the Madhya Pradesh State Pharmacy Council. After seeing pharmacy students struggle to find clear, structured resources for the updated PCI NEP 2020 syllabus — especially new subjects like Python, Biostatistics, and AI in Pharmacy — he built PharmaCode to bring syllabus breakdowns, study guides, practical manuals, and career preparation into one student-first platform.
                        </p>

                        <div className="divide-y divide-[#E2E8F0] sm:divide-y-0 sm:grid sm:grid-cols-2 sm:gap-3 pt-1">
                            <div className="py-3 sm:rounded-[12px] sm:border sm:border-[#E2E8F0] sm:bg-[#F8FAFF] sm:p-3.5 text-left">
                                <div className="flex items-center gap-2 text-[#1A2B6B] font-display text-[13.5px] font-bold mb-1">
                                    <GraduationCap size={16} className="text-[#4C6EF5] shrink-0" aria-hidden="true" />
                                    Education &amp; Registration
                                </div>
                                <p className="font-sans text-[12.5px] text-[#475569] leading-relaxed text-left break-words">
                                    B.Pharm (ShriRam Group of Colleges, RGPV University, 2022–2026) · Registered Pharmacist, MP State Pharmacy Council · D.C.A. (Makhanlal Chaturvedi University).
                                </p>
                            </div>
                            <div className="py-3 sm:rounded-[12px] sm:border sm:border-[#E2E8F0] sm:bg-[#F8FAFF] sm:p-3.5 text-left">
                                <div className="flex items-center gap-2 text-[#1A2B6B] font-display text-[13.5px] font-bold mb-1">
                                    <Briefcase size={16} className="text-[#10B981] shrink-0" aria-hidden="true" />
                                    Pharma &amp; Safety Experience
                                </div>
                                <p className="font-sans text-[12.5px] text-[#475569] leading-relaxed text-left break-words">
                                    Industrial training at Plica Vaccines Pvt. Ltd. (WHO-GMP &amp; GLP certified facility — QA, QC, Microbiology &amp; Production) and Head Student Representative, Pharmacovigilance Center (SRCP).
                                </p>
                            </div>
                            <div className="py-3 sm:rounded-[12px] sm:border sm:border-[#E2E8F0] sm:bg-[#F8FAFF] sm:p-3.5 text-left">
                                <div className="flex items-center gap-2 text-[#1A2B6B] font-display text-[13.5px] font-bold mb-1">
                                    <Award size={16} className="text-[#F59E0B] shrink-0" aria-hidden="true" />
                                    Recognition &amp; Research
                                </div>
                                <p className="font-sans text-[12.5px] text-[#475569] leading-relaxed text-left break-words">
                                    1st Position — Pharma Anveshan 2025 (PCI National Event) · Top 2% National Finalist — India AI Impact Buildathon (GUVI × HCL) 2026 · 3× National Pharmacy Week Winner.
                                </p>
                            </div>
                            <div className="py-3 sm:rounded-[12px] sm:border sm:border-[#E2E8F0] sm:bg-[#F8FAFF] sm:p-3.5 text-left">
                                <div className="flex items-center gap-2 text-[#1A2B6B] font-display text-[13.5px] font-bold mb-1">
                                    <BookOpen size={16} className="text-[#8B5CF6] shrink-0" aria-hidden="true" />
                                    Published Work
                                </div>
                                <p className="font-sans text-[12.5px] text-[#475569] leading-relaxed text-left break-words">
                                    Contributed book chapters including <em>Exploring 3D Printed Dosage Forms</em>, <em>Pathophysiological Roles of Angiotensin-II</em>, <em>A Brief Overview on Drug Interactions</em>, and <em>AI in Treatment of Cancer</em>.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── EDITORIAL PROCESS & REVIEW STANDARDS (BRAND E-E-A-T) ── */}
            <section id="editorial-process" className="rounded-[20px] border border-[#DDE8FF] bg-white p-6 sm:p-8 mb-10 sm:mb-14 shadow-2xs">
                <div className="max-w-[780px] mx-auto space-y-4">
                    <div className="text-center space-y-2">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#EEF2FF] text-[#3730A3] font-sans text-[11px] font-extrabold uppercase tracking-wider">
                            Editorial Process &amp; Correction Policy
                        </span>
                        <h2 className="font-display text-[20px] sm:text-[26px] font-black text-[#1A2B6B]">
                            Prepared &amp; Reviewed by Himanshu Sharma &amp; PharmaCode Academic Desk
                        </h2>
                        <p className="font-sans text-[12px] text-[#64748B]">
                            Last Updated: December 30, 2026 · Independent Pharmacy Education Platform (Not affiliated with PCI)
                        </p>
                    </div>
                    <p className="font-sans text-[13.5px] sm:text-[14.5px] text-[#475569] leading-[1.75]">
                        Every syllabus entry, unit-wise study summary, practical manual, and career article published on PharmaCode is cross-checked by founder <strong>Himanshu Sharma</strong> (Registered Pharmacist, MP) and the <strong>PharmaCode Academic Desk</strong> against the official Pharmacy Council of India (<a href="https://pci.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2563EB] hover:underline"><cite className="not-italic">pci.gov.in</cite></a>) NEP 2020 curriculum and standard pharmacy reference textbooks, including <strong>K.D. Tripathi</strong> (Pharmacology), <strong>Lachman &amp; Lieberman</strong> (Theory and Practice of Industrial Pharmacy), and <strong>Remington</strong> (The Science and Practice of Pharmacy).
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                        <li className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFF] p-3.5 text-[12.5px] text-[#334155] leading-relaxed">
                            <strong className="block text-[#1A2B6B] mb-1">1. Syllabus Verification</strong>
                            Course codes, credit hours, and unit/elective structures are checked against the published PCI NEP 2020 syllabus.
                        </li>
                        <li className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFF] p-3.5 text-[12.5px] text-[#334155] leading-relaxed">
                            <strong className="block text-[#1A2B6B] mb-1">2. Textbook Cross-Check</strong>
                            Definitions, classifications, formulas, and practical procedures are reviewed against standard textbooks and regulatory references.
                        </li>
                        <li className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFF] p-3.5 text-[12.5px] text-[#334155] leading-relaxed">
                            <strong className="block text-[#1A2B6B] mb-1">3. Corrections &amp; Updates</strong>
                            Reported errors are verified against primary sources, updated promptly, and reflected with a visible modification date.
                        </li>
                    </ul>
                    <p className="font-sans text-[12.5px] text-[#64748B] leading-[1.65] text-center bg-[#F8FAFF] border border-[#E2E8F0] rounded-[12px] p-3">
                        <strong>Academic Disclaimer:</strong> PharmaCode content is created strictly for B.Pharm/D.Pharm education and exam preparation. It is not medical advice, a diagnosis tool, or a clinical dosing reference.
                    </p>
                    <p className="font-sans text-[13.5px] text-[#475569] leading-[1.7] text-center pt-1">
                        Spotted a typo, outdated rule, or broken link? Report it directly via our{" "}
                        <Link href="/contact/" className="font-semibold text-[#2563EB] hover:underline">
                            Error Reporting &amp; Contact page
                        </Link>{" "}
                        or email{" "}
                        <a
                            href="mailto:pharmacode.connect@gmail.com"
                            className="font-semibold text-[#2563EB] hover:underline"
                        >
                            pharmacode.connect@gmail.com
                        </a>
                        .
                    </p>
                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/contact/"
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#1A2B6B] px-5 py-2.5 font-sans text-[13px] font-bold text-white hover:bg-[#0F1D5C] transition-colors"
                        >
                            Report an Error / Contact <ArrowRight size={15} />
                        </Link>
                        <Link
                            href="/privacy-policy/"
                            className="inline-flex min-h-[44px] items-center justify-center rounded-[12px] border border-[#CBD5E1] bg-white px-5 py-2.5 font-sans text-[13px] font-semibold text-[#1A2B6B] hover:bg-[#F8FAFF] transition-colors"
                        >
                            Privacy Policy
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── PLAY STORE & RESOURCE HUB CTA ── */}
            <div className="mb-10 sm:mb-14">
                <PlayStoreBanner variant="sem1" showPoster={false} />
            </div>
        </div>
    );
}
