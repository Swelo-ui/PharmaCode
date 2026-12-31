// app/syllabus/[semSlug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSemesterBySlug, getAllSemesters, type Subject } from "@/lib/syllabus";
import SubjectRow from "@/components/SubjectRow";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { semesterCourseSchema, faqSchema, itemListSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import {
    ChevronLeft,
    ChevronRight,
    Lightbulb,
    FlaskConical,
    Microscope,
} from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
    return getAllSemesters().map((s) => ({ semSlug: `semester-${s.num}` }));
}

export async function generateMetadata({
    params,
}: {
    params: { semSlug: string };
}): Promise<Metadata> {
    const sem = getSemesterBySlug(params.semSlug);
    if (!sem) return {};
    const canonical = absUrl(`/syllabus/semester-${sem.num}/`);
    const semSuffix = ["1st","2nd","3rd","4th","5th","6th","7th","8th"][sem.num - 1];
    return {
        title: `B.Pharm ${semSuffix} Semester Syllabus & Subjects`,
        description: `Explore the B.Pharm ${semSuffix} semester PCI syllabus. Find ${sem.subjects.length} subjects, course codes, unit topics and credit requirements (${sem.credits} credits).`,
        keywords: [
            `B.Pharm semester ${sem.num} syllabus`,
            `B.Pharm semester ${sem.num} subjects list`,
            `pharmacy ${semSuffix} semester syllabus India`,
            `B.Pharm ${semSuffix} semester syllabus NEP 2020`,
            ...sem.subjects.filter(s=>s.type==="T").map(s=>`${s.code} syllabus`),
            ...sem.subjects.map(s => `${s.name} syllabus`),
        ],
        alternates: { canonical },
        ...buildSocialMetadata({
            title: `B.Pharm ${semSuffix} Semester Syllabus & Subjects | PharmaCode`,
            description: `B.Pharm Semester ${sem.num} (${sem.label}) PCI syllabus: ${sem.subjects.length} subjects, ${sem.credits} credits, course codes and unit topics.`,
            path: `/syllabus/semester-${sem.num}/`,
            imageAlt: `PharmaCode B.Pharm Semester ${sem.num} Syllabus`,
        }),
    };
}

export default function SemesterPage({
    params,
}: {
    params: { semSlug: string };
}) {
    const sem = getSemesterBySlug(params.semSlug);
    if (!sem) notFound();

    const theory = sem.subjects.filter((s: Subject) => s.type === "T");
    const practicals = sem.subjects.filter((s: Subject) => s.type === "P");
    const internship = sem.subjects.filter((s: Subject) => s.type === "I");
    const research = sem.subjects.filter((s: Subject) => s.type === "RP");

    const canonical = absUrl(`/syllabus/semester-${sem.num}/`);
    const allSems = getAllSemesters();
    const prevSem = sem.num > 1 ? allSems[sem.num - 2] : null;
    const nextSem = sem.num < 8 ? allSems[sem.num] : null;

    const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
            { "@type": "ListItem", position: 2, name: "Syllabus", item: absUrl("/syllabus/") },
            { "@type": "ListItem", position: 3, name: `Semester ${sem.num}`, item: canonical },
        ],
    };

    const semSuffix = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"][sem.num - 1];
    const semSubjectList = itemListSchema(
        sem.subjects.map((sub, idx) => ({
            name: `${sub.code}: ${sub.name} (B.Pharm Sem ${sem.num})`,
            url: `/syllabus/semester-${sem.num}/${sub.slug}/`,
            position: idx + 1,
        })),
        `B.Pharm Semester ${sem.num} Subjects — ${sem.label}`,
        `Complete list of ${sem.subjects.length} subjects (${sem.credits} credits) in B.Pharm Semester ${sem.num} under PCI NEP 2020.`
    );
    const semFaqs = [
        {
            q: `How many subjects and credits are in B.Pharm Semester ${sem.num} (NEP 2020)?`,
            a: `B.Pharm ${semSuffix} Semester (${sem.label}) consists of ${sem.subjects.length} subjects (${theory.length} theory${practicals.length > 0 ? `, ${practicals.length} practical` : ""}${internship.length > 0 ? `, ${internship.length} mandatory internship` : ""}${research.length > 0 ? `, ${research.length} research project` : ""}) carrying a total of ${sem.credits} credits under the PCI NEP 2020 framework.`,
        },
        {
            q: `What are the main theory subjects in B.Pharm ${semSuffix} Semester?`,
            a: `The theory subjects in B.Pharm Semester ${sem.num} are ${theory.map((s) => `${s.code} ${s.name}`).join(", ")}.`,
        },
        {
            q: `Where can I find study notes for B.Pharm Semester ${sem.num}?`,
            a: `Check the Notes page for available material using your Semester ${sem.num} subject code. Some subject pages also offer sample notes. Availability varies by subject and unit.`,
        },
        {
            q: `Is the B.Pharm Semester ${sem.num} syllabus on PharmaCode aligned with PCI NEP 2020?`,
            a: `Yes, all subject codes, credit distributions, unit-wise syllabi, practicals, and reference books for B.Pharm Semester ${sem.num} follow the official Pharmacy Council of India (PCI) NEP 2020 curriculum structure.`,
        },
    ];

    return (
        <>
            <JsonLd data={schema} />
            <JsonLd data={webPageSpeakableSchema(`/syllabus/semester-${sem.num}/`, [".answer-block", ".faq-answer"])} />
            <JsonLd data={semesterCourseSchema(sem)} />
            <JsonLd data={semSubjectList} />
            <JsonLd data={faqSchema(semFaqs)} />
            <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
                <Breadcrumb items={[
                    { name: "Home", href: "/" },
                    { name: "Syllabus", href: "/syllabus/" },
                    { name: `Semester ${sem.num}`, href: `/syllabus/semester-${sem.num}/` },
                ]} />

                {/* ── Header Card ──────────────────────────────── */}
                <div
                    className="rounded-[20px] px-4 py-4 sm:px-7 sm:py-6 mt-4 mb-7"
                    style={{ background: sem.bg, border: `2px solid ${sem.color}44` }}
                >
                    <div className="flex flex-wrap items-start sm:items-center justify-between gap-4">
                        <div className="min-w-0">
                            <div className="flex items-center gap-3 mb-1.5">
                                <h1 className="font-display font-black text-[22px] sm:text-[30px] text-[#1A2B6B] leading-tight">
                                    B.Pharm {semSuffix} Semester Syllabus
                                </h1>
                            </div>
                            <p
                                className="font-sans font-semibold text-[13px] sm:text-[14px] mb-1.5"
                                style={{ color: sem.color }}
                            >
                                {sem.label}
                            </p>
                            <code className="font-mono text-[10px] sm:text-[11px] text-[#9CA3AF] break-all">
                                {canonical}
                            </code>
                        </div>
                        <div className="flex flex-wrap gap-2 sm:gap-2.5">
                            {[
                                { v: sem.credits, l: "Credits" },
                                { v: theory.length, l: "Theory" },
                                { v: practicals.length > 0 ? practicals.length : "—", l: "Practical" },
                            ].map(({ v, l }) => (
                                <div
                                    key={l}
                                    className="bg-white rounded-[11px] py-2 px-3 sm:px-4 text-center"
                                    style={{ border: `1px solid ${sem.color}33` }}
                                >
                                    <div
                                        className="font-display font-black text-[18px] sm:text-[22px]"
                                        style={{ color: sem.color }}
                                    >
                                        {v}
                                    </div>
                                    <div className="font-sans text-[10px] sm:text-[11px] text-[#9CA3AF]">{l}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tip banner */}
                <div className="flex items-start gap-2.5 bg-[#FFFBEB] border border-[#FDE68A] rounded-[10px] px-3 sm:px-4 py-2.5 mb-5">
                    <Lightbulb size={15} className="shrink-0 mt-[1px] text-[#92400E]" />
                    <p className="font-sans text-[12px] sm:text-[13px] text-[#92400E] leading-[1.5]">
                        Select a subject to see its course details and available unit topics.
                    </p>
                </div>

                <Link href="/notes/" className="mb-6 inline-flex min-h-[44px] items-center font-semibold text-primary underline">
                    Browse available study notes
                </Link>

                {/* ── Theory Subjects ──────────────────────────── */}
                {theory.length > 0 && (
                    <section className="mb-6">
                        <h2 className="font-display font-extrabold text-[18px] sm:text-[20px] text-[#1A2B6B] mb-4">
                            <span className="bg-[#EEF2FF] text-[#3730A3] rounded-[8px] px-3 py-[3px] text-[12px] sm:text-[13px]">
                                Theory Subjects
                            </span>
                        </h2>
                        {theory.map((s: Subject) => (
                            <SubjectRow
                                key={s.code}
                                subject={s}
                                semColor={sem.color}
                                semNum={sem.num}
                            />
                        ))}
                    </section>
                )}

                {/* ── Practical & Electives ────────────────────── */}
                {practicals.length > 0 && (
                    <section className="mb-6">
                        <h2 className="font-display font-extrabold text-[18px] sm:text-[20px] text-[#1A2B6B] mb-4">
                            <span className="bg-[#F0FDF4] text-[#14532D] rounded-[8px] px-3 py-[3px] text-[12px] sm:text-[13px]">
                                Practical &amp; Electives
                            </span>
                        </h2>
                        {practicals.map((s: Subject) => (
                            <SubjectRow
                                key={s.code}
                                subject={s}
                                semColor={sem.color}
                                semNum={sem.num}
                            />
                        ))}
                    </section>
                )}

                {/* ── Internship ───────────────────────────────── */}
                {internship.length > 0 && (
                    <section className="mb-6">
                        <h2 className="font-display font-extrabold text-[18px] sm:text-[20px] text-[#1A2B6B] mb-4">
                            <span className="bg-[#FFF7ED] text-[#92400E] rounded-[8px] px-3 py-[3px] text-[12px] sm:text-[13px] inline-flex items-center gap-1.5">
                                <FlaskConical size={13} />
                                Internship (Mandatory)
                            </span>
                        </h2>
                        {internship.map((s: Subject) => (
                            <SubjectRow
                                key={s.code}
                                subject={s}
                                semColor={sem.color}
                                semNum={sem.num}
                            />
                        ))}
                    </section>
                )}

                {/* ── Research Project ─────────────────────────── */}
                {research.length > 0 && (
                    <section className="mb-6">
                        <h2 className="font-display font-extrabold text-[18px] sm:text-[20px] text-[#1A2B6B] mb-4">
                            <span className="bg-[#FAF5FF] text-[#581C87] rounded-[8px] px-3 py-[3px] text-[12px] sm:text-[13px] inline-flex items-center gap-1.5">
                                <Microscope size={13} />
                                Research Project
                            </span>
                        </h2>
                        {research.map((s: Subject) => (
                            <SubjectRow
                                key={s.code}
                                subject={s}
                                semColor={sem.color}
                                semNum={sem.num}
                            />
                        ))}
                    </section>
                )}

                {/* ── Semester SEO Overview & FAQs ─────────────── */}
                <section className="mt-10 rounded-[18px] border border-[#E8EDFF] bg-white p-5 sm:p-6 shadow-sm">
                    <h2 className="font-display font-black text-[18px] sm:text-[21px] text-[#1A2B6B] mb-2">
                        B.Pharm {semSuffix} Semester ({sem.label}) — Curriculum &amp; Exam Guide
                    </h2>
                    <p className="answer-block font-sans text-[13px] sm:text-[14px] text-[#4B5563] leading-[1.7] mb-5">
                        Under the Pharmacy Council of India (PCI) NEP 2020 framework, <strong>B.Pharm Semester {sem.num}</strong> focuses on{" "}
                        <strong>{sem.label}</strong> with <strong>{sem.credits} total credits</strong> across{" "}
                        <strong>{sem.subjects.length} subjects</strong>. Select a subject above to check its course code and credits. Where available, you can also review unit topics, teaching hours, course objectives and recommended textbooks.
                    </p>

                    <h3 className="font-display font-extrabold text-[15px] sm:text-[17px] text-[#1A2B6B] mb-3">
                        Frequently Asked Questions — B.Pharm Semester {sem.num}
                    </h3>
                    <div className="space-y-3">
                        {semFaqs.map((faq, idx) => (
                            <div key={idx} className="rounded-[12px] border border-[#EEF2FF] bg-[#FAFBFF] p-4">
                                <h4 className="font-display text-[13px] sm:text-[14px] font-extrabold text-[#1A2B6B] mb-1">
                                    {faq.q}
                                </h4>
                                <p className="faq-answer font-sans text-[12.5px] sm:text-[13px] text-[#6B7FA3] leading-[1.65]">
                                    {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ── Quick Jump Across All 8 Semesters ────────── */}
                <div className="mt-6 rounded-[14px] border border-[#E8EDFF] bg-white p-4">
                    <p className="font-display text-[12px] font-extrabold uppercase tracking-wider text-[#6B7FA3] mb-2.5">
                        Jump to Any B.Pharm Semester
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {allSems.map((s) => (
                            <Link
                                key={s.num}
                                href={`/syllabus/semester-${s.num}/`}
                                className={`rounded-[8px] px-3 py-1.5 font-sans text-[12px] font-bold transition-colors ${
                                    s.num === sem.num
                                        ? "bg-[#1A2B6B] text-white"
                                        : "bg-[#F0F4FF] text-[#1A2B6B] hover:bg-[#DDE6FF]"
                                }`}
                            >
                                Sem {s.num}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* ── Prev / Next navigation ───────────────────── */}
                <div className="flex justify-between gap-3 mt-8 pt-6 border-t border-[#E8EDFF]">
                    {prevSem ? (
                        <Link
                            href={`/syllabus/semester-${prevSem.num}/`}
                            className="flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] text-[13px] font-bold font-sans transition-all duration-150 hover:opacity-90"
                            style={{
                                border: `1.5px solid ${prevSem.color}`,
                                background: prevSem.bg,
                                color: prevSem.color,
                            }}
                        >
                            <ChevronLeft size={15} />
                            Semester {prevSem.num}
                        </Link>
                    ) : (
                        <div />
                    )}
                    {nextSem ? (
                        <Link
                            href={`/syllabus/semester-${nextSem.num}/`}
                            className="flex items-center gap-1.5 px-4 py-2.5 rounded-[10px] text-[13px] font-bold font-sans transition-all duration-150 hover:opacity-90"
                            style={{
                                border: `1.5px solid ${nextSem.color}`,
                                background: nextSem.bg,
                                color: nextSem.color,
                            }}
                        >
                            Semester {nextSem.num}
                            <ChevronRight size={15} />
                        </Link>
                    ) : (
                        <div />
                    )}
                </div>
            </div>
        </>
    );
}
