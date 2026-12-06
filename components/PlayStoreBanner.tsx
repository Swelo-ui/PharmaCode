import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Smartphone } from "lucide-react";
import { SITE } from "@/lib/site";

interface PlayStoreBannerProps {
    variant?: "sem1" | "compact";
    subjectCode?: string;
    semesterNum?: number;
    showPoster?: boolean;
}

const SEM1_PILLS = [
    { code: "BP101T", label: "Python" },
    { code: "BP102T", label: "General Pharmacy" },
    { code: "BP103T", label: "Psychology" },
    { code: "BP104T", label: "HAP-I" },
    { code: "BP105T", label: "Pharmacognosy" },
    { code: "BP106T", label: "Inorganic Chem" },
];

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
                        <h3 className="font-display text-[16px] sm:text-[18px] font-black leading-snug text-white">
                            {subjectCode
                                ? `Get ${subjectCode} Free Notes & AI Tutor on PharmaCode App`
                                : "For Semester 1 Free Notes — Download PharmaCode App on Play Store"}
                        </h3>
                        <p className="font-[DM_Sans] text-[12px] sm:text-[13px] text-[#C7D2FE]">
                            All 30 Semester 1 unit PDFs (BP101T–BP106T) offline + PharmaHelper AI tutor — 100% free.
                        </p>
                    </div>
                    <a
                        href={SITE.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-white px-5 py-2.5 font-[DM_Sans] text-[13px] font-bold text-[#0F1D5C] shadow-md transition-all hover:bg-[#EEF2FF] active:scale-95"
                    >
                        <GooglePlayIcon className="w-4 h-4 shrink-0" />
                        Download on Google Play
                    </a>
                </div>
            </div>
        );
    }

    return (
        <section className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#0F1D5C] via-[#1A2B6B] to-[#3B59C8] p-5 xs:p-6 sm:p-10 text-white shadow-xl border border-white/10">
            {/* Ambient Glow Blobs */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#4C6EF5]/25 blur-3xl" aria-hidden />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#93C5FD]/15 blur-3xl" aria-hidden />

            <div className={`relative z-10 grid grid-cols-1 ${showPoster ? "lg:grid-cols-12" : ""} gap-6 sm:gap-8 items-center`}>
                {/* Left Content */}
                <div className={`${showPoster ? "lg:col-span-7" : ""} space-y-3.5 sm:space-y-4`}>
                    {/* 2-Pill Badge System */}
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/25 border border-[#10B981]/40 px-3.5 py-1 text-[11px] font-extrabold text-[#6EE7B7] uppercase tracking-wider shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                            Sem 1 Free Unit PDFs
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1 text-[11px] font-extrabold text-[#93C5FD] uppercase tracking-wider">
                            <GooglePlayIcon className="w-3.5 h-3.5 shrink-0" />
                            Official Google Play App
                        </span>
                    </div>

                    <h2 className="font-display text-[24px] xs:text-[28px] sm:text-[36px] font-black leading-[1.15] tracking-tight text-white">
                        Download App for{" "}
                        <span className="text-[#6EE7B7]">Sem 1 Free Notes.</span>
                        <br />
                        <span className="text-[#FCA5A5]">Offline PDFs &amp; AI Tutor.</span>
                    </h2>

                    <p className="font-[DM_Sans] text-[13.5px] sm:text-[15.5px] text-[#C7D2FE] leading-relaxed max-w-[580px]">
                        Get all 30 Semester 1 unit-wise PDFs (BP101T–BP106T) free offline, full 8-semester PCI NEP 2020 syllabus, and instant doubts with PharmaHelper AI in English or Hinglish.
                    </p>

                    {/* Sem 1 Subject Pills */}
                    <div className="flex flex-wrap gap-1.5">
                        {SEM1_PILLS.map((pill) => (
                            <span
                                key={pill.code}
                                className="inline-flex items-center gap-1 rounded-[8px] bg-white/10 border border-white/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-white"
                            >
                                <span className="text-[#93C5FD]">{pill.code}</span>
                                <span className="font-[DM_Sans] text-[#E0E7FF]">· {pill.label}</span>
                            </span>
                        ))}
                    </div>

                    {/* Feature Highlights */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] sm:text-[12.5px] text-[#E0E7FF]">
                        <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#6EE7B7]" />
                            Offline PDF Reader
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#6EE7B7]" />
                            No Login Required
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 size={14} className="text-[#6EE7B7]" />
                            100% Free Sem 1 Notes
                        </span>
                    </div>

                    {/* CTA Buttons */}
                    <div className="pt-1 flex flex-col xs:flex-row flex-wrap gap-2.5 sm:gap-3">
                        <a
                            href={SITE.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full xs:w-auto min-h-[48px] px-5 sm:px-6 py-3 rounded-[12px] bg-white text-[#0F1D5C] font-[DM_Sans] font-bold text-[13.5px] sm:text-[14px] hover:bg-[#EEF2FF] shadow-lg transition-all flex items-center justify-center gap-2.5 active:scale-95"
                        >
                            <GooglePlayIcon className="w-5 h-5 shrink-0" />
                            <span>Download App on Google Play</span>
                        </a>
                        <Link
                            href="/syllabus/semester-1/"
                            className="w-full xs:w-auto min-h-[48px] px-5 sm:px-6 py-3 rounded-[12px] bg-white/10 text-white border border-white/25 font-[DM_Sans] font-semibold text-[13.5px] sm:text-[14px] hover:bg-white/20 transition-all flex items-center justify-center gap-2 active:scale-95"
                        >
                            <span>View Sem 1 Syllabus</span>
                            <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>

                {/* Right Poster Graphic */}
                {showPoster && (
                    <div className="lg:col-span-5 flex justify-center">
                        <div className="relative rounded-[16px] sm:rounded-[20px] overflow-hidden border-2 border-white/20 shadow-2xl bg-white/5 backdrop-blur-sm p-1.5 sm:p-2 hover:scale-[1.01] transition-transform duration-300 w-full max-w-[480px]">
                            <Image
                                src="/pic1.png"
                                alt="PharmaCode App — Sem 1 Free B.Pharm Notes & Career Guidance on Google Play"
                                width={600}
                                height={400}
                                sizes="(max-width: 1024px) 100vw, 480px"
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
