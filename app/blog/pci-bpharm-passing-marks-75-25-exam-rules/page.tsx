import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { BookOpen } from "lucide-react";

const PAGE_PATH = "/blog/pci-bpharm-passing-marks-75-25-exam-rules/";

export const metadata: Metadata = {
    title: "PCI B.Pharm Passing Marks & Exam Rules (75 + 25 Pattern) — PharmaCode",
    description:
        "Clear explanation of Pharmacy Council of India (PCI) B.Pharm passing marks: 50% combined rule (75 external + 25 internal), separate theory & practical heads, 75% attendance, and backlog carry-forward.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "PCI B.Pharm passing marks",
        "B.Pharm passing marks out of 75",
        "B.Pharm 75 25 passing marks rule",
        "B.Pharm internal external passing marks",
        "B.Pharm backlog carry forward rule PCI",
        "BPharm minimum passing marks",
    ],
    ...buildSocialMetadata({
        title: "PCI B.Pharm Passing Marks & Exam Rules (75 + 25 Pattern)",
        description:
            "How the PCI 50% combined passing rule works for B.Pharm theory (75+25) and practicals (35+15), plus internal marks carry-forward.",
        path: PAGE_PATH,
        imageAlt: "PCI B.Pharm Passing Marks and Exam Rules",
        type: "article",
    }),
};

const EXAMPLES = [
    {
        caseName: "Theory: 20 Internal + 32 External",
        total: "52 / 100",
        status: "PASS",
        reason: "Combined total is 52% (above 50%).",
    },
    {
        caseName: "Theory: 18 Internal + 28 External",
        total: "46 / 100",
        status: "BACKLOG",
        reason: "Combined total is below 50; reappear only in External exam.",
    },
    {
        caseName: "Practical: 12 Internal + 16 External",
        total: "28 / 50",
        status: "PASS",
        reason: "Combined total is 56% (above 25/50).",
    },
];

const FAQS = [
    {
        q: "Is there a separate minimum passing mark for the 75-mark external exam in B.Pharm?",
        a: "Under core PCI B.Pharm regulations, you must score at least 50% combined (Internal + External) in each theory and practical subject. Some individual universities add a minimum external threshold in their own ordinances, so always check your university notice, though 50% combined is the PCI baseline.",
    },
    {
        q: "What happens to my internal sessional marks if I get a backlog in a B.Pharm subject?",
        a: "Your internal assessment (sessional and attendance) marks are carried forward safely. When you appear for the supplementary or back exam, you only rewrite the external university paper.",
    },
    {
        q: "Can good marks in Practical pass me if I fail Theory in the same subject?",
        a: "No. PCI treats Theory and Practical as separate courses/heads. You must pass each theory paper (50%+) and each practical (50%+) independently.",
    },
];

export default function PciPassingMarksPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "PCI B.Pharm Passing Marks", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "PCI B.Pharm Passing Marks & Exam Rules (75 + 25 Pattern)",
                    description:
                        "Complete guide to PCI B.Pharm passing marks (50% combined rule for 75 external + 25 internal), separate theory and practical heads, and backlog carry-forward.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-17",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[11px] font-bold uppercase tracking-wider mb-3">
                    PCI Exam Rules · B.Pharm Guide
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    PCI B.Pharm Passing Marks &amp; Exam Rules (75 + 25 Pattern)
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-relaxed mb-3">
                    Every semester before university exams, students get confused by rumors about whether you need 30 out of 75, 35 out of 75, or 50 overall to pass B.Pharm. Here is how the Pharmacy Council of India (PCI) evaluation rule actually works, with plain numbers.
                </p>
                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 17, 2026
                </p>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is the minimum passing mark in B.Pharm under PCI rules?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#2563EB] p-4 rounded-r-xl">
                    Under Pharmacy Council of India (PCI) regulations, a student must score at least 50% combined marks (Internal Assessment + End-Semester External Exam) in each subject separately. For a 100-mark theory paper (75 external + 25 internal), you need 50 total marks; for a 50-mark practical, you need 25 total marks.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Real Pass vs Backlog Examples
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Score Split</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Total</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Result</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Why</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {EXAMPLES.map((row) => (
                                <tr key={row.caseName}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.caseName}</td>
                                    <td className="p-3.5 font-mono">{row.total}</td>
                                    <td className={`p-3.5 font-bold ${row.status === "PASS" ? "text-[#059669]" : "text-[#DC2626]"}`}>
                                        {row.status}
                                    </td>
                                    <td className="p-3.5">{row.reason}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    Three Rules Most Students Miss Before Exams
                </h2>
                <ul className="space-y-3 font-sans text-[14.5px] text-[#334155] leading-relaxed list-disc pl-5">
                    <li>
                        <strong>75% Attendance Is Mandatory Separately:</strong> You need at least 75% attendance in theory and 75% in practicals separately to sit for the end-semester exam.
                    </li>
                    <li>
                        <strong>Theory and Practical Are Separate Heads:</strong> Scoring 45/50 in a practical lab cannot compensate for scoring 45/100 in the theory paper of the same subject.
                    </li>
                    <li>
                        <strong>Internal Marks Carry Forward:</strong> If you score 21/25 in internal sessionals, you only need 29/75 in the external exam to cross 50/100. Strong sessional marks make backlogs rare.
                    </li>
                </ul>
            </section>

            <section className="mb-10 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    Need Unit-Wise BPharm Notes Before Sessional or University Exams?
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                    Browse our{" "}
                    <Link href="/notes/" className="font-semibold text-[#2563EB] hover:underline">
                        Free B.Pharm Notes PDF Hub
                    </Link>{" "}
                    or check the{" "}
                    <Link href="/syllabus/" className="font-semibold text-[#2563EB] hover:underline">
                        Complete 8-Semester PCI Syllabus
                    </Link>{" "}
                    for 5-unit breakdowns of every subject.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                    {FAQS.map((f) => (
                        <div key={f.q} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1.5">{f.q}</h3>
                            <p className="font-sans text-[13.5px] text-[#475569] leading-relaxed">{f.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Official Reference
                </h3>
                <p className="text-[12.5px] font-sans text-[#475569]">
                    <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                    <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] hover:underline">
                        pci.nic.in — Bachelor of Pharmacy (B.Pharm) Course Regulations
                    </a>
                </p>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
