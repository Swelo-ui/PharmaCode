import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getBooksByCategories } from "@/lib/affiliate-books";
import { BookOpen } from "lucide-react";

const PAGE_PATH = "/blog/gpat-2027-syllabus-subject-wise-weightage-books/";

export const metadata: Metadata = {
    title: "GPAT 2027 Syllabus, Subject-Wise Weightage & Standard Books",
    description:
        "Complete NBEMS GPAT 2027 exam pattern (125 MCQs, 500 marks, +4/-1), exact subject-wise marks weightage, and standard reference books for Pharmaceutics, Pharmacology, Med Chem & Pharmacognosy.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "GPAT 2027 syllabus",
        "GPAT subject wise weightage",
        "GPAT exam pattern 125 questions 500 marks",
        "best books for GPAT preparation",
        "NBEMS GPAT syllabus PDF",
        "BPharm GPAT preparation guide",
    ],
    ...buildSocialMetadata({
        title: "GPAT 2027 Syllabus, Subject-Wise Weightage & Standard Books",
        description:
            "NBEMS GPAT marking scheme (+4/-1), subject-wise question distribution (38/38/28/10/11), and standard B.Pharm reference books.",
        path: PAGE_PATH,
        imageAlt: "GPAT 2027 Syllabus and Subject-Wise Weightage",
        type: "article",
    }),
};

const WEIGHTAGE = [
    { subject: "Pharmaceutical Chemistry & Allied", questions: "38", marks: "152", share: "30.4%" },
    { subject: "Pharmaceutics & Allied", questions: "38", marks: "152", share: "30.4%" },
    { subject: "Pharmacology & Allied", questions: "28", marks: "112", share: "22.4%" },
    { subject: "Pharmacognosy & Allied", questions: "10", marks: "40", share: "8.0%" },
    { subject: "Other Subjects (Jurisprudence, Biotech, Micro)", questions: "11", marks: "44", share: "8.8%" },
];

const BOOKS = [
    {
        subject: "Pharmaceutics & Physical Pharmacy",
        books: "Lachman & Lieberman (Theory and Practice of Industrial Pharmacy), Alfred Martin (Physical Pharmacy), Brahmankar & Jaiswal (Biopharmaceutics).",
    },
    {
        subject: "Pharmacology",
        books: "K.D. Tripathi (Essentials of Medical Pharmacology) for classification and clinical uses; Rang & Dale for receptor mechanisms.",
    },
    {
        subject: "Pharmaceutical & Medicinal Chemistry",
        books: "Wilson and Gisvold / Foye for SAR, Pavia (Introduction to Spectroscopy) for UV/IR/NMR, Morrison & Boyd for organic reaction mechanisms.",
    },
    {
        subject: "Pharmacognosy",
        books: "C.K. Kokate (Pharmacognosy) for biological sources, chemical tests, and alkaloid/glycoside tables.",
    },
];

const FAQS = [
    {
        q: "Who conducts GPAT and what is the negative marking rule?",
        a: "The National Board of Examinations in Medical Sciences (NBEMS) conducts GPAT as a 3-hour computer-based test of 125 MCQs for 500 marks. Each correct answer gives +4 marks, and each wrong answer deducts 1 mark (-1).",
    },
    {
        q: "Which two subjects carry over 60% of GPAT marks?",
        a: "Pharmaceutical Chemistry (38 questions, 152 marks) and Pharmaceutics (38 questions, 152 marks) together account for 304 out of 500 marks, or 60.8% of the paper. Adding Pharmacology (28 questions, 112 marks) covers 83.2% of the entire exam.",
    },
];

export default function Gpat2027WeightagePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "GPAT 2027 Weightage & Books", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "GPAT 2027 Syllabus, Subject-Wise Weightage & Standard Books",
                    description:
                        "NBEMS GPAT exam pattern (125 questions, 500 marks), subject-wise weightage breakdown, and standard pharmacy textbooks.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-17",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4338CA] text-[11px] font-bold uppercase tracking-wider mb-3">
                    GPAT 2027 Preparation · NBEMS Pattern
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    GPAT 2027 Syllabus, Subject-Wise Weightage &amp; Standard Books
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-relaxed mb-3">
                    Most students waste months reading low-weightage chapters first because they never look at the actual NBEMS marks distribution. Once you see where the 125 questions come from, planning your B.Pharm 3rd-year and 4th-year study hours becomes straightforward.
                </p>
                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 17, 2026
                </p>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is the official GPAT exam pattern and marking scheme?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#4338CA] p-4 rounded-r-xl">
                    GPAT is a 180-minute computer-based exam conducted by NBEMS with 125 multiple-choice questions totaling 500 marks. You earn +4 marks for every correct answer, lose 1 mark (-1) for every incorrect answer, and score 0 for unattempted questions.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Subject-Wise Questions &amp; Marks Distribution
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EEF2FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Subject Area</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Questions</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Marks</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Share</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {WEIGHTAGE.map((row) => (
                                <tr key={row.subject}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.subject}</td>
                                    <td className="p-3.5 font-mono">{row.questions}</td>
                                    <td className="p-3.5 font-mono font-bold text-[#4338CA]">{row.marks}</td>
                                    <td className="p-3.5">{row.share}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Standard Textbooks That Actually Cover GPAT Questions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {BOOKS.map((b) => (
                        <div key={b.subject} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs">
                            <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-1.5">{b.subject}</h3>
                            <p className="font-sans text-[13.5px] text-[#475569] leading-relaxed">{b.books}</p>
                        </div>
                    ))}
                </div>
            </section>

            <RecommendedBooks
                books={getBooksByCategories(["gpat", "pharmacology"])}
                title="Buy Recommended GPAT & Standard Reference Books"
                subtitle="Direct Amazon India links for high-weightage GPAT subjects and solved-paper guides."
            />

            <section className="mb-10 rounded-[16px] border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    Free Rapid Revision &amp; Spectroscopy Resources on PharmaCode
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                    If you want condensed revision tables before solving previous-year papers, check our{" "}
                    <Link href="/blog/gpat-pharmacology-quick-revision-notes/" className="font-semibold text-[#0F766E] hover:underline">
                        30-Page GPAT Pharmacology Quick Revision Notes
                    </Link>{" "}
                    (free unlock in-app) and our{" "}
                    <Link href="/blog/uv-visible-ir-spectroscopy-practical-manual/" className="font-semibold text-[#4338CA] hover:underline">
                        UV-Visible-IR Spectroscopy Manual
                    </Link>{" "}
                    for Beer-Lambert numericals and Woodward-Fieser rules.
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
                    <BookOpen size={16} /> Official References
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">National Board of Examinations in Medical Sciences (NBEMS):</cite>{" "}
                        <a href="https://natboard.edu.in/" target="_blank" rel="noopener noreferrer" className="text-[#4338CA] hover:underline">
                            natboard.edu.in — Official GPAT Information Bulletin
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                        <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#4338CA] hover:underline">
                            pci.nic.in — B.Pharm Curriculum &amp; Syllabus
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
