import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { ProtectedDemoGrid } from "@/components/ProtectedDemoGrid";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import {
    BookOpen, CheckCircle2, FileText, GraduationCap, Shield,
    Star, Clock, Layers, Brain, ClipboardList, AlertTriangle,
    BarChart3, FileCheck, Stethoscope, Monitor, Users, MessageSquare,
    Target, Lightbulb, Smartphone, ArrowRight,
    Sparkles, Award, ExternalLink
} from "lucide-react";

export const metadata: Metadata = {
    title: "Pharmacovigilance Complete Guide & Interview Preparation Kit — 44 Pages PDF",
    description:
        "Get the complete Pharmacovigilance Interview Preparation Kit by PharmaCode — 44-page structured PDF covering PV fundamentals, ICSR, MedDRA, causality assessment, signal detection, PSUR, GVP, HR & technical interview Q&A, case studies and revision cheat sheet.",
    alternates: { canonical: absUrl("/blog/pharmacovigilance-interview-preparation-kit/") },
    keywords: [
        "pharmacovigilance interview preparation",
        "PV interview questions",
        "pharmacovigilance guide PDF",
        "ICSR case processing",
        "MedDRA coding",
        "causality assessment WHO-UMC Naranjo",
        "signal detection management",
        "PSUR PBRER DSUR",
        "pharmacovigilance for freshers",
        "B.Pharm PV preparation",
        "M.Pharm pharmacovigilance",
        "PharmaCode PV guide",
        "pharmacovigilance interview questions answers",
        "PV career preparation",
        "good pharmacovigilance practices",
    ],
    ...buildSocialMetadata({
        title: "Pharmacovigilance Complete Guide & Interview Preparation Kit — PharmaCode",
        description: "44-page structured PDF covering PV fundamentals to interview preparation. Built for B.Pharm/M.Pharm students & freshers.",
        path: "/blog/pharmacovigilance-interview-preparation-kit/",
        imagePath: "/blog/pv-kit/pharmacode-services.jpeg",
        imageAlt: "PharmaCode PV Guide",
        type: "article",
    }),
};

const LINKEDIN_POST_URL = "https://www.linkedin.com/posts/pharmacode-edu_pharmacovigilance-pharmajobs-pharmacareers-activity-7491846601469173760-IEc3?utm_source=share&utm_medium=member_android&rcm=ACoAAFJJusgB3neGi-tKhJzWlgrA6W4nkyJxXH4";

/* ── Chapter data ── */
const CHAPTERS = [
    { icon: BookOpen, title: "PV Fundamentals & Terminology", desc: "Core pharmacovigilance concepts, definitions and key terminology used across the industry.", color: "#4C6EF5" },
    { icon: Shield, title: "Global & Indian Regulatory Framework", desc: "WHO, FDA, EMA, CDSCO regulations and how they govern pharmacovigilance globally and in India.", color: "#10B981" },
    { icon: ClipboardList, title: "ICSR & Case Processing Workflow", desc: "Individual Case Safety Reports — from receipt to submission, the complete lifecycle.", color: "#F59E0B" },
    { icon: CheckCircle2, title: "Four Minimum Criteria for a Valid Case", desc: "What makes a case reportable? The four essential elements every PV professional must know.", color: "#EC4899" },
    { icon: Layers, title: "MedDRA & WHODrug Concepts", desc: "Medical terminology coding using MedDRA hierarchy and WHODrug dictionary for drug coding.", color: "#8B5CF6" },
    { icon: Brain, title: "Causality Assessment — WHO-UMC & Naranjo", desc: "How to assess whether a drug caused an adverse event using standardised algorithms.", color: "#06B6D4" },
    { icon: BarChart3, title: "Signal Detection & Management", desc: "Identifying, validating and managing safety signals from post-marketing data.", color: "#F97316" },
    { icon: FileCheck, title: "PSUR / PBRER / DSUR", desc: "Periodic aggregate safety reports — purpose, structure and regulatory requirements.", color: "#BE185D" },
    { icon: AlertTriangle, title: "RMP & REMS", desc: "Risk Management Plans and Risk Evaluation & Mitigation Strategies explained.", color: "#DC2626" },
    { icon: Stethoscope, title: "Good Pharmacovigilance Practices (GVP)", desc: "EU GVP modules and best practices that govern PV operations worldwide.", color: "#059669" },
    { icon: Monitor, title: "PV Databases & Software Concepts", desc: "Argus Safety, ArisGlobal, Oracle AERS and other tools used in PV operations.", color: "#7C3AED" },
    { icon: Users, title: "HR Interview Questions", desc: "Common behavioural and situational questions asked in PV job interviews.", color: "#0891B2" },
    { icon: MessageSquare, title: "Technical Interview Q&A", desc: "Detailed technical questions and model answers for pharmacovigilance roles.", color: "#D97706" },
    { icon: Target, title: "Scenario-Based & Case Studies", desc: "Real-world PV scenarios and case studies to test practical understanding.", color: "#9333EA" },
    { icon: Lightbulb, title: "Resume, Mock Interview & Revision", desc: "ATS-friendly resume tips, mock interview strategy and quick revision cheat sheet.", color: "#E11D48" },
];

/* ── Demo Preview Images Data ── */
const DEMO_PAGES = [
    {
        num: "01",
        title: "Cover & Positioning",
        url: "/blog/pv-kit/demo-01.png",
        subtitle: "Official Guide Cover & Positioning for Freshers",
    },
    {
        num: "02",
        title: "15-Chapter Table of Contents",
        url: "/blog/pv-kit/demo-02.png",
        subtitle: "Structured sequence from PV basics to advanced Q&A",
    },
    {
        num: "03",
        title: "How to Use the Kit",
        url: "/blog/pv-kit/demo-03.png",
        subtitle: "Maximizing your preparation for interviews",
    },
    {
        num: "04",
        title: "Chapter 01 — PV Foundations",
        url: "/blog/pv-kit/demo-04.png",
        subtitle: "Core concepts, terminology & definitions",
    },
    {
        num: "05",
        title: "MedDRA & Signal Detection",
        url: "/blog/pv-kit/demo-05.png",
        subtitle: "Hierarchy, coding conventions & signal management",
    },
    {
        num: "06",
        title: "ICSR & Case Processing",
        url: "/blog/pv-kit/demo-06.png",
        subtitle: "Individual Case Safety Report workflow",
    },
    {
        num: "07",
        title: "Signal Management Flowchart",
        url: "/blog/pv-kit/demo-07.png",
        subtitle: "Visual flow of signal detection & validation",
    },
    {
        num: "08",
        title: "PV Databases & Software Tools",
        url: "/blog/pv-kit/demo-08.png",
        subtitle: "Argus, ArisGlobal, Oracle AERS & database concepts",
    },
];

/* ── Feature pills ── */
const FEATURES = [
    { icon: FileText, label: "44 Pages", color: "#4C6EF5" },
    { icon: Layers, label: "15 Chapters", color: "#10B981" },
    { icon: GraduationCap, label: "Interview Focused", color: "#F59E0B" },
    { icon: Clock, label: "Simple English", color: "#EC4899" },
    { icon: Star, label: "Cheat Sheet Included", color: "#8B5CF6" },
    { icon: Award, label: "Structured Format", color: "#06B6D4" },
];

/* ── How to buy steps ── */
const STEPS = [
    { num: "1", title: "Scan the QR Code", desc: "Use any UPI app — GPay, PhonePe, Paytm, BHIM or any other." },
    { num: "2", title: "Pay ₹99", desc: "Standard price (₹79 launch price for LinkedIn Followers)." },
    { num: "3", title: "Send Screenshot", desc: "Email the payment screenshot to the address shown below." },
    { num: "4", title: "Receive Your PDF", desc: "You'll receive the complete 44-page guide on your email within hours." },
];

export default function PVKitBlogPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "PV Interview Kit", href: "/blog/pharmacovigilance-interview-preparation-kit/" },
    ];

    return (
        <div className="w-full overflow-x-hidden">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Pharmacovigilance Complete Guide & Interview Preparation Kit — 44 Pages PDF",
                    description: "Complete Pharmacovigilance Interview Preparation Kit by PharmaCode covering PV fundamentals, ICSR, MedDRA, causality assessment, signal detection, PSUR, GVP, HR & technical interview Q&A.",
                    url: "/blog/pharmacovigilance-interview-preparation-kit/",
                    imageUrl: "/blog/pv-kit/pharmacode-services.jpeg",
                    datePublished: "2026-08-10",
                    dateModified: "2026-08-10",
                })}
            />

            {/* ══════════════ HERO SECTION ══════════════ */}
            <section
                className="relative overflow-hidden"
                style={{
                    background: "linear-gradient(135deg, #0F1D5C 0%, #1A2B6B 30%, #243A8E 60%, #4C6EF5 100%)",
                }}
            >
                {/* Decorative orbs */}
                <div className="absolute top-[-80px] right-[-60px] w-[280px] h-[280px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, #7B9BF7, transparent)" }} />
                <div className="absolute bottom-[-100px] left-[-80px] w-[320px] h-[320px] rounded-full opacity-8" style={{ background: "radial-gradient(circle, #FF8FAB, transparent)" }} />

                <div className="mx-auto max-w-[960px] px-5 sm:px-8 pt-6 pb-10 sm:pt-10 sm:pb-14 relative z-10">
                    <div className="mb-4">
                        <Breadcrumb items={breadcrumbs} variant="light" />
                    </div>

                    {/* App Badge */}
                    <div className="fade-up mb-4 inline-flex items-center gap-2 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 px-3.5 py-1 text-[11px] font-extrabold text-[#6EE7B7] uppercase tracking-wider">
                        <Smartphone size={12} />
                        Available on Official PharmaCode App · Google Play
                    </div>

                    <h1 className="fade-up fade-up-1 font-display text-[24px] sm:text-[32px] md:text-[38px] font-black text-white leading-[1.2] mb-4">
                        Pharmacovigilance
                        <br />
                        <span className="text-[#93C5FD]">Complete Guide & Interview</span>
                        <br />
                        <span className="text-[#6EE7B7]">Preparation Kit</span>
                    </h1>

                    <p className="article-summary fade-up fade-up-2 text-[14px] sm:text-[16px] text-white/80 max-w-[600px] leading-[1.7] mb-3 font-sans">
                        44-page structured PDF covering ICSR, MedDRA, WHO-UMC causality, and signal detection aligned with{" "}
                        <a href="https://who-umc.org/" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#93C5FD]">
                            <cite className="not-italic">WHO-UMC</cite>
                        </a>{" "}
                        and{" "}
                        <a href="https://www.ich.org/" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#93C5FD]">
                            <cite className="not-italic">ICH E2B/E2C</cite>
                        </a>{" "}
                        standards — built for <strong className="text-white">B.Pharm/M.Pharm students</strong> and freshers.
                    </p>
                    <p className="fade-up fade-up-2 text-[12px] text-white/75 mb-6 font-sans">
                        Reviewed by PharmaCode Editorial Board · Updated <time dateTime="2026-08-10">Aug 10, 2026</time>
                    </p>

                    {/* Feature pills */}
                    <div className="fade-up fade-up-3 flex flex-wrap gap-2.5 mb-8">
                        {FEATURES.map((f) => (
                            <div
                                key={f.label}
                                className="flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3 py-1.5"
                            >
                                <f.icon size={14} strokeWidth={2} style={{ color: f.color }} />
                                <span className="text-[11px] sm:text-[12px] font-bold text-white/90">{f.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA buttons */}
                    <div className="fade-up fade-up-4 flex flex-wrap gap-3 items-center">
                        <a
                            href={SITE.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[12px] bg-white px-6 py-3 text-[14px] font-bold text-[#0F1D5C] shadow-xl hover:bg-[#EEF2FF] transition-all duration-200"
                        >
                            <Smartphone size={16} strokeWidth={2.4} />
                            Download PharmaCode on Play Store
                            <ArrowRight size={15} strokeWidth={2.5} />
                        </a>
                        <a
                            href={LINKEDIN_POST_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-press inline-flex min-h-[48px] items-center gap-2 rounded-[12px] bg-white/10 backdrop-blur-sm border border-white/25 px-5 py-3 text-[13px] sm:text-[14px] font-bold text-white hover:bg-white/20 transition-all duration-200"
                        >
                            <ExternalLink size={15} strokeWidth={2} />
                            View Demo PDF on LinkedIn
                        </a>
                    </div>
                </div>
            </section>

            {/* ══════════════ ABOUT PHARMACODE ══════════════ */}
            <section className="mx-auto max-w-[960px] px-5 sm:px-8 py-10 sm:py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="fade-up order-2 md:order-1">
                        <span className="inline-block rounded-md bg-[#EEF2FF] px-3 py-1 text-[11px] font-bold text-secondary mb-3 uppercase tracking-wider">
                            About PharmaCode
                        </span>
                        <h2 className="font-display text-[22px] sm:text-[26px] font-black text-primary leading-tight mb-3">
                            Your Career. Our Guidance.
                            <br />
                            <span className="text-secondary">Real Opportunities.</span>
                        </h2>
                        <p className="font-sans text-[13px] sm:text-[14px] text-[#6B7FA3] leading-[1.7] mb-4">
                            PharmaCode is India&apos;s trusted platform for B.Pharm students and graduates —
                            guiding you with preparation, knowledge &amp; real industry opportunities in Pharmacovigilance,
                            QA, Regulatory Affairs and Clinical Research.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            {[
                                { label: "Industry-Focused", color: "#4C6EF5" },
                                { label: "100% Personalised", color: "#10B981" },
                                { label: "Real Opportunities", color: "#F97316" },
                                { label: "Trusted by Students", color: "#8B5CF6" },
                            ].map((t) => (
                                <span
                                    key={t.label}
                                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] sm:text-[12px] font-bold"
                                    style={{ borderColor: `${t.color}40`, color: t.color, background: `${t.color}08` }}
                                >
                                    <CheckCircle2 size={12} strokeWidth={2.5} />
                                    {t.label}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="fade-up fade-up-1 order-1 md:order-2">
                        <div className="rounded-[16px] overflow-hidden border border-[#E8EDFF] shadow-card">
                            <Image
                                src="/blog/pv-kit/pharmacode-services.jpeg"
                                alt="PharmaCode — Career guidance, resume building, interview preparation services for B.Pharm students"
                                width={600}
                                height={400}
                                className="w-full h-auto object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════ WHAT'S INSIDE ══════════════ */}
            <section className="bg-[#F4F6FF]">
                <div className="mx-auto max-w-[960px] px-5 sm:px-8 py-10 sm:py-14">
                    <div className="text-center mb-8">
                        <span className="inline-block rounded-md bg-white px-3 py-1 text-[11px] font-bold text-secondary mb-3 uppercase tracking-wider border border-[#E8EDFF]">
                            📚 What&apos;s Inside
                        </span>
                        <h2 className="font-display text-[22px] sm:text-[28px] font-black text-primary leading-tight mb-2">
                            15 Chapters — Structured for <span className="text-secondary">Interview Success</span>
                        </h2>
                        <p className="font-sans text-[13px] sm:text-[14px] text-[#6B7FA3] max-w-[560px] mx-auto leading-[1.6]">
                            Every chapter is written in simple, direct English — so you can understand concepts
                            and actually explain them in an interview.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CHAPTERS.map((ch, i) => (
                            <div
                                key={i}
                                className={`fade-up fade-up-${Math.min(i + 1, 8)} lift rounded-[14px] bg-white border border-[#E8EDFF] p-5 flex gap-3.5`}
                            >
                                <div
                                    className="shrink-0 w-10 h-10 rounded-[10px] flex items-center justify-center"
                                    style={{ background: `${ch.color}12` }}
                                >
                                    <ch.icon size={18} strokeWidth={2} style={{ color: ch.color }} />
                                </div>
                                <div>
                                    <h3 className="font-display text-[13px] sm:text-[14px] font-extrabold text-primary leading-tight mb-1">
                                        {ch.title}
                                    </h3>
                                    <p className="font-sans text-[11px] sm:text-[12px] text-[#6B7FA3] leading-[1.5]">
                                        {ch.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* LinkedIn Demo Preview Box */}
                    <div className="mt-8 rounded-[16px] bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] border border-[#C7D2FE] p-5 sm:p-6 text-center max-w-[680px] mx-auto shadow-sm">
                        <h3 className="font-display text-[15px] sm:text-[17px] font-black text-primary mb-1 flex items-center justify-center gap-2">
                            <Sparkles size={18} className="text-secondary" />
                            Want to see how the guide looks inside?
                        </h3>
                        <p className="font-sans text-[12px] sm:text-[13px] text-[#4C6EF5] mb-4">
                            Check out sample pages &amp; demo PDF preview on our official LinkedIn post!
                        </p>
                        <a
                            href={LINKEDIN_POST_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-press inline-flex items-center gap-2 rounded-[10px] bg-secondary px-5 py-2.5 text-[12px] sm:text-[13px] font-bold text-white shadow-sm hover:bg-[#3B5BDB] transition-all duration-200"
                        >
                            <ExternalLink size={14} strokeWidth={2.5} />
                            View Demo PDF on LinkedIn ↗
                        </a>
                    </div>
                </div>
            </section>

            {/* ══════════════ DEMO PDF PREVIEW SHOWCASE ══════════════ */}
            <section id="demo-preview" className="bg-[#F8FAFC] py-10 sm:py-14 border-y border-[#E2E8F0] scroll-mt-[65px]">
                <div className="mx-auto max-w-[960px] px-4 sm:px-6 md:px-8">
                    <div className="text-center mb-8 sm:mb-10">
                        <span className="inline-block rounded-md bg-[#EEF2FF] px-3 py-1 text-[11px] font-bold text-secondary mb-2.5 uppercase tracking-wider border border-[#C7D2FE]">
                            👀 Inside Demo Preview
                        </span>
                        <h2 className="font-display text-[22px] sm:text-[30px] font-black text-primary leading-tight mb-2">
                            Review Demo Pages Before Getting the Kit
                        </h2>
                        <p className="font-sans text-[13px] sm:text-[14px] text-[#64748B] max-w-[580px] mx-auto leading-[1.6]">
                            Below are selected page previews from the actual 44-page Pharmacovigilance Kit. Tap any preview to jump to the download section.
                        </p>
                    </div>

                    <ProtectedDemoGrid pages={DEMO_PAGES} targetHref="#get-guide" />
                </div>
            </section>

            {/* ══════════════ ABOUT PHARMACODE (full image) ══════════════ */}
            <section className="bg-[#F4F6FF]">
                <div className="mx-auto max-w-[960px] px-5 sm:px-8 py-10 sm:py-14">
                    <div className="text-center mb-6">
                        <span className="inline-block rounded-md bg-white px-3 py-1 text-[11px] font-bold text-[#8B5CF6] mb-3 uppercase tracking-wider border border-[#E8EDFF]">
                            🏆 Who We Are
                        </span>
                        <h2 className="font-display text-[20px] sm:text-[26px] font-black text-primary leading-tight mb-2">
                            PharmaCode — <span className="text-secondary">Right Guidance. Real Opportunities.</span>
                        </h2>
                    </div>
                    <div className="rounded-[16px] overflow-hidden border border-[#E8EDFF] shadow-card mx-auto max-w-[720px]">
                        <Image
                            src="/blog/pv-kit/pharmacode-services.jpeg"
                            alt="PharmaCode — Career guidance, preparation guides, knowledge bank, job updates, interview resources and study materials for pharmacy students"
                            width={720}
                            height={900}
                            sizes="(max-width: 768px) 100vw, 720px"
                            loading="lazy"
                            className="w-full h-auto object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* ══════════════ GET THE GUIDE — PLAY STORE APP ══════════════ */}
            <section id="get-guide" className="scroll-mt-[62px] mx-auto max-w-[1040px] px-4 sm:px-8 pt-10">
                <PlayStoreBanner variant="pv" />
            </section>

            {/* ══════════════ FAQ ══════════════ */}
            <section className="mx-auto max-w-[960px] px-5 sm:px-8 py-10 sm:py-14">
                <div className="text-center mb-8">
                    <h2 className="font-display text-[20px] sm:text-[26px] font-black text-primary">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-3 max-w-[680px] mx-auto">
                    {[
                        {
                            q: "Who is this guide for?",
                            a: "B.Pharm & M.Pharm students, freshers and early-career professionals who are preparing for Pharmacovigilance roles in pharma companies, CROs or regulatory bodies.",
                        },
                        {
                            q: "Can I see a sample preview or demo before buying?",
                            a: "Yes! You can view sample pages and demo PDF previews directly on our official LinkedIn post. Click 'View Demo PDF on LinkedIn' above or visit our LinkedIn page.",
                        },
                        {
                            q: "What format is the guide in?",
                            a: "It is a PDF document — 44 pages, formatted for easy reading on both mobile phones and laptops/desktops.",
                        },
                        {
                            q: "How can I access the complete 44-page PV Interview Kit?",
                            a: "Download the official PharmaCode Android App from Google Play Store to unlock all Pharmacovigilance interview guides, free Semester 1 notes, and PharmaHelper AI study assistance directly on your phone.",
                        },
                        {
                            q: "Does PharmaCode also include free B.Pharm notes?",
                            a: "Yes! All 30 Semester 1 unit PDFs (BP101T–BP106T) and the complete 8-semester PCI NEP 2020 syllabus are available completely free inside the PharmaCode app.",
                        },
                        {
                            q: "Need help or have questions about PharmaCode resources?",
                            a: "Reach out to our team at pharmacode.connect@gmail.com or connect with us via the official PharmaCode LinkedIn page.",
                        },
                    ].map((faq, i) => (
                        <div
                            key={i}
                            className="rounded-[14px] border border-[#E8EDFF] bg-white p-5 hover:border-[#C7D2FE] transition-colors duration-200"
                        >
                            <h3 className="font-display text-[13px] sm:text-[14px] font-extrabold text-primary mb-2 flex items-start gap-2">
                                <span className="shrink-0 w-5 h-5 rounded-full bg-[#EEF2FF] text-secondary text-[11px] font-black flex items-center justify-center mt-0.5">
                                    Q
                                </span>
                                {faq.q}
                            </h3>
                            <p className="font-sans text-[12px] sm:text-[13px] text-[#6B7FA3] leading-[1.7] pl-7">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

