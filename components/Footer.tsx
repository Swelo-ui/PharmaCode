import Link from "next/link";
import Image from "next/image";
import { Smartphone, Send } from "lucide-react";
import { SEMESTERS } from "@/lib/syllabus";
import { SITE } from "@/lib/site";
import { entries as TOOL_ENTRIES } from "@/lib/tools/catalog";

const RESOURCES = [
    { href: "/notes/", label: "Free Notes" },
    { href: "/tools/", label: "Pharmacy Tools" },
    { href: "/blog/", label: "Blog" },
    { href: "/about/", label: "About Us" },
    { href: "/contact/", label: "Contact Us" },
    { href: "/career/", label: "Career Guidance" },
    { href: "/contribute/", label: "Contribute" },
    { href: "/privacy-policy/", label: "Privacy" },
    { href: "/terms/", label: "Terms & Disclaimer" },
];

const KEY_SUBJECTS = [
    { href: "/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences/", label: "BP101T · Python Programming" },
    { href: "/syllabus/semester-1/bp102t-general-pharmacy/", label: "BP102T · General Pharmacy" },
    { href: "/syllabus/semester-2/bp201t-applied-biostatistics-and-data-analytics-for-pharmaceutical-sciences/", label: "BP201T · Biostatistics" },
    { href: "/syllabus/semester-6/bp604t-ai-applications-in-pharmaceutical-sciences/", label: "BP604T · AI in Pharma" },
    { href: "/syllabus/semester-7/bp705t-pharmacovigilance/", label: "BP705T · Pharmacovigilance" },
    { href: "/syllabus/semester-8/bp805t-sterile-dosage-forms-and-novel-drug-delivery-system/", label: "BP805T · Sterile Dosage Forms" },
];

const CAREER_GUIDES = [
    { href: "/blog/regulatory-affairs-complete-guide/", label: "RA Complete Guide" },
    { href: "/blog/qa-qms-mastery-kit/", label: "QA & QMS Mastery Kit" },
    { href: "/blog/pharmacovigilance-interview-preparation-kit/", label: "PV Interview Kit" },
    { href: "/blog/free-pharmacovigilance-courses-who-umc/", label: "Free WHO-UMC PV Courses" },
    { href: "/blog/free-pharmaceutical-quality-assurance-certification/", label: "Free QA Certification" },
];

export function Footer() {
    return (
        <footer className="bg-[#0F1D5C] text-white">

            {/* ── Main content ─────────────────────────────── */}
            <div className="mx-auto max-w-[960px] px-5 sm:px-6 pt-10 pb-8">

                {/* ── Brand block — full width on mobile ───────── */}
                <div className="flex items-center gap-3 mb-2">
                    <div className="shrink-0 w-[44px] h-[44px] rounded-[12px] overflow-hidden bg-white flex items-center justify-center shadow-md">
                        <Image
                            src="/logo.png"
                            alt="PharmaCode logo"
                            width={36}
                            height={36}
                            sizes="36px"
                            className="object-contain"
                        />
                    </div>
                    <div>
                        <span className="font-display text-[22px] font-black leading-none tracking-tight">
                            <span className="text-white">Pharma</span>
                            <span className="text-[#93C5FD]">Code</span>
                        </span>
                        <div className="flex items-center gap-2 mt-[4px]">
                            {(["Code", "Cure", "Care"] as const).map((w, i) => (
                                <span
                                    key={w}
                                    className="font-sans text-[12px] font-extrabold"
                                    style={{ color: ["#93C5FD", "#6EE7B7", "#FCA5A5"][i] }}
                                >
                                    • {w}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                    <p className="font-sans text-[13px] text-[#B4C4E8] leading-[1.6] max-w-[460px]">
                        India&apos;s first B.Pharm NEP 2020 syllabus platform — unit-wise notes,
                        AI subjects, and free Sem 1 PDF resources for pharmacy students.
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <a
                            href={SITE.telegramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#0369A1] px-4 py-2.5 font-sans text-[13px] font-bold text-white shadow-md transition-all hover:bg-[#075985] active:scale-95"
                        >
                            <Send size={15} strokeWidth={2.5} />
                            Join Telegram Channel
                        </a>
                        <a
                            href={SITE.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-white px-5 py-2.5 font-sans text-[13px] font-bold text-[#0F1D5C] shadow-md transition-all hover:bg-[#EEF2FF] active:scale-95"
                        >
                            <Smartphone size={15} strokeWidth={2.5} />
                            Download App on Google Play
                        </a>
                    </div>
                </div>

                {/* ── Links grid ───────────────────────────────── */}
                {/* Mobile: 2 cols | sm: 3 cols | md: 4 cols */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-4 gap-y-8 mb-10">

                    {/* Semesters */}
                    <div>
                        <p className="font-display text-[12px] font-extrabold text-[#E0E7FF] uppercase tracking-wider mb-3">
                            Semesters
                        </p>
                        <div className="flex flex-col gap-2">
                            {SEMESTERS.map((s) => (
                                <Link
                                    key={s.num}
                                    href={`/syllabus/semester-${s.num}/`}
                                    className="font-sans text-[13px] text-[#8B9CC8] hover:text-white transition-colors duration-150"
                                >
                                    Semester {s.num}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Resources */}
                    <div>
                        <p className="font-display text-[12px] font-extrabold text-[#E0E7FF] uppercase tracking-wider mb-3">
                            Resources
                        </p>
                        <div className="flex flex-col gap-2">
                            {RESOURCES.map((r) => (
                                <Link
                                    key={r.href}
                                    href={r.href}
                                    className="font-sans text-[13px] text-[#8B9CC8] hover:text-white transition-colors duration-150"
                                >
                                    {r.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Key Subjects & Guides — spans 2 cols on mobile so text doesn't crush */}
                    <div className="col-span-2 sm:col-span-1 md:col-span-2 space-y-6">
                        <div>
                            <p className="font-display text-[12px] font-extrabold text-[#E0E7FF] uppercase tracking-wider mb-3">
                                Key Subjects
                            </p>
                            <div className="flex flex-col gap-2">
                                {KEY_SUBJECTS.map((k) => (
                                    <Link
                                        key={k.label}
                                        href={k.href}
                                        className="font-sans text-[13px] text-[#8B9CC8] hover:text-white transition-colors duration-150"
                                    >
                                        {k.label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="font-display text-[12px] font-extrabold text-[#E0E7FF] uppercase tracking-wider mb-2.5">
                                Career Guides
                            </p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                                {CAREER_GUIDES.map((g) => (
                                    <Link
                                        key={g.href}
                                        href={g.href}
                                        className="font-sans text-[12.5px] text-[#8B9CC8] hover:text-white transition-colors duration-150"
                                    >
                                        {g.label}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="font-display text-[12px] font-extrabold text-[#E0E7FF] uppercase tracking-wider mb-2.5">
                                Free Pharmacy Tools
                            </p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                                {TOOL_ENTRIES.slice(1).map(([id, [name, href]]) => (
                                    <Link
                                        key={id}
                                        href={href}
                                        className="font-sans text-[12.5px] text-[#8B9CC8] hover:text-white transition-colors duration-150"
                                    >
                                        {name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>

                {/* ── Divider ──────────────────────────────────── */}
                <div className="h-px bg-[#1E3280] mb-5" />

                {/* ── Bottom bar ───────────────────────────────── */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                    <p className="font-sans text-[11px] text-[#A5B4DC]">
                        © 2026 PharmaCode · Curriculum reviewed against official PCI NEP 2020 syllabus
                    </p>
                    <p className="font-sans text-[11px] text-[#A5B4DC]">
                        Verified by PharmaCode Academic Team · For Pharmacy Students in India
                    </p>
                </div>

            </div>
        </footer>
    );
}
