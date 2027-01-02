import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";

const PAGE_PATH = "/blog/pci-bpharm-passing-marks-75-25-exam-rules/";
const PCI_PDF_URL =
    "https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf";

export const metadata: Metadata = {
    title: "B.Pharm Passing Marks Out of 75, 100 & 50 (PCI Rules)",
    description:
        "Exact PCI passing marks out of 75 (37.5), 100 (50), and 50 (25) — compare 2026 NEP 40+60 vs old 75+25, attendance slabs, sessional retake & backlog table.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "PCI B.Pharm passing marks",
        "B.Pharm 2026 NEP 2020 exam rules",
        "B.Pharm 40 60 pattern PCI",
        "B.Pharm passing marks out of 75",
        "B.Pharm 75 25 passing marks rule",
        "B.Pharm internal external passing marks",
        "B.Pharm CGPA to percentage PCI 2026",
        "B.Pharm backlog progression rule PCI",
        "PCI B.Pharm attendance marks table",
        "B.Pharm 193 credits syllabus 2026",
    ],
    ...buildSocialMetadata({
        title: "B.Pharm Passing Marks Out of 75, 100 & 50 (PCI Rules) | PharmaCode",
        description:
            "Exact PCI passing marks out of 75 (37.5), 100 (50), and 50 (25). Compare 2026 NEP 40+60 vs old 75+25, attendance slabs & backlog table.",
        path: PAGE_PATH,
        imageAlt: "PCI B.Pharm Passing Marks and Exam Rules 2026 NEP 2020 vs 75+25 Pattern",
        type: "article",
    }),
};

const NEW_CREDIT_MARKS = [
    {
        credits: "4-Credit Theory (big subject)",
        maxMarks: "100",
        internal: "40",
        external: "60 (3 hr paper)",
        passMark: "50 / 100",
    },
    {
        credits: "3-Credit Theory (medium subject)",
        maxMarks: "75",
        internal: "30",
        external: "45 (2 hr paper)",
        passMark: "37.5 / 75",
    },
    {
        credits: "1 or 2-Credit Theory (small subject)",
        maxMarks: "50",
        internal: "20",
        external: "30 (1.5 hr paper)",
        passMark: "25 / 50",
    },
    {
        credits: "1 or 2-Credit Practical (lab)",
        maxMarks: "50",
        internal: "20",
        external: "30 (3 or 4 hr lab)",
        passMark: "25 / 50",
    },
    {
        credits: "Internship (BP411I / BP612I)",
        maxMarks: "100",
        internal: "75 (report + cert.)",
        external: "25 (presentation)",
        passMark: "50 / 100",
    },
    {
        credits: "Research Project (BP710RP / BP810RP)",
        maxMarks: "150",
        internal: "60 (project book)",
        external: "90 (presentation)",
        passMark: "75 / 150",
    },
];

const INTERNAL_BREAKDOWN = [
    {
        course: "4-Credit Theory (100 marks)",
        attendance: "10",
        activities: "10",
        sessional: "20 (avg of 2 tests)",
        total: "40",
    },
    {
        course: "3-Credit Theory (75 marks)",
        attendance: "7.5",
        activities: "7.5",
        sessional: "15 (avg of 2 tests)",
        total: "30",
    },
    {
        course: "1 or 2-Credit Theory (50 marks)",
        attendance: "5",
        activities: "5",
        sessional: "10 (avg of 2 tests)",
        total: "20",
    },
    {
        course: "1 or 2-Credit Practical (50 marks)",
        attendance: "5",
        activities: "5 (file + viva)",
        sessional: "10 (avg of 2 tests)",
        total: "20",
    },
];

const ATTENDANCE_SLABS = [
    { slab: "90% to 100%", c4: "4", c3: "3.5", c21: "2", prac: "2" },
    { slab: "85% to 89%", c4: "3", c3: "2.5", c21: "1.5", prac: "1.5" },
    { slab: "75% to 84%", c4: "2", c3: "1.5", c21: "1", prac: "1" },
    { slab: "Below 75%", c4: "0 (barred)", c3: "0 (barred)", c21: "0 (barred)", prac: "0 (barred)" },
];

const PASS_EXAMPLES = [
    {
        caseName: "New 2026 (4-credit): 28 college + 24 final exam",
        total: "52 / 100",
        status: "PASS",
        reason: "28 + 24 = 52. You crossed 50, so you pass.",
    },
    {
        caseName: "New 2026 (3-credit): 22 college + 14 final exam",
        total: "36 / 75",
        status: "BACKLOG",
        reason: "You needed 37.5 to pass. Short by 1.5 marks; next time give only the 45-mark final exam.",
    },
    {
        caseName: "New 2026 (2-credit): 14 college + 12 final exam",
        total: "26 / 50",
        status: "PASS",
        reason: "14 + 12 = 26. You crossed 25, so you pass.",
    },
    {
        caseName: "Old 2014 (Theory): 20 college + 32 final exam",
        total: "52 / 100",
        status: "PASS",
        reason: "20 + 32 = 52. Above 50, so you pass.",
    },
    {
        caseName: "Old 2014 (Theory): 18 college + 28 final exam",
        total: "46 / 100",
        status: "BACKLOG",
        reason: "46 is below 50. Your 18 college marks stay saved; rewrite only the 75-mark final exam.",
    },
    {
        caseName: "Practical (new or old): 14 college + 15 final exam",
        total: "29 / 50",
        status: "PASS",
        reason: "14 + 15 = 29. Above 25 out of 50, so you pass.",
    },
];

const SEMESTER_CREDITS = [
    { sem: "Semester I", credits: "21", note: "Adds Python (BP101T) & Healthcare Psychology" },
    { sem: "Semester II", credits: "26", note: "Adds Biostatistics & Data Analytics + SEC1–3 electives" },
    { sem: "Semester III", credits: "25", note: "Adds Machine Learning (BP301T) + AEC1–3 electives" },
    { sem: "Semester IV", credits: "23", note: "Includes mandatory Internship (BP411I, 4 credits)" },
    { sem: "Semester V", credits: "22", note: "Core subjects + Innovation and Startup Ecosystem" },
    { sem: "Semester VI", credits: "26", note: "AI in Pharma, AEC, SEC, VAC + Internship (BP612I)" },
    { sem: "Semester VII", credits: "26", note: "AI in Clinical, PV, RA + Research Project (6 credits)" },
    { sem: "Semester VIII", credits: "24", note: "AI Ethics, NDDS, electives + Research Project (6 credits)" },
];

const GRADES = [
    { range: "90.00 – 100%", letter: "O", gp: "10", label: "Outstanding" },
    { range: "80.00 – 89.99%", letter: "A", gp: "9", label: "Excellent" },
    { range: "70.00 – 79.99%", letter: "B", gp: "8", label: "Good" },
    { range: "60.00 – 69.99%", letter: "C", gp: "7", label: "Fair" },
    { range: "50.00 – 59.99%", letter: "D", gp: "6", label: "Average" },
    { range: "Below 50%", letter: "F", gp: "0", label: "Fail" },
    { range: "Absent / Form not filled", letter: "AB", gp: "0", label: "Fail" },
];

const SESSIONAL_PATTERN = [
    {
        section: "Part I: MCQs / One-line (all compulsory)",
        c4: "4×1 or 2×2 = 4 marks",
        c3: "2×1 = 2 marks",
        c21: "2×1 = 2 marks",
    },
    {
        section: "Part II: Short Answers",
        c4: "2 of 3 × 3 = 6 marks",
        c3: "2 of 3 × 3 = 6 marks",
        c21: "1 of 2 × 3 = 3 marks",
    },
    {
        section: "Part III: Long Answers",
        c4: "1 of 2 × 10 = 10 marks",
        c3: "1 of 2 × 7 = 7 marks",
        c21: "1 of 2 × 5 = 5 marks",
    },
    {
        section: "Total Marks & Time",
        c4: "20 marks / 1 hour",
        c3: "15 marks / 1 hour",
        c21: "10 marks / 1 hour",
    },
];

const END_SEM_PATTERN = [
    {
        section: "Part I: MCQs / One-line (all compulsory)",
        c4: "20×1 or 10×2 = 20 marks",
        c3: "10×1 = 10 marks",
        c21: "10×1 = 10 marks",
    },
    {
        section: "Part II: Short Answers (do any 5 of 7)",
        c4: "5×4 = 20 marks",
        c3: "5×4 = 20 marks",
        c21: "5×2 = 10 marks",
    },
    {
        section: "Part III: Long Answers (do any 2 of 3)",
        c4: "2×10 = 20 marks",
        c3: "2×7.5 = 15 marks",
        c21: "2×5 = 10 marks",
    },
    {
        section: "Total Marks & Time",
        c4: "60 marks / 3 hours",
        c3: "45 marks / 2 hours",
        c21: "30 marks / 1.5 hours",
    },
];

const BACKLOG_RULES = [
    {
        title: "You can move to the next semester with a backlog — except Semester VIII",
        body: "If you fail a subject in Semester I to VI, you still move forward to the next semester. However, before you can write the Semester VIII final exam, every single subject from Semester I to VII must be passed (Semester III to VII for D.Pharm lateral entry students).",
    },
    {
        title: "Your college marks stay safe if you fail",
        body: "You never have to redo assignments or sessionals for a failed subject. Your internal marks carry forward automatically, and you only rewrite the final university exam.",
    },
    {
        title: "One chance to improve a bad sessional test",
        body: "If one sessional exam goes badly, PCI allows one retake within that same semester. This retake only changes your sessional test score, not your attendance or assignment marks.",
    },
    {
        title: "Supplementary (back) exams within 2 months",
        body: "Universities should complete supplementary exams within 2 months of declaring regular results. Normally, odd semesters (I, III, V, VII) have exams in November/December and even semesters (II, IV, VI, VIII) in May/June.",
    },
    {
        title: "Grace marks depend on your university",
        body: "PCI allows grace marks so students who are short by just 1–5 marks do not lose a whole year. The exact number of grace marks is decided by your own university's rulebook.",
    },
    {
        title: "Maximum time to finish is 8 years",
        body: "You get double the course length to finish B.Pharm: 8 years for regular students and 6 years for D.Pharm lateral entry. If you take a study gap longer than 2 years, you cannot rejoin.",
    },
    {
        title: "One backlog means no university rank or medal",
        body: "Even if you clear a backlog later, failing any subject once makes you ineligible for university ranks and gold medals. You also have to finish the degree in the normal 4 years to qualify for a rank.",
    },
];

const FAQS = [
    {
        q: "Did PCI replace the old 75 + 25 B.Pharm exam pattern in 2026?",
        a: "Yes. In the official B.Pharm Syllabus 2026 (NEP 2020), planned from the 2026–27 academic year, PCI changed the split to 40% college (internal) and 60% final university exam (external). Big 4-credit subjects are 40+60 (100 marks), 3-credit subjects are 30+45 (75 marks), and 1- or 2-credit subjects are 20+30 (50 marks). Students who joined before 2026–27 stay on the old 75+25 theory and 35+15 practical pattern.",
    },
    {
        q: "What is the minimum passing mark in B.Pharm under PCI rules?",
        a: "You need at least 50% total marks in each subject, counting college marks and final exam marks together. That works out to 50 out of 100 for a 100-mark subject, 37.5 out of 75 for a 75-mark subject, and 25 out of 50 for a 50-mark theory or practical subject.",
    },
    {
        q: "Can I improve my college sessional marks if I scored low?",
        a: "Yes, once in that semester. Under the 2026 NEP rules, you can retake the sessional test one time within the same semester to improve your score. Your attendance, quiz, and assignment marks do not change.",
    },
    {
        q: "What happens if I fail one subject? Do I lose my internal marks?",
        a: "No. Your internal (college) marks stay saved. When you give the back paper, you only write the final university exam again. You can also move to the next semester with a backlog, but you must clear all subjects from Semester I to VII before sitting for the Semester VIII final exam.",
    },
    {
        q: "How do I convert B.Pharm CGPA to percentage?",
        a: "Multiply your CGPA by 10. Under the 2026 PCI rules, 10.0 is the uniform conversion factor. For example, a 7.65 CGPA means 76.5%. Your marksheet must show both your actual marks and your SGPA/CGPA, and your credits are also saved online in ABC (Academic Bank of Credits) and NAD.",
    },
    {
        q: "Can I still get a university rank if I clear a backlog later?",
        a: "No. If you fail even one subject during your B.Pharm, you are not eligible for university ranks or medals. To get a rank, you must pass every subject on the first try and finish the degree in the normal 4 years.",
    },
    {
        q: "How many total credits do I need to get the B.Pharm degree?",
        a: "Under the 2026 NEP 2020 syllabus, you need 193 credits across 8 semesters. Regular students get up to 8 years to finish. D.Pharm students who join in Semester III (lateral entry) get 41 credits for their diploma plus 6 credits from four extra bridge subjects (47 total).",
    },
    {
        q: "When are supplementary (back) exams held?",
        a: "Under the 2026 rules, universities should complete supplementary exams within 2 months after regular results come out. Normally, odd semester exams (I, III, V, VII) happen around November–December, and even semester exams (II, IV, VI, VIII) happen around May–June.",
    },
];

const PROSE = "font-sans text-[15px] text-[#334155] leading-[1.75] text-justify hyphens-auto";

export default function PciPassingMarksPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "PCI B.Pharm Passing Marks & Exam Rules", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "B.Pharm Passing Marks: 50% Rule (75+25 vs 40+60)",
                    description:
                        "Need 50% total to pass B.Pharm (37.5/75, 50/100, 25/50). Official PCI 2026 NEP 40+60 vs old 75+25 rules, attendance slabs, and backlog examples.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-31",
                    reviewedBy: "PharmaCode Academic Editorial Board",
                    citations: [PCI_PDF_URL, "https://www.pci.nic.in/"],
                    about: [
                        "Pharmacy Council of India",
                        "Bachelor of Pharmacy",
                        "National Education Policy 2020",
                        "B.Pharm Passing Marks",
                        "CGPA to Percentage Conversion",
                    ],
                    keywords: [
                        "PCI B.Pharm passing marks",
                        "B.Pharm 2026 NEP 2020 exam rules",
                        "B.Pharm 40 60 pattern",
                        "B.Pharm 75 25 passing marks",
                        "B.Pharm CGPA to percentage PCI",
                    ],
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd
                data={webPageSpeakableSchema(
                    PAGE_PATH,
                    ["h1", ".article-summary", ".answer-block"],
                    "2026-12-17T00:00:00+05:30",
                    "2026-12-31T00:00:00+05:30"
                )}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            {/* HEADER */}
            <header className="mt-5 mb-8 pb-6 border-b border-[#E2E8F0]">
                <p className="font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-[#4C6EF5] mb-2.5 text-left">
                    PCI Regulation Guide · Updated Dec 2026
                </p>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-[1.2] tracking-[-0.015em] mb-4 text-left">
                    PCI B.Pharm Passing Marks &amp; Exam Rules: 2026 NEP (40+60) vs Old (75+25)
                </h1>
                <p className={`article-summary ${PROSE} text-[#475569] mb-4`}>
                    Before every semester exam, seniors and WhatsApp groups share ten different numbers for passing marks. One says 30 out of 75, another says 35, and now the new 2026 NEP 2020 syllabus has changed the whole marks split too. This guide explains every single PCI rule in plain English, with simple examples you can check in two seconds.
                </p>
                <p className="font-sans text-[12.5px] text-[#6B7FA3] text-left leading-relaxed">
                    Published Dec 17, 2026 · Updated Dec 31, 2026 · Source: Official PCI B.Pharm Syllabus 2026 (NEP 2020) PDF · By PharmaCode Editorial Team
                </p>

                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#F1F5F9]">
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Pass Requirement</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">50% Total</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">New 2026 NEP Split</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">40 + 60</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Old 2014 Theory</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">25 + 75</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Total NEP Credits</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">193</dd>
                    </div>
                </dl>
            </header>

            {/* QUICK SUMMARY */}
            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-3 text-left">
                    Quick summary (read this first)
                </h2>
                <ul className="space-y-2 font-sans text-[14.5px] text-[#334155] leading-[1.68] list-disc pl-5">
                    <li className="text-justify hyphens-auto">
                        <strong>Minimum pass mark:</strong> 50% total in each subject (college marks + final exam marks combined).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>New 2026 NEP batch:</strong> 40% college + 60% final exam (for example, 40 + 60 = 100 marks for big 4-credit subjects).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Old batch (before 2026–27):</strong> 25% college + 75% final exam for theory, and 15 + 35 for practicals.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Attendance rule:</strong> At least 75% attendance separately in every theory class and every practical lab.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>If you fail a subject:</strong> Your college marks stay safe; you only retake the final exam.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Semester VIII rule:</strong> You can progress with backlogs, but you must clear every subject from Semester I to VII before sitting for Semester VIII final exams.
                    </li>
                </ul>
            </section>

            {/* 1. PASSING MARKS */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    What is the minimum passing mark in B.Pharm under PCI rules?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#1E293B] leading-[1.72] text-justify hyphens-auto border-l-[3px] border-[#1A2B6B] pl-4 py-1 mb-3.5">
                    To pass any B.Pharm subject under PCI rules, you must get at least 50% marks when your internal (college) marks and external (final university exam) marks are added together. For a 100-mark subject you need 50, for a 75-mark subject you need 37.5, and for a 50-mark subject you need 25.
                </p>
                <p className={PROSE}>
                    Theory and practical are always counted separately. Scoring 45 out of 50 in a lab practical will not help you pass a theory paper where you scored 45 out of 100.
                </p>
            </section>

            {/* 2. OLD VS NEW */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Which marks pattern applies to you: 40+60 or 75+25?
                </h2>
                <p className={`${PROSE} mb-4`}>
                    In 2026, PCI released a new B.Pharm syllabus based on NEP 2020. It is planned to start from the <strong>2026–27 academic year</strong> once officially notified by PCI and adopted by your university.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                        <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#6B7FA3] mb-1 text-left">
                            Old Pattern · 2014 Rules
                        </p>
                        <h3 className="font-display text-[17px] font-extrabold text-[#1A2B6B] mb-1.5 text-left">
                            25 College + 75 Final Exam
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65] text-justify hyphens-auto mb-2.5">
                            For students admitted before 2026–27 (current 2nd, 3rd, and 4th year seniors).
                        </p>
                        <ul className="space-y-1 font-sans text-[14px] text-[#334155] list-disc pl-5 text-left">
                            <li>Theory: <strong>25 + 75 = 100</strong> (need 50)</li>
                            <li>Practical: <strong>15 + 35 = 50</strong> (need 25)</li>
                        </ul>
                    </div>
                    <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFF] p-5">
                        <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#4C6EF5] mb-1 text-left">
                            New Pattern · 2026 NEP 2020
                        </p>
                        <h3 className="font-display text-[17px] font-extrabold text-[#1A2B6B] mb-1.5 text-left">
                            40% College + 60% Final Exam
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65] text-justify hyphens-auto mb-2.5">
                            For new batches under the 2026 NEP 2020 syllabus. Marks scale by subject credits.
                        </p>
                        <ul className="space-y-1 font-sans text-[14px] text-[#334155] list-disc pl-5 text-left">
                            <li>Big (4 credits): <strong>40 + 60 = 100</strong> (need 50)</li>
                            <li>Medium (3 credits): <strong>30 + 45 = 75</strong> (need 37.5)</li>
                            <li>Small (1–2 credits): <strong>20 + 30 = 50</strong> (need 25)</li>
                        </ul>
                    </div>
                </div>

                <p className={`${PROSE} mb-3`}>
                    Full marks distribution for the 2026 NEP 2020 syllabus, including internships and final-year research projects:
                </p>

                {/* Mobile Cards (no slider) */}
                <div className="sm:hidden space-y-2.5">
                    {NEW_CREDIT_MARKS.map((row) => (
                        <div key={row.credits} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <div className="flex items-start justify-between gap-2 mb-2.5">
                                <div className="font-display text-[14.5px] font-bold text-[#1A2B6B] leading-snug">
                                    {row.credits}
                                </div>
                                <span className="shrink-0 font-mono text-[12px] font-bold text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded">
                                    Pass: {row.passMark}
                                </span>
                            </div>
                            <dl className="grid grid-cols-3 gap-2 text-[12.5px] border-t border-[#F1F5F9] pt-2.5">
                                <div>
                                    <dt className="text-[#6B7FA3]">Total</dt>
                                    <dd className="font-mono font-semibold text-[#1A2B6B]">{row.maxMarks}</dd>
                                </div>
                                <div>
                                    <dt className="text-[#6B7FA3]">College</dt>
                                    <dd className="font-mono text-[#334155]">{row.internal}</dd>
                                </div>
                                <div>
                                    <dt className="text-[#6B7FA3]">Final Exam</dt>
                                    <dd className="font-mono text-[#334155]">{row.external}</dd>
                                </div>
                            </dl>
                        </div>
                    ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white">
                    <table className="w-full text-left border-collapse text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3.5">Subject Type (2026 NEP)</th>
                                <th className="p-3.5">Total</th>
                                <th className="p-3.5">College (40%)</th>
                                <th className="p-3.5">Final Exam (60%)</th>
                                <th className="p-3.5">Pass Mark</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {NEW_CREDIT_MARKS.map((row) => (
                                <tr key={row.credits}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.credits}</td>
                                    <td className="p-3.5 font-mono">{row.maxMarks}</td>
                                    <td className="p-3.5 font-mono">{row.internal}</td>
                                    <td className="p-3.5 font-mono">{row.external}</td>
                                    <td className="p-3.5 font-mono font-semibold text-[#059669]">{row.passMark}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Section 10.3, Table X(a–h), Section 21, and Section 22, PCI 2026 PDF.
                </p>
            </section>

            {/* 3. EXAMPLES */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Easy pass vs backlog examples (check your own score)
                </h2>
                <p className={`${PROSE} mb-4`}>
                    Add your college marks and your final exam marks together. If the total reaches 50%, you pass.
                </p>

                {/* Mobile Cards */}
                <div className="sm:hidden space-y-2.5">
                    {PASS_EXAMPLES.map((row) => (
                        <div key={row.caseName} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <div className="flex items-start justify-between gap-2 mb-1.5">
                                <div className="font-display text-[14px] font-bold text-[#1A2B6B] leading-snug">
                                    {row.caseName}
                                </div>
                                <span
                                    className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded ${
                                        row.status === "PASS"
                                            ? "bg-[#ECFDF5] text-[#047857]"
                                            : "bg-[#FEF2F2] text-[#B91C1C]"
                                    }`}
                                >
                                    {row.status}
                                </span>
                            </div>
                            <div className="font-mono text-[13px] font-semibold text-[#1A2B6B] mb-1">
                                Total: {row.total}
                            </div>
                            <p className="font-sans text-[13.5px] text-[#475569] leading-[1.55] text-justify hyphens-auto">
                                {row.reason}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white">
                    <table className="w-full text-left border-collapse text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3.5">Example Score</th>
                                <th className="p-3.5 whitespace-nowrap">Total</th>
                                <th className="p-3.5 whitespace-nowrap">Result</th>
                                <th className="p-3.5">Explanation</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {PASS_EXAMPLES.map((row) => (
                                <tr key={row.caseName}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.caseName}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.total}</td>
                                    <td className="p-3.5 whitespace-nowrap">
                                        <span
                                            className={`inline-block text-[11.5px] font-bold px-2 py-0.5 rounded ${
                                                row.status === "PASS"
                                                    ? "bg-[#ECFDF5] text-[#047857]"
                                                    : "bg-[#FEF2F2] text-[#B91C1C]"
                                            }`}
                                        >
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="p-3.5 leading-relaxed">{row.reason}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className={`${PROSE} mt-3.5 text-[14px] text-[#475569]`}>
                    <strong>Note on university rules:</strong> PCI&apos;s own rule checks only the 50% combined total and does not list a separate minimum score for the final exam paper. Still, a few state universities add their own extra rule (such as at least 30% or 40% in the final exam alone). Check your university&apos;s exam notice once before exams.
                </p>
            </section>

            {/* 4. INTERNAL ASSESSMENT & ATTENDANCE */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Where do your college (internal) marks come from in 2026?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#1E293B] leading-[1.72] text-justify hyphens-auto border-l-[3px] border-[#1A2B6B] pl-4 py-1 mb-4">
                    In the 2026 NEP 2020 syllabus, college marks are 40% of your final result. Half of those marks come from two sessional tests, and the other half come from attendance, talking/participating in class, and three small class activities (or lab files and viva for practicals).
                </p>

                {/* Mobile Cards */}
                <div className="sm:hidden space-y-2.5 mb-4">
                    {INTERNAL_BREAKDOWN.map((row) => (
                        <div key={row.course} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <div className="flex items-start justify-between gap-2 mb-2.5">
                                <div className="font-display text-[14px] font-bold text-[#1A2B6B]">{row.course}</div>
                                <span className="shrink-0 font-mono text-[12px] font-bold text-[#1A2B6B] bg-[#F1F5F9] px-2 py-0.5 rounded">
                                    Total: {row.total}
                                </span>
                            </div>
                            <dl className="grid grid-cols-3 gap-2 text-[12.5px] border-t border-[#F1F5F9] pt-2.5">
                                <div>
                                    <dt className="text-[#6B7FA3]">Attendance</dt>
                                    <dd className="font-mono text-[#334155]">{row.attendance}</dd>
                                </div>
                                <div>
                                    <dt className="text-[#6B7FA3]">Activities</dt>
                                    <dd className="font-mono text-[#334155]">{row.activities}</dd>
                                </div>
                                <div>
                                    <dt className="text-[#6B7FA3]">Sessionals</dt>
                                    <dd className="font-mono text-[#334155]">{row.sessional}</dd>
                                </div>
                            </dl>
                        </div>
                    ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white mb-4">
                    <table className="w-full text-left border-collapse text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3.5">Subject</th>
                                <th className="p-3.5">Attendance + Interaction</th>
                                <th className="p-3.5">3 Class Activities*</th>
                                <th className="p-3.5">2 Sessional Tests</th>
                                <th className="p-3.5">Total</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {INTERNAL_BREAKDOWN.map((row) => (
                                <tr key={row.course}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.course}</td>
                                    <td className="p-3.5 font-mono">{row.attendance}</td>
                                    <td className="p-3.5 font-mono">{row.activities}</td>
                                    <td className="p-3.5 font-mono">{row.sessional}</td>
                                    <td className="p-3.5 font-mono font-semibold text-[#1A2B6B]">{row.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className={`${PROSE} text-[14px] text-[#475569] mb-6`}>
                    *Teachers take the average of any <strong>three</strong> of these: quiz, assignment, open-book test, field work, group discussion, or seminar. For labs, those marks come from your practical record file and regular viva.
                </p>

                <h3 className="font-display text-[17.5px] font-bold text-[#1A2B6B] mb-2 text-left">
                    How many marks do you get for attendance?
                </h3>
                <p className={`${PROSE} text-[14.5px] mb-3`}>
                    You need at least <strong>75% attendance in every subject</strong>, counted separately for theory and practical. Falling below 75% gives 0 attendance marks and bars you from sitting for that exam.
                </p>

                {/* Mobile Cards */}
                <div className="sm:hidden space-y-2">
                    {ATTENDANCE_SLABS.map((row) => (
                        <div key={row.slab} className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                            <div className="font-display text-[14px] font-bold text-[#1A2B6B] mb-2">
                                {row.slab}
                            </div>
                            <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12.5px]">
                                <div className="flex justify-between">
                                    <dt className="text-[#6B7FA3]">4-Credit:</dt>
                                    <dd className="font-mono text-[#334155]">{row.c4}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-[#6B7FA3]">3-Credit:</dt>
                                    <dd className="font-mono text-[#334155]">{row.c3}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-[#6B7FA3]">1/2-Credit:</dt>
                                    <dd className="font-mono text-[#334155]">{row.c21}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-[#6B7FA3]">Practical:</dt>
                                    <dd className="font-mono text-[#334155]">{row.prac}</dd>
                                </div>
                            </dl>
                        </div>
                    ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white">
                    <table className="w-full text-left border-collapse text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3.5">Attendance %</th>
                                <th className="p-3.5">4-Credit Theory</th>
                                <th className="p-3.5">3-Credit Theory</th>
                                <th className="p-3.5">1/2-Credit Theory</th>
                                <th className="p-3.5">Practical</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {ATTENDANCE_SLABS.map((row) => (
                                <tr key={row.slab}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.slab}</td>
                                    <td className="p-3.5 font-mono">{row.c4}</td>
                                    <td className="p-3.5 font-mono">{row.c3}</td>
                                    <td className="p-3.5 font-mono">{row.c21}</td>
                                    <td className="p-3.5 font-mono">{row.prac}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Section 6, Table XI, and Table XII, PCI 2026 PDF.
                </p>
            </section>

            {/* 5. QUESTION PAPER PATTERN */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    What does the question paper look like in the 2026 syllabus?
                </h2>
                <p className={`${PROSE} mb-4`}>
                    Every theory paper has three parts: MCQs (all compulsory), short answers (with choices), and long answers (with choices).
                </p>

                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2.5 text-left">
                    Final (End-Semester) Theory Paper
                </h3>
                <div className="sm:hidden space-y-2.5 mb-5">
                    {END_SEM_PATTERN.map((row) => (
                        <div key={row.section} className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                            <div className="font-display text-[14px] font-bold text-[#1A2B6B] mb-2">{row.section}</div>
                            <dl className="space-y-1 text-[13px]">
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#6B7FA3]">4-Credit:</dt>
                                    <dd className="font-mono text-[#334155] text-right">{row.c4}</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#6B7FA3]">3-Credit:</dt>
                                    <dd className="font-mono text-[#334155] text-right">{row.c3}</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#6B7FA3]">1 or 2-Credit:</dt>
                                    <dd className="font-mono text-[#334155] text-right">{row.c21}</dd>
                                </div>
                            </dl>
                        </div>
                    ))}
                </div>
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white mb-5">
                    <table className="w-full text-left border-collapse text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3.5">Paper Part</th>
                                <th className="p-3.5">4-Credit</th>
                                <th className="p-3.5">3-Credit</th>
                                <th className="p-3.5">1 or 2-Credit</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {END_SEM_PATTERN.map((row, idx) => (
                                <tr key={row.section} className={idx === END_SEM_PATTERN.length - 1 ? "bg-[#F8FAFC] font-semibold" : ""}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.section}</td>
                                    <td className="p-3.5 font-mono">{row.c4}</td>
                                    <td className="p-3.5 font-mono">{row.c3}</td>
                                    <td className="p-3.5 font-mono">{row.c21}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2.5 text-left">
                    College Sessional Theory Paper (always 1 hour)
                </h3>
                <div className="sm:hidden space-y-2.5 mb-5">
                    {SESSIONAL_PATTERN.map((row) => (
                        <div key={row.section} className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                            <div className="font-display text-[14px] font-bold text-[#1A2B6B] mb-2">{row.section}</div>
                            <dl className="space-y-1 text-[13px]">
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#6B7FA3]">4-Credit:</dt>
                                    <dd className="font-mono text-[#334155] text-right">{row.c4}</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#6B7FA3]">3-Credit:</dt>
                                    <dd className="font-mono text-[#334155] text-right">{row.c3}</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#6B7FA3]">1 or 2-Credit:</dt>
                                    <dd className="font-mono text-[#334155] text-right">{row.c21}</dd>
                                </div>
                            </dl>
                        </div>
                    ))}
                </div>
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white mb-5">
                    <table className="w-full text-left border-collapse text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3.5">Paper Part</th>
                                <th className="p-3.5">4-Credit</th>
                                <th className="p-3.5">3-Credit</th>
                                <th className="p-3.5">1 or 2-Credit</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {SESSIONAL_PATTERN.map((row, idx) => (
                                <tr key={row.section} className={idx === SESSIONAL_PATTERN.length - 1 ? "bg-[#F8FAFC] font-semibold" : ""}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.section}</td>
                                    <td className="p-3.5 font-mono">{row.c4}</td>
                                    <td className="p-3.5 font-mono">{row.c3}</td>
                                    <td className="p-3.5 font-mono">{row.c21}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
                    <p className="font-display text-[14.5px] font-bold text-[#1A2B6B] mb-2 text-left">
                        Practical (lab) exam marks split
                    </p>
                    <ul className="space-y-1.5 font-sans text-[14px] text-[#334155] leading-[1.65] list-disc pl-5">
                        <li className="text-justify hyphens-auto">
                            <strong>Sessional lab (10 marks):</strong> Synopsis 2 + Major experiment 4 + Minor experiment 2 + Viva 2.
                        </li>
                        <li className="text-justify hyphens-auto">
                            <strong>Final university lab (30 marks):</strong> Synopsis 7.5 + Major experiment 10 + Minor experiment 5 + Viva 7.5.
                        </li>
                        <li className="text-justify hyphens-auto">
                            <strong>Lab exam duration:</strong> 4 hours if the lab runs 4 hours/week; 3 hours if it runs less than 4 hours/week.
                        </li>
                    </ul>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Tables XIII, XIV, XV, and XVI, PCI 2026 PDF.
                </p>
            </section>

            {/* 6. BACKLOG & PROMOTION RULES */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Backlog, promotion, and re-exam rules (in plain words)
                </h2>
                <p className={`${PROSE} mb-4`}>
                    These are the seven rules that matter most if you miss a test or fail a paper:
                </p>
                <ol className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] list-decimal pl-5">
                    {BACKLOG_RULES.map((rule) => (
                        <li key={rule.title} className="py-4 pl-1.5 marker:font-display marker:font-bold marker:text-[#1A2B6B]">
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1 text-left leading-snug">
                                {rule.title}
                            </h3>
                            <p className="font-sans text-[14.5px] text-[#475569] leading-[1.68] text-justify hyphens-auto">
                                {rule.body}
                            </p>
                        </li>
                    ))}
                </ol>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2.5 text-left">
                    Reference: Sections 12.2, 13, 14, 15, 16, 24, 26, and 27, PCI 2026 PDF.
                </p>
            </section>

            {/* 7. GRADES & CGPA */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    How do grades, SGPA, CGPA, and percentage work?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#1E293B] leading-[1.72] text-justify hyphens-auto border-l-[3px] border-[#1A2B6B] pl-4 py-1 mb-4">
                    PCI uses a simple 10-point grading scale. Score 90% or more and you get grade O (10 points); score 50–59.99% and you get grade D (6 points). To turn your CGPA into a percentage, multiply by 10 (for example, 7.50 CGPA = 75%).
                </p>

                <div className="rounded-xl border border-[#E2E8F0] overflow-hidden bg-white mb-4">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3 sm:p-3.5">% Marks</th>
                                <th className="p-3 sm:p-3.5">Grade</th>
                                <th className="p-3 sm:p-3.5">Points</th>
                                <th className="p-3 sm:p-3.5">Meaning</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {GRADES.map((row) => (
                                <tr key={row.letter}>
                                    <td className="p-3 sm:p-3.5 font-mono">{row.range}</td>
                                    <td className="p-3 sm:p-3.5 font-bold text-[#1A2B6B]">{row.letter}</td>
                                    <td className="p-3 sm:p-3.5 font-mono">{row.gp}</td>
                                    <td className="p-3 sm:p-3.5">{row.label}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-2 font-sans text-[14px] text-[#334155] leading-[1.65]">
                    <p className="text-left">
                        <strong>Final degree class:</strong> Distinction (CGPA 7.50+) · First Class (6.00 – 7.49) · Second Class (5.00 – 5.99).
                    </p>
                    <p className="text-justify hyphens-auto">
                        SGPA is your average for one semester (including F and AB as 0). CGPA is your overall average across all 8 semesters, calculated to two decimal places. Marksheets must show both marks and CGPA, and credits are uploaded to <strong>ABC (Academic Bank of Credits)</strong> and <strong>NAD</strong>.
                    </p>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Sections 17, 18, 19, and 20, and Table XVII, PCI 2026 PDF.
                </p>
            </section>

            {/* 8. 193 CREDITS */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    New 2026 NEP 2020 syllabus: 193 credits at a glance
                </h2>
                <p className={`${PROSE} mb-3`}>
                    Every semester has at least <strong>90 teaching days</strong> with a break of at least <strong>7 days</strong> between semesters. Credits measure how many hours you study a subject each week: 1 hour of theory class/week = 1 credit, 2 hours of lab practical/week = 1 credit (a 0.5 fraction rounds down), and 30 hours of internship or research project = 1 credit.
                </p>

                <div className="rounded-xl border border-[#E2E8F0] overflow-hidden bg-white mb-5">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3 sm:p-3.5 whitespace-nowrap">Semester</th>
                                <th className="p-3 sm:p-3.5 whitespace-nowrap">Credits</th>
                                <th className="p-3 sm:p-3.5">Key Additions</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {SEMESTER_CREDITS.map((row) => (
                                <tr key={row.sem}>
                                    <td className="p-3 sm:p-3.5 font-medium text-[#1A2B6B] whitespace-nowrap">{row.sem}</td>
                                    <td className="p-3 sm:p-3.5 font-mono font-semibold whitespace-nowrap">{row.credits}</td>
                                    <td className="p-3 sm:p-3.5">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2 text-left">
                    Extra compulsory requirements besides written exams
                </h3>
                <ul className="space-y-2.5 font-sans text-[14.5px] text-[#334155] leading-[1.68] list-disc pl-5">
                    <li className="text-justify hyphens-auto">
                        <strong>Mandatory internship (240 hours total):</strong> Split across two semesters in a pharma company, hospital, community pharmacy, cosmetics, food, or medical devices unit. Each internship is 100 marks (75 report and certificate, 25 presentation).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Final-year research project (Sem VII &amp; VIII):</strong> Done in groups of up to 3 students with a bound report of at least 25 pages (3 copies). Out of 150 marks, 60 are for the report (same for the group) and 90 are for your individual presentation and Q&amp;A.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>One industrial or field visit every year:</strong> Your college must arrange a visit to a new API plant, formulation unit, testing lab, or NABH hospital each year without repeating the same place.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>D.Pharm lateral entry bridge subjects:</strong> Students joining directly in Semester III get 41 credits from D.Pharm plus 6 credits from four extra courses: Healthcare Psychology &amp; Communication Skills (theory + practical), Basics of Python Programming (Sem III), and Applied Biostatistics &amp; Data Analytics (Sem IV).
                    </li>
                </ul>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Sections 5, 7, 21, 22, and 23, and Table IX, PCI 2026 PDF.
                </p>
            </section>

            {/* 8. REALITY CHECKS */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Reality checks before you enter the exam hall
                </h2>
                <p className={`${PROSE} mb-4`}>
                    Most blog posts repeat the PCI rulebook word for word. Here is what actually trips students up during semester exams:
                </p>
                <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#92400E] mb-1">
                            1. Your university circular beats WhatsApp screenshots
                        </h3>
                        <p className="font-sans text-[14px] text-[#451A03] leading-[1.65]">
                            PCI sets the 50% combined minimum, but some state universities keep their own extra minimum for the final theory paper. Check your own university&apos;s exam notice before calculating your &ldquo;safe&rdquo; score.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            2. Internal marks act like insurance
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Scoring 32 out of 40 in college means you only need 18 out of 60 in the final paper to pass. Missing sessionals or dropping below 75% attendance puts almost all pressure on one exam day.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            3. A 4-credit theory paper moves your SGPA twice as much
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Putting equal study time into a 2-credit elective and a 4-credit core paper is a common mistake. A low grade in a 4-credit subject pulls your semester average down far more.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            4. Never skip the back-paper form while waiting for revaluation
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Revaluation results often arrive after supplementary exam registration closes. If you are short by 1–5 marks, apply for revaluation if you want, but watch the back-paper deadline so you do not lose a full semester cycle.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            5. Backlogs affect more than Semester VIII
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Even when your college promotes you, many campus placements and M.Pharm admission rounds ask for zero active backlogs at the time of application.
                        </p>
                    </div>
                </div>
            </section>

            {/* STUDY LINKS */}
            <section className="mb-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2 text-left">
                    Need unit-wise notes for your exams?
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-[1.68] text-justify hyphens-auto mb-4">
                    Browse syllabi across eight semesters, check which notes are available online, or start with our Semester 1 study guide.
                </p>
                <div className="flex flex-wrap gap-2.5">
                    <Link
                        href="/notes/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#1A2B6B] text-white font-display text-[13.5px] font-bold hover:bg-[#283E8E] transition-colors"
                    >
                        Notes and previews
                    </Link>
                    <Link
                        href="/syllabus/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] font-display text-[13.5px] font-bold hover:bg-[#F1F5F9] transition-colors"
                    >
                        8-Sem Syllabus
                    </Link>
                    <Link
                        href="/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] font-display text-[13.5px] font-bold hover:bg-[#F1F5F9] transition-colors"
                    >
                        D.Pharm Lateral Entry
                    </Link>
                    <Link
                        href="/tools/sgpa-calculator/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] font-display text-[13.5px] font-bold hover:bg-[#F1F5F9] transition-colors"
                    >
                        SGPA Calculator
                    </Link>
                    <Link
                        href="/blog/bpharm-mandatory-internship-240-hours-research-project-guide/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] font-display text-[13.5px] font-bold hover:bg-[#F1F5F9] transition-colors"
                    >
                        Internship &amp; Project Rules
                    </Link>
                </div>
            </section>

            {/* FAQ */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-4 text-left">
                    Frequently asked questions
                </h2>
                <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                    {FAQS.map((f) => (
                        <div key={f.q} className="py-4">
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5 text-left leading-snug">
                                {f.q}
                            </h3>
                            <p className="font-sans text-[14px] text-[#475569] leading-[1.68] text-justify hyphens-auto">
                                {f.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* OFFICIAL SOURCES */}
            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2">
                <h3 className="font-display text-[14.5px] font-bold text-[#1A2B6B] text-left">
                    Official References
                </h3>
                <p className="text-[13.5px] font-sans text-[#475569] text-left leading-relaxed">
                    <cite className="not-italic font-semibold text-[#1A2B6B]">Pharmacy Council of India (Primary PDF):</cite>{" "}
                    <a
                        href={PCI_PDF_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline"
                    >
                        B.Pharm Syllabus 2026 (NEP 2020) Official Regulation PDF (pci.gov.in)
                    </a>
                </p>
                <p className="text-[13.5px] font-sans text-[#475569] text-left leading-relaxed">
                    <cite className="not-italic font-semibold text-[#1A2B6B]">Pharmacy Council of India Portal:</cite>{" "}
                    <a
                        href="https://www.pci.nic.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline"
                    >
                        pci.nic.in — Bachelor of Pharmacy (B.Pharm) Course Regulations
                    </a>
                </p>
                <p className="text-[12.5px] font-sans text-[#6B7FA3] text-left leading-relaxed pt-1 border-t border-[#E2E8F0]">
                    <strong className="text-[#1A2B6B]">How to cite:</strong> PharmaCode, &ldquo;PCI B.Pharm Passing Marks &amp; Exam Rules: 2026 NEP (40+60) vs Old (75+25),&rdquo; verified against the 358-page PCI 2026 NEP 2020 PDF, {absUrl(PAGE_PATH)}
                </p>
            </section>

            <PlayStoreBanner campaign="pci-bpharm-passing-marks-75-25-exam-rules_banner" />
        </article>
    );
}
