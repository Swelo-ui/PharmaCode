import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Smartphone } from "lucide-react";
import { SITE } from "@/lib/site";

type BannerVariant = "sem1" | "pv" | "ra" | "compact";

interface PlayStoreBannerProps {
    variant?: BannerVariant;
    subjectCode?: string;
    semesterNum?: number;
    showPoster?: boolean;
}

interface BannerContent {
    badge: string;
    titleStart: string;
    titleGreen: string;
    titlePink: string;
    description: string;
    pills: { code: string; label: string }[];
    features: string[];
    secondaryHref: string;
    secondaryLabel: string;
    posterSrc: string;
    posterAlt: string;
}

const BANNER_CONTENT: Record<Exclude<BannerVariant, "compact">, BannerContent> = {
    sem1: {
        badge: "Sem 1 Free Unit PDFs",
        titleStart: "Download App for",
        titleGreen: "Sem 1 Free Notes.",
        titlePink: "Offline PDFs & AI Tutor.",
        description:
            "Get all 30 Semester 1 unit-wise PDFs (BP101T–BP106T) free offline, full 8-semester PCI NEP 2020 syllabus, and instant doubts with PharmaHelper AI in English or Hinglish.",
        pills: [
            { code: "BP101T", label: "Python" },
            { code: "BP102T", label: "General Pharmacy" },
            { code: "BP103T", label: "Psychology" },
            { code: "BP104T", label: "HAP-I" },
            { code: "BP105T", label: "Pharmacognosy" },
            { code: "BP106T", label: "Inorganic Chem" },
        ],
        features: ["Offline PDF Reader", "1st–8th Sem PCI Syllabus", "100% Free Sem 1 Notes"],
        secondaryHref: "/syllabus/semester-1/",
        secondaryLabel: "View Sem 1 Syllabus",
        posterSrc: "/pic1.png",
        posterAlt: "PharmaCode App — Sem 1 Free B.Pharm Notes & Career Guidance on Google Play",
    },
    pv: {
        badge: "PV Interview Kit · 44 Pages",
        titleStart: "Get Pharmacovigilance",
        titleGreen: "Interview Kit on App.",
        titlePink: "15 Chapters & Case Studies.",
        description:
            "Access the complete 44-page Pharmacovigilance Guide & Interview Preparation Kit inside the official PharmaCode Android App — covering ICSR, MedDRA, WHO-UMC causality, PSUR, signal detection & HR/technical Q&A.",
        pills: [
            { code: "ICSR", label: "Case Processing" },
            { code: "MedDRA", label: "SOC & PT Coding" },
            { code: "WHO-UMC", label: "Causality" },
            { code: "PSUR", label: "PBRER & GVP" },
            { code: "Signal", label: "Detection" },
            { code: "15+ Q&A", label: "Interview Prep" },
        ],
        features: ["Complete 44-Page PV Guide", "HR & Technical Q&A", "Built for B.Pharm Freshers"],
        secondaryHref: "/career/",
        secondaryLabel: "Explore Career Guidance",
        posterSrc: "/blog/pv-kit/pharmacode-services.jpeg",
        posterAlt: "PharmaCode Pharmacovigilance Complete Guide & Interview Kit on Google Play",
    },
    ra: {
        badge: "RA Complete Guide · 20 Sections",
        titleStart: "Get Regulatory Affairs",
        titleGreen: "Complete Guide on App.",
        titlePink: "CDSCO, CTD & eCTD Roadmap.",
        description:
            "Read the complete 20-section Regulatory Affairs Guide inside the official PharmaCode Android App — covering CDSCO, US FDA, EMA, CTD Modules 1–5, eCTD, NDA/ANDA/BLA, and 10 real RA interview Q&A.",
        pills: [
            { code: "CDSCO", label: "India 2026" },
            { code: "CTD", label: "Modules 1–5" },
            { code: "eCTD", label: "Dossier Flow" },
            { code: "NDA", label: "ANDA & BLA" },
            { code: "FDA / EMA", label: "Global MAA" },
            { code: "10+ Q&A", label: "RA Interviews" },
        ],
        features: ["20 Structured RA Sections", "Dossier to Drug Approval", "10 Real RA Interview Q&A"],
        secondaryHref: "#demo-preview",
        secondaryLabel: "Preview Sample Pages",
        posterSrc: "/blog/pv-kit/pharmacode-services.jpeg",
        posterAlt: "PharmaCode Regulatory Affairs Complete Guide on Google Play",
    },
};

function GooglePlayIcon({ className = "w-5 h-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
            <path
                fill="#4285F4"
                d="M3.61 1.814L13.793 12 3.61 22.186a1.77 1.77 0 0 1-.46-1.2V3.014c0-.465.174-.888.46-1.2z"
            />
            <path
                fill="#34A853"
                d="M17.246 8.547L13.793 12l3.453 3.453 3.896-2.226c.76-.435.76-1.519 0-1.954l-3.896-2.726z"
            />
            <path
                fill="#FBBC05"
                d="M3.61 22.186L13.793 12l3.453 3.453-12.165 6.95c-.552.315-1.153.26-1.471-.217z"
            />
            <path
                fill="#EA4335"
                d="M17.246 8.547L5.081 1.597c-.552-.315-1.153-.26-1.471.217L13.793 12l3.453-3.453z"
            />
        </svg>
    );
}

export function PlayStoreBanner({
    variant = "sem1",
    subjectCode,
    semesterNum,
    showPoster = true,
}: PlayStoreBannerProps) {
    if (variant === "compact") {
        const isSem1 = semesterNum === 1;
        return (
            <div className="rounded-[18px] border border-[#C7D7FE] bg-gradient-to-r from-[#0F1D5C] via-[#1A2B6B] to-[#2E4BAD] p-4 sm:p-5 text-white shadow-card">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5 min-w-0">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7]">
                            <Smartphone size={11} />
                            {isSem1 ? "Semester 1 Free Unit PDFs Live" : "Official Android App · Google Play"}
                        </div>
                        <h3 className="font-display text-[16px] sm:text-[18px] font-black leading-snug text-white break-words">
                            {subjectCode
                                ? `Get ${subjectCode} Free Notes & AI Tutor on PharmaCode App`
                                : "For Semester 1 Free Notes — Download PharmaCode App on Play Store"}
                        </h3>
                        <p className="font-sans text-[12px] sm:text-[13px] text-[#C7D2FE]">
                            All 30 Semester 1 unit PDFs (BP101T–BP106T) offline + PharmaHelper AI tutor — 100% free.
                        </p>
                    </div>
                    <a
                        href={SITE.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-white px-5 py-2.5 font-sans text-[13px] font-bold text-[#0F1D5C] shadow-md transition-all hover:bg-[#EEF2FF] active:scale-95"
                    >
                        <GooglePlayIcon className="w-4 h-4 shrink-0" />
                        Download on Google Play
                    </a>
                </div>
            </div>
        );
    }

    const content = BANNER_CONTENT[variant];

    return (
        <section className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#0F1D5C] via-[#1A2B6B] to-[#3B59C8] p-4 xs:p-6 sm:p-10 text-white shadow-xl border border-white/10">
            {/* Ambient Glow Blobs (lightweight radial gradients, zero blur-3xl GPU lag) */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at 90% 10%, rgba(76,110,245,0.28) 0%, transparent 45%), radial-gradient(circle at 10% 90%, rgba(147,197,253,0.16) 0%, transparent 45%)",
                }}
                aria-hidden
            />

            <div className={`relative z-10 grid grid-cols-1 ${showPoster ? "lg:grid-cols-12" : ""} gap-5 sm:gap-8 items-center`}>
                {/* Left Content */}
                <div className={`${showPoster ? "lg:col-span-7" : ""} min-w-0 space-y-3 sm:space-y-4`}>
                    {/* 2-Pill Badge System */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/25 border border-[#10B981]/40 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-extrabold text-[#6EE7B7] uppercase tracking-wider shadow-sm">
                            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981] shrink-0" />
                            {content.badge}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] font-extrabold text-[#93C5FD] uppercase tracking-wider">
                            <GooglePlayIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                            Official Google Play App
                        </span>
                    </div>

                    <h2 className="font-display text-[22px] xs:text-[25px] sm:text-[34px] font-black leading-[1.18] tracking-tight text-white break-words">
                        {content.titleStart}{" "}
                        <span className="text-[#6EE7B7]">{content.titleGreen}</span>
                        <br />
                        <span className="text-[#FCA5A5]">{content.titlePink}</span>
                    </h2>

                    <p className="font-sans text-[13px] sm:text-[15px] text-[#C7D2FE] leading-[1.6] max-w-[580px]">
                        {content.description}
                    </p>

                    {/* Subject / Topic Pills — clean 2-col grid on Android, flex-wrap on sm+ */}
                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
                        {content.pills.map((pill) => (
                            <span
                                key={pill.code}
                                className="inline-flex items-center gap-1 rounded-[8px] bg-white/10 border border-white/15 px-2.5 py-1.5 sm:py-1 font-mono text-[10.5px] sm:text-[11px] font-semibold text-white min-w-0"
                            >
                                <span className="text-[#93C5FD] shrink-0">{pill.code}</span>
                                <span className="font-sans text-[#E0E7FF] truncate">· {pill.label}</span>
                            </span>
                        ))}
                    </div>

                    {/* Feature Highlights */}
                    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[11.5px] sm:text-[12.5px] text-[#E0E7FF]">
                        {content.features.map((feat) => (
                            <span key={feat} className="inline-flex items-center gap-1.5">
                                <CheckCircle2 size={13} className="text-[#6EE7B7] shrink-0" />
                                {feat}
                            </span>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="pt-1 flex flex-col xs:flex-row flex-wrap gap-2.5 sm:gap-3">
                        <a
                            href={SITE.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full xs:w-auto min-h-[48px] px-4 sm:px-6 py-3 rounded-[12px] bg-white text-[#0F1D5C] font-sans font-bold text-[13px] sm:text-[14px] hover:bg-[#EEF2FF] shadow-lg transition-all flex items-center justify-center gap-2.5 active:scale-95 text-center"
                        >
                            <GooglePlayIcon className="w-5 h-5 shrink-0" />
                            <span>Download App on Google Play</span>
                        </a>
                        {content.secondaryHref.startsWith("#") ? (
                            <a
                                href={content.secondaryHref}
                                className="w-full xs:w-auto min-h-[48px] px-4 sm:px-6 py-3 rounded-[12px] bg-white/10 text-white border border-white/25 font-sans font-semibold text-[13px] sm:text-[14px] hover:bg-white/20 transition-all flex items-center justify-center gap-2 active:scale-95 text-center"
                            >
                                <span>{content.secondaryLabel}</span>
                                <ArrowRight size={15} className="shrink-0" />
                            </a>
                        ) : (
                            <Link
                                href={content.secondaryHref}
                                className="w-full xs:w-auto min-h-[48px] px-4 sm:px-6 py-3 rounded-[12px] bg-white/10 text-white border border-white/25 font-sans font-semibold text-[13px] sm:text-[14px] hover:bg-white/20 transition-all flex items-center justify-center gap-2 active:scale-95 text-center"
                            >
                                <span>{content.secondaryLabel}</span>
                                <ArrowRight size={15} className="shrink-0" />
                            </Link>
                        )}
                    </div>
                </div>

                {/* Right Poster Graphic */}
                {showPoster && (
                    <div className="lg:col-span-5 flex justify-center mt-1 lg:mt-0">
                        <div className="relative rounded-[16px] sm:rounded-[20px] overflow-hidden border-2 border-white/20 shadow-2xl bg-white/5 p-1.5 sm:p-2 w-full max-w-[360px] sm:max-w-[440px]">
                            <Image
                                src={content.posterSrc}
                                alt={content.posterAlt}
                                width={600}
                                height={400}
                                sizes="(max-width: 640px) 340px, (max-width: 1024px) 440px, 480px"
                                loading="lazy"
                                className="rounded-[12px] sm:rounded-[16px] object-cover w-full h-auto"
                            />
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
