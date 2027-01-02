import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getBooksByCategories } from "@/lib/affiliate-books";
import { ArrowRight, BookOpen } from "lucide-react";

const PAGE_PATH = "/blog/gpat-2027-syllabus-subject-wise-weightage-books/";

export const metadata: Metadata = {
    title: "GPAT 2027 Prep: Subject Weightage, Books & Free Mock Test",
    description:
        "Plan GPAT 2027 revision using the 2026 NBEMS pattern, subject-wise marks, recommended books and a free bank of 783 GPAT and pharmacist practice questions.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "GPAT 2027 syllabus",
        "GPAT subject wise weightage",
        "GPAT exam pattern 125 questions 500 marks",
        "best books for GPAT preparation",
        "nbems gpat 2027",
        "GPAT 2027 preparation books",
        "gpat syllabus 2027 official website",
        "NBEMS GPAT subject distribution",
        "BPharm GPAT preparation guide",
    ],
    ...buildSocialMetadata({
        title: "GPAT 2027 Prep: Subject Weightage, Books & Free Mock Test | PharmaCode",
        description:
            "GPAT 2027 preparation using the 2026 NBEMS marking scheme (+4/-1), question split (38/38/28/10/11), best textbooks & free timed CBT mock test.",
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
    { subject: "Other (Jurisprudence, Biotech, Micro)", questions: "11", marks: "44", share: "8.8%" },
];

const PRIORITY_PLAN = [
    {
        phase: "Priority 1 · 60.8% of the paper (304 marks)",
        title: "Pharmaceutics + Pharmaceutical Chemistry",
        detail: "Start here in your 3rd year. Focus on physical pharmacy, dosage form defects, biopharmaceutics, organic mechanisms, spectroscopy (UV/IR/NMR), and SAR of major drug classes.",
    },
    {
        phase: "Priority 2 · Next 22.4% (112 marks)",
        title: "Pharmacology & Therapeutics",
        detail: "Memorize drug classifications, receptors, mechanisms, adverse effects, and drugs of choice. Together with Priority 1, these three cover 83.2% (416/500) of GPAT.",
    },
    {
        phase: "Priority 3 · Remaining 16.8% (84 marks)",
        title: "Pharmacognosy + Allied Subjects",
        detail: "Use short tables for biological sources, chemical tests, alkaloids, glycosides, Pharmaceutical Jurisprudence acts, microbiology, and biotech basics.",
    },
];

const BOOKS = [
    {
        subject: "Pharmaceutics & Physical Pharmacy",
        books: "Lachman & Lieberman (Theory and Practice of Industrial Pharmacy), Alfred Martin (Physical Pharmacy), and Brahmankar & Jaiswal (Biopharmaceutics).",
    },
    {
        subject: "Pharmacology",
        books: "K.D. Tripathi (Essentials of Medical Pharmacology) for classifications and clinical uses; Rang & Dale for receptor mechanisms.",
    },
    {
        subject: "Pharmaceutical & Medicinal Chemistry",
        books: "Wilson and Gisvold / Foye for SAR, Pavia (Introduction to Spectroscopy) for UV/IR/NMR, and Morrison & Boyd for organic reaction mechanisms.",
    },
    {
        subject: "Pharmacognosy",
        books: "C.K. Kokate (Pharmacognosy) for biological sources, chemical tests, and alkaloid/glycoside tables.",
    },
];

const FAQS = [
    {
        q: "Who conducted GPAT 2026 and what was the negative marking rule?",
        a: "The National Board of Examinations in Medical Sciences (NBEMS) conducted GPAT 2026 as a 3-hour computer-based test of 125 MCQs for 500 marks. Each correct answer gives +4 marks, and each wrong answer deducts 1 mark (-1).",
    },
    {
        q: "Which two subject groups carried over 60% of GPAT 2026 marks?",
        a: "Pharmaceutical Chemistry (38 questions, 152 marks) and Pharmaceutics (38 questions, 152 marks) together make up 304 out of 500 marks, or 60.8% of the paper. Adding Pharmacology (28 questions, 112 marks) covers 83.2% of the exam.",
    },
    {
        q: "Who is eligible to sit for GPAT 2027?",
        a: "Check the eligibility section of the NBEMS GPAT 2027 information bulletin for qualifying degrees, eligible years of study and result deadlines. Do not assume the previous cycle’s cutoffs apply.",
    },
    {
        q: "Where can I practice free GPAT mock tests online?",
        a: "PharmaCode offers a free timed GPAT and Pharmacist CBT mock test with 783 practice MCQs and explanations. You can also estimate your net score using the GPAT Score Calculator (+4/-1 formula).",
    },
    {
        q: "Should I read reference textbooks cover to cover for GPAT?",
        a: "No. Use textbooks for concepts, classifications, and numericals you get wrong in mock tests. Combine short revision notes with previous-year papers so you practice speed and avoid negative marking.",
    },
];

export default function Gpat2027WeightagePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "GPAT 2027 Weightage & Books", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "GPAT 2027 Syllabus, Marks Weightage & Best Books",
                    description:
                        "GPAT 2027 preparation using the 2026 NBEMS marking scheme (+4/-1), question split (38/38/28/10/11), standard textbooks, and free timed CBT mock test.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-31",
                    reviewedBy: "PharmaCode Academic Editorial Board",
                    citations: ["https://natboard.edu.in/", "https://www.pci.nic.in/"],
                    about: [
                        "Graduate Pharmacy Aptitude Test",
                        "NBEMS",
                        "B.Pharm Competitive Exam",
                        "GPAT 2027 Syllabus",
                    ],
                    keywords: [
                        "GPAT 2027 syllabus",
                        "GPAT subject wise weightage",
                        "GPAT marking scheme",
                        "best books for GPAT",
                    ],
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd
                data={webPageSpeakableSchema(
                    PAGE_PATH,
                    ["h1", ".answer-block", ".faq-answer"],
                    "2026-12-17T00:00:00+05:30",
                    "2026-12-31T00:00:00+05:30"
                )}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8 pb-6 border-b border-[#E2E8F0]">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4338CA] text-[11px] font-bold uppercase tracking-wider mb-3">
                    GPAT 2027 Prep · 2026 NBEMS Pattern
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    GPAT 2027 Syllabus, Subject-Wise Weightage &amp; Best Books
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-[1.7] mb-3">
                    In the 2026 NBEMS blueprint, Pharmaceutical Chemistry and Pharmaceutics, including allied subjects, accounted for 304 of 500 marks (60.8%). Use this split to plan revision, then check the GPAT 2027 information bulletin for changes.
                </p>
                <p className="font-sans text-[12.5px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 31, 2026 · Reviewed by PharmaCode Academic Editorial Board
                </p>

                <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#F1F5F9]">
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">Total Questions</dt>
                        <dd className="font-display text-[17px] font-black text-[#1A2B6B] mt-0.5">125 MCQs</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">Total Marks</dt>
                        <dd className="font-display text-[17px] font-black text-[#4338CA] mt-0.5">500</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">Marking Rule</dt>
                        <dd className="font-display text-[17px] font-black text-[#1A2B6B] mt-0.5">+4 / −1</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">Duration</dt>
                        <dd className="font-display text-[17px] font-black text-[#1A2B6B] mt-0.5">180 min</dd>
                    </div>
                </dl>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-3">
                    What was the GPAT 2026 exam pattern and marking scheme?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-[1.7] bg-[#F8FAFF] border-l-4 border-[#4338CA] p-4 rounded-r-xl">
                    NBEMS set GPAT 2026 as a 180-minute computer-based test with 125 multiple-choice questions worth 500 marks. Each correct answer earned 4 marks, each incorrect answer cost 1 mark, and unanswered questions scored zero. Check the 2027 bulletin before using these rules on exam day.
                </p>
            </section>

            {/* Direct Practice CTA */}
            <section className="mb-10 rounded-2xl border border-[#C7D2FE] bg-gradient-to-br from-[#EEF2FF] via-white to-[#F0FDFA] p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-1.5">
                    Practice free GPAT MCQs with instant explanations
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-[1.6] mb-4">
                    Test yourself on 783 timed GPAT and Pharmacist practice MCQs or calculate your net +4/−1 score right in your browser.
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                    <Link
                        href="/gpat-mock/"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1A2B6B] px-5 py-2.5 font-display text-[13.5px] font-bold text-white hover:bg-[#283E8E] transition-colors"
                    >
                        Start Free GPAT Mock CBT
                        <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link
                        href="/tools/gpat-score-calculator/"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 font-display text-[13.5px] font-bold text-[#1A2B6B] hover:bg-[#F1F5F9] transition-colors"
                    >
                        GPAT Score Calculator (+4/−1)
                    </Link>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-4">
                    GPAT 2026 subject-wise questions and marks distribution
                </h2>

                {/* Mobile cards (no horizontal scroll) */}
                <div className="sm:hidden space-y-2.5">
                    {WEIGHTAGE.map((row) => (
                        <div key={row.subject} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <div className="flex items-start justify-between gap-2 mb-2">
                                <div className="font-display text-[14.5px] font-bold text-[#1A2B6B] leading-snug">
                                    {row.subject}
                                </div>
                                <span className="shrink-0 font-mono text-[12px] font-bold text-[#4338CA] bg-[#EEF2FF] px-2 py-0.5 rounded">
                                    {row.share}
                                </span>
                            </div>
                            <dl className="grid grid-cols-2 gap-2 text-[13px] border-t border-[#F1F5F9] pt-2">
                                <div>
                                    <dt className="text-[#64748B]">Questions</dt>
                                    <dd className="font-mono font-semibold text-[#1A2B6B]">{row.questions}</dd>
                                </div>
                                <div>
                                    <dt className="text-[#64748B]">Marks</dt>
                                    <dd className="font-mono font-semibold text-[#4338CA]">{row.marks}</dd>
                                </div>
                            </dl>
                        </div>
                    ))}
                </div>

                {/* Desktop table */}
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white">
                    <table className="w-full text-left border-collapse text-[14px]">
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
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-4">
                    Which subjects should you finish first?
                </h2>
                <div className="space-y-3">
                    {PRIORITY_PLAN.map((item) => (
                        <div key={item.phase} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <p className="font-sans text-[11.5px] font-bold uppercase tracking-wider text-[#4338CA] mb-1">
                                {item.phase}
                            </p>
                            <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-1">{item.title}</h3>
                            <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">{item.detail}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-4">
                    Standard textbooks that cover GPAT questions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {BOOKS.map((b) => (
                        <div key={b.subject} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs">
                            <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-1.5">{b.subject}</h3>
                            <p className="font-sans text-[14px] text-[#475569] leading-[1.6]">{b.books}</p>
                        </div>
                    ))}
                </div>
            </section>

            <RecommendedBooks
                books={getBooksByCategories(["gpat", "pharmacology"])}
                title="Recommended GPAT & Standard Reference Books"
                subtitle="Direct Amazon India links for high-weightage GPAT subjects and solved-paper guides."
            />

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-3">
                    How should you practise for GPAT?
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-[1.65] mb-4">
                    Use your mock test results to adjust your study plan:
                </p>
                <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1E3A8A] mb-1">
                            1. Track the cost of wrong answers
                        </h3>
                        <p className="font-sans text-[14px] text-[#1E293B] leading-[1.65]">
                            Under +4 / −1 scoring, four wrong answers cancel one correct answer. Mark uncertain answers during practice, then check which errors came from guessing and which came from gaps in your notes.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            2. You do not need to master 100% of the syllabus
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Pharmaceutics, Pharmaceutical Chemistry and Pharmacology, including allied subjects, accounted for 416 of 500 marks (83.2%) in the 2026 blueprint. Reserve time for the other 84 marks too.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            3. Previous-year papers repeat concepts, not exact lines
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Expect the same core ideas in new wording: Beer-Lambert calculations, HLB values, tablet defects, SAR basics, alkaloid/glycoside tests, and shelf-life formulas show up consistently.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            4. Practice 3-hour screen stamina before exam day
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Try a timed practice paper in one sitting. Compare your accuracy in the first and last sections to see whether you need to adjust your pace.
                        </p>
                    </div>
                </div>
            </section>

            <section className="mb-10 rounded-[16px] border border-[#99F6E4] bg-[#F0FDFA] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    More revision notes on PharmaCode
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                    For short revision tables before solving previous-year papers, read our{" "}
                    <Link href="/blog/gpat-pharmacology-quick-revision-notes/" className="font-semibold text-[#0F766E] hover:underline">
                        30-Page GPAT Pharmacology Quick Revision Notes
                    </Link>{" "}
                    and our{" "}
                    <Link href="/blog/uv-visible-ir-spectroscopy-practical-manual/" className="font-semibold text-[#4338CA] hover:underline">
                        UV-Visible-IR Spectroscopy Manual
                    </Link>{" "}
                    for Beer-Lambert numericals and Woodward-Fieser rules.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-4">
                    Frequently asked questions
                </h2>
                <div className="space-y-3">
                    {FAQS.map((f) => (
                        <div key={f.q} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1.5">{f.q}</h3>
                            <p className="faq-answer font-sans text-[14px] text-[#475569] leading-[1.65]">{f.a}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} aria-hidden="true" /> Official references
                </h3>
                <ul className="space-y-1.5 text-[13px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">National Board of Examinations in Medical Sciences (NBEMS):</cite>{" "}
                        <a href="https://natboard.edu.in/" target="_blank" rel="noopener noreferrer" className="text-[#4338CA] hover:underline">
                            NBEMS portal — select GPAT and the relevant exam year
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

            <PlayStoreBanner campaign="gpat-2027-syllabus-subject-wise-weightage-books_banner" />
        </article>
    );
}
