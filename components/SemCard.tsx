import { MagneticLink } from "./MagneticLink";
import motion from "./StudyMotion.module.css";
import type { Semester } from "@/lib/syllabus";
import { Star, FlaskConical, Microscope, Atom, Pill, Dna, BrainCircuit, Stethoscope, GraduationCap } from "lucide-react";

const illustrations = [FlaskConical, Microscope, Atom, Pill, Dna, BrainCircuit, Stethoscope, GraduationCap];

interface SemCardProps {
    sem: Semester;
}

const SEM_ACCESSIBLE_TEXT: Record<number, string> = {
    1: "#1E40AF",
    2: "#065F46",
    3: "#92400E",
    4: "#9D174D",
    5: "#5B21B6",
    6: "#155E75",
    7: "#9A3412",
    8: "#9F1239",
};

export function SemCard({ sem }: SemCardProps) {
    const Illustration = illustrations[sem.num - 1] ?? FlaskConical;
    const tCount = sem.subjects.filter((s) => s.type === "T").length;
    const pCount = sem.subjects.filter((s) => s.type === "P").length;
    const hasI = sem.subjects.some((s) => s.type === "I");
    const hasRP = sem.subjects.some((s) => s.type === "RP");
    const highlights = sem.subjects.filter((s) => s.highlight).slice(0, 2);
    const accessibleText = SEM_ACCESSIBLE_TEXT[sem.num] ?? sem.color;

    return (
        <MagneticLink
            href={`/syllabus/semester-${sem.num}/`}
            className="flex flex-col h-full rounded-[16px] sm:rounded-[18px] border-[1.5px] border-[#E8EDFF] bg-white p-3.5 sm:p-[16px]"
            style={
                {
                    ["--sem-bg" as string]: sem.bg,
                    ["--sem-color" as string]: sem.color,
                } as React.CSSProperties
            }
            aria-label={`Open Semester ${sem.num} — ${sem.label}`}
        >
            {/* Top row: number badge + credits */}
            <div className="mb-2.5 sm:mb-3 flex items-center justify-between gap-1.5">
                <span
                    className="flex h-9 w-9 sm:h-[40px] sm:w-[40px] shrink-0 items-center justify-center rounded-[10px] sm:rounded-[12px] font-display text-[15px] sm:text-[17px] font-extrabold text-white shadow-sm"
                    style={{ background: accessibleText }}
                >
                    {sem.num}
                </span>
                <span
                    className="rounded-full px-2 sm:px-2.5 py-[3px] font-display text-[10.5px] sm:text-[11px] font-extrabold whitespace-nowrap"
                    style={{ background: sem.badge, color: accessibleText }}
                >
                    {sem.credits} Cr
                </span>
            </div>

            <div className={motion.art} style={{ color: accessibleText }} aria-hidden="true">
                <Illustration aria-hidden="true" size={34} strokeWidth={1.7} />
            </div>

            {/* Title + label */}
            <div className="mb-1 font-display text-[14px] sm:text-[15px] font-extrabold text-primary leading-tight">
                Semester {sem.num}
            </div>
            <div
                className="mb-2.5 sm:mb-3 text-[11px] font-semibold leading-[1.35]"
                style={{ color: accessibleText }}
            >
                {sem.label}
            </div>

            {/* Subject type badges */}
            <div className="flex flex-wrap gap-1.5">
                <span className="rounded-md bg-[#EEF2FF] px-2 py-0.5 text-[10px] font-semibold text-[#4338CA]">
                    {tCount}T
                </span>
                {pCount > 0 && (
                    <span className="rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#065F46]">
                        {pCount}P
                    </span>
                )}
                {hasI && (
                    <span className="rounded-md bg-[#FFF7ED] px-2 py-0.5 text-[10px] font-semibold text-[#92400E]">
                        Intern
                    </span>
                )}
                {hasRP && (
                    <span className="rounded-md bg-[#FAF5FF] px-2 py-0.5 text-[10px] font-semibold text-[#581C87]">
                        Research
                    </span>
                )}
            </div>

            {/* Highlight subjects — pushed to bottom with mt-auto */}
            <div className="mt-auto">
                {highlights.length > 0 && (
                    <div className="mt-2.5 border-t border-[#E8EDFF] pt-2.5">
                        {highlights.map((s) => (
                            <div key={s.code} className="mb-0.5 flex items-center gap-1 text-[10px] text-[#50658A]">
                                <Star size={9} strokeWidth={2.5} className="fill-[#50658A] shrink-0" aria-hidden="true" />
                                {s.code}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </MagneticLink>
    );
}
