import Link from "next/link";
import { Smartphone, Download, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/site";

interface PlayStoreBannerProps {
    variant?: "sem1" | "compact";
    subjectCode?: string;
    semesterNum?: number;
}

const SEM1_PILLS = [
    { code: "BP101T", label: "Python" },
    { code: "BP102T", label: "General Pharmacy" },
    { code: "BP103T", label: "Psychology" },
    { code: "BP104T", label: "HAP-I" },
    { code: "BP105T", label: "Pharmacognosy" },
    { code: "BP106T", label: "Inorganic Chem" },
];

export function PlayStoreBanner({
    variant = "sem1",
    subjectCode,
    semesterNum,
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
                        className="shrink-0 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-white px-5 py-2.5 font-[DM_Sans] text-[13px] font-bold text-[#1A2B6B] shadow-md transition-all hover:bg-[#EEF2FF] active:scale-95"
                    >
                        <Download size={15} strokeWidth={2.5} />
                        Get App on Play Store
                    </a>
                </div>
            </div>
        );
    }

    return (
        <section className="rounded-[22px] border border-[#C7D7FE] bg-gradient-to-br from-[#0F1D5C] via-[#1A2B6B] to-[#2E4BAD] p-5 sm:p-8 text-white shadow-xl relative overflow-hidden">
            <div
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#4C6EF5]/25 blur-3xl"
                aria-hidden
            />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-[600px] space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#6EE7B7]">
                            <Sparkles size={12} />
                            Sem 1 Free Unit PDFs
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[11px] font-semibold text-[#C7D2FE]">
                            Official Google Play App
                        </span>
                    </div>

                    <h2 className="font-display text-[22px] sm:text-[28px] font-black leading-[1.2] text-white">
                        For Semester 1 Free Notes — Download{" "}
                        <span className="text-[#93C5FD]">PharmaCode App</span> on Play Store
                    </h2>

                    <p className="font-[DM_Sans] text-[13px] sm:text-[14.5px] text-[#C7D2FE] leading-relaxed">
                        Read all 30 unit-wise Semester 1 PDFs offline (BP101T–BP106T), browse the complete 8-semester PCI NEP 2020 syllabus, and ask doubts with PharmaHelper AI in English or Hinglish.
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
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

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[12px] text-[#C7D2FE]">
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
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                    <a
                        href={SITE.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-[14px] bg-white px-6 py-3.5 font-[DM_Sans] text-[14px] font-bold text-[#1A2B6B] shadow-lg transition-all hover:bg-[#EEF2FF] active:scale-95"
                    >
                        <Smartphone size={18} strokeWidth={2.3} />
                        Download on Play Store
                    </a>
                    <Link
                        href="/syllabus/semester-1/"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[14px] border border-white/30 bg-white/10 px-5 py-3 font-[DM_Sans] text-[13px] font-semibold text-white transition-all hover:bg-white/20 active:scale-95"
                    >
                        View Sem 1 Syllabus
                        <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
