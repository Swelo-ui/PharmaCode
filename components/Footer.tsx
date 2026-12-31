import Link from "next/link";
import Image from "next/image";
import { Smartphone, Send, Linkedin } from "lucide-react";
import { SEMESTERS } from "@/lib/syllabus";
import { SITE } from "@/lib/site";
import { entries as TOOL_ENTRIES } from "@/lib/tools/catalog";

const RESOURCES = [
    { href: "/notes/", label: "Free Notes" },
    { href: "/notes/semester-1/", label: "Sem 1 Notes PDF" },
    { href: "/notes/semester-2/", label: "Sem 2 Notes PDF" },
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

const FOOTER_GROUPS = [
    {
        title: "Semesters",
        links: SEMESTERS.map(({ num }) => ({
            href: `/syllabus/semester-${num}/`,
            label: `Semester ${num}`,
        })),
    },
    { title: "Resources", links: RESOURCES },
    { title: "Key Subjects", links: KEY_SUBJECTS },
    { title: "Career Guides", links: CAREER_GUIDES },
    {
        title: "Free Pharmacy Tools",
        links: TOOL_ENTRIES.slice(1).map(([, [label, href]]) => ({ label, href })),
    },
];

export function Footer() {
    return (
        <footer className="bg-[#0F1D5C] text-white">
            {/* ── Main content ─────────────────────────────── */}
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-12 pb-8">
                {/* ── Brand & CTA top row ──────────────────────── */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#1E3280] pb-8 mb-8">
                    <div className="space-y-3 max-w-[460px]">
                        <div className="flex items-center gap-3">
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
                        <p className="font-sans text-[13.5px] text-[#B4C4E8] leading-[1.6]">
                            India&apos;s first B.Pharm NEP 2020 syllabus platform — unit-wise notes,
                            AI subjects, and free Sem 1 and Sem 2 PDF resources for pharmacy students.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                        <a
                            href={SITE.linkedInUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Follow PharmaCode on LinkedIn"
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#0A66C2] px-4 py-2.5 font-sans text-[13px] font-bold text-white shadow-md transition-all hover:bg-[#084d94] active:scale-95"
                        >
                            <Linkedin size={15} strokeWidth={2.5} aria-hidden="true" />
                            LinkedIn
                        </a>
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
                <nav
                    aria-label="Footer"
                    className="mb-10 grid grid-cols-2 items-start gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-[0.75fr_0.95fr_1.45fr_1.2fr_1.65fr] lg:gap-x-6"
                >
                    {FOOTER_GROUPS.map(({ title, links }, groupIndex) => {
                        const isLast = groupIndex === FOOTER_GROUPS.length - 1;
                        return (
                            <div
                                key={title}
                                className={`min-w-0 ${isLast ? "col-span-2 lg:col-span-1" : ""}`}
                            >
                                <h2 className="mb-3 font-display text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#E0E7FF]">
                                    {title}
                                </h2>
                                <ul
                                    className={`grid gap-0.5 lg:gap-1 ${
                                        isLast ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1" : "grid-cols-1"
                                    }`}
                                >
                                    {links.map(({ href, label }) => (
                                        <li key={href} className="min-w-0">
                                            <Link
                                                href={href}
                                                className="flex min-h-[44px] lg:min-h-0 lg:py-1.5 items-center rounded font-sans text-[13.5px] leading-5 text-[#B8C7E8] transition-colors duration-150 hover:text-white hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                                            >
                                                {label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </nav>

                {/* ── Divider ──────────────────────────────────── */}
                <div className="h-px bg-[#1E3280] mb-5" />

                {/* ── Bottom bar ───────────────────────────────── */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                    <p className="font-sans text-[12px] text-[#A5B4DC]">
                        © 2026 PharmaCode · Curriculum reviewed against official PCI NEP 2020 syllabus
                    </p>
                    <p className="font-sans text-[12px] text-[#A5B4DC]">
                        Verified by PharmaCode Academic Desk · For Pharmacy Students in India
                    </p>
                </div>
                <p className="mt-2.5 text-center sm:text-left font-sans text-[11px] text-[#8DA2D6]">
                    As an Amazon Associate, I earn from qualifying purchases.
                </p>
                {/* Sarvam Shri Radharani Arpanam */}
                <p className="mt-5 text-center font-sans text-xs leading-5 text-[#CBD6F5]">
                    Built with gratitude — <span className="inline-block italic">Dedicated to Shri Radharani <span aria-hidden="true">🌸</span></span>
                </p>
            </div>
        </footer>
    );
}
