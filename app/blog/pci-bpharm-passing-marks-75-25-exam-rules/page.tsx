import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import {
    BookOpen,
    FileText,
    CheckCircle2,
    ShieldCheck,
    Clock,
    Award,
    ArrowRight,
    AlertTriangle,
    HelpCircle,
    Sparkles,
    GraduationCap,
} from "lucide-react";

const PAGE_PATH = "/blog/pci-bpharm-passing-marks-75-25-exam-rules/";
const PCI_PDF_URL =
    "https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf";

export const metadata: Metadata = {
    title: "PCI B.Pharm Passing Marks & Exam Rules: 2026 NEP (40+60) vs Old (75+25)",
    description:
        "Simple, student-friendly guide to PCI B.Pharm passing marks and exam rules from the official 2026 NEP 2020 PDF. Covers the new 40+60 pattern, old 75+25 rule, 50% pass mark, attendance, sessional tests, backlog rules, and CGPA to percentage.",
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
        title: "PCI B.Pharm Passing Marks & Exam Rules: 2026 NEP (40+60) vs Old (75+25)",
        description:
            "Every PCI B.Pharm rule explained in plain English with easy examples: new 40+60 marks split, old 75+25 rule, attendance marks, paper format, grades, and backlog rules.",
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
    { slab: "90% to 100%", c4: "4 marks", c3: "3.5 marks", c21: "2 marks", prac: "2 marks", tone: "ok" },
    { slab: "85% to 89%", c4: "3 marks", c3: "2.5 marks", c21: "1.5 marks", prac: "1.5 marks", tone: "ok" },
    { slab: "75% to 84%", c4: "2 marks", c3: "1.5 marks", c21: "1 mark", prac: "1 mark", tone: "warn" },
    { slab: "Below 75%", c4: "0 (not allowed)", c3: "0 (not allowed)", c21: "0 (not allowed)", prac: "0 (not allowed)", tone: "fail" },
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
    { sem: "Semester I", credits: "21", color: "#4C6EF5", note: "Adds Python (BP101T) & Healthcare Psychology" },
    { sem: "Semester II", credits: "26", color: "#10B981", note: "Adds Biostatistics & Data Analytics + SEC1–3 electives" },
    { sem: "Semester III", credits: "25", color: "#F59E0B", note: "Adds Machine Learning (BP301T) + AEC1–3 electives" },
    { sem: "Semester IV", credits: "23", color: "#EC4899", note: "Includes mandatory Internship (BP411I, 4 credits)" },
    { sem: "Semester V", credits: "22", color: "#8B5CF6", note: "Core subjects + Innovation and Startup Ecosystem" },
    { sem: "Semester VI", credits: "26", color: "#06B6D4", note: "AI in Pharma, AEC, SEC, VAC + Internship (BP612I)" },
    { sem: "Semester VII", credits: "26", color: "#F97316", note: "AI in Clinical, PV, RA + Research Project (6 credits)" },
    { sem: "Semester VIII", credits: "24", color: "#BE185D", note: "AI Ethics, NDDS, electives + Research Project (6 credits)" },
];

const GRADES = [
    { range: "90.00 – 100%", letter: "O", gp: "10", label: "Outstanding", pill: "bg-[#ECFDF5] text-[#047857]" },
    { range: "80.00 – 89.99%", letter: "A", gp: "9", label: "Excellent", pill: "bg-[#EFF6FF] text-[#1D4ED8]" },
    { range: "70.00 – 79.99%", letter: "B", gp: "8", label: "Good", pill: "bg-[#EEF2FF] text-[#4338CA]" },
    { range: "60.00 – 69.99%", letter: "C", gp: "7", label: "Fair", pill: "bg-[#F5F3FF] text-[#6D28D9]" },
    { range: "50.00 – 59.99%", letter: "D", gp: "6", label: "Average", pill: "bg-[#FFFBEB] text-[#B45309]" },
    { range: "Below 50%", letter: "F", gp: "0", label: "Fail", pill: "bg-[#FEF2F2] text-[#B91C1C]" },
    { range: "Absent / Form not filled", letter: "AB", gp: "0", label: "Fail", pill: "bg-[#FEF2F2] text-[#B91C1C]" },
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
        num: "1",
        accent: "#DC2626",
        bg: "#FEF2F2",
        title: "You can move to the next semester with a backlog — except Semester VIII",
        body: "If you fail a subject in Semester I to VI, you still move forward to the next semester. However, before you can write the Semester VIII final exam, every single subject from Semester I to VII must be passed (Semester III to VII for D.Pharm lateral entry students).",
    },
    {
        num: "2",
        accent: "#059669",
        bg: "#ECFDF5",
        title: "Your college marks stay safe if you fail",
        body: "You never have to redo assignments or sessionals for a failed subject. Your internal marks carry forward automatically, and you only rewrite the final university exam.",
    },
    {
        num: "3",
        accent: "#4C6EF5",
        bg: "#EFF6FF",
        title: "One chance to improve a bad sessional test",
        body: "If one sessional exam goes badly, PCI allows one retake within that same semester. This retake only changes your sessional test score, not your attendance or assignment marks.",
    },
    {
        num: "4",
        accent: "#7C3AED",
        bg: "#F5F3FF",
        title: "Supplementary (back) exams within 2 months",
        body: "Universities should complete supplementary exams within 2 months of declaring regular results. Normally, odd semesters (I, III, V, VII) have exams in November/December and even semesters (II, IV, VI, VIII) in May/June.",
    },
    {
        num: "5",
        accent: "#D97706",
        bg: "#FFFBEB",
        title: "Grace marks depend on your university",
        body: "PCI allows grace marks so students who are short by just 1–5 marks do not lose a whole year. The exact number of grace marks is decided by your own university's rulebook.",
    },
    {
        num: "6",
        accent: "#0891B2",
        bg: "#ECFEFF",
        title: "Maximum time to finish is 8 years",
        body: "You get double the course length to finish B.Pharm: 8 years for regular students and 6 years for D.Pharm lateral entry. If you take a study gap longer than 2 years, you cannot rejoin.",
    },
    {
        num: "7",
        accent: "#BE185D",
        bg: "#FDF2F8",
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

const PROSE_CLASS =
    "font-sans text-[14.5px] sm:text-[15px] text-[#334155] leading-[1.72] text-justify hyphens-auto";

export default function PciPassingMarksPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "PCI B.Pharm Passing Marks & Exam Rules", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "PCI B.Pharm Passing Marks & Exam Rules: 2026 NEP (40+60) vs Old (75+25)",
                    description:
                        "Every PCI B.Pharm exam rule explained in simple English using the official 2026 NEP 2020 syllabus PDF: 40+60 vs 75+25 pattern, passing marks, attendance, paper format, backlog rules, and CGPA.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-22",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            {/* HERO HEADER */}
            <header className="mt-5 mb-8 rounded-2xl border border-[#DBEAFE] bg-gradient-to-br from-[#F0F4FF] via-[#FFFFFF] to-[#EEF2FF] p-5 sm:p-8 shadow-sm">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A2B6B] text-white text-[11px] font-bold uppercase tracking-wider mb-4">
                    <Sparkles size={12} /> PCI 2026 NEP 2020 · Simple Exam Guide
                </span>
                <h1 className="font-display text-[25px] sm:text-[36px] font-black text-[#1A2B6B] leading-[1.2] mb-3.5 text-left">
                    PCI B.Pharm Passing Marks &amp; Exam Rules: 2026 NEP (40+60) vs Old (75+25)
                </h1>
                <p className={`${PROSE_CLASS} text-[#475569] mb-4`}>
                    Before every semester exam, seniors and WhatsApp groups share ten different numbers for passing marks. One says 30 out of 75, another says 35, and now the new 2026 NEP 2020 syllabus has changed the whole marks split too. This guide explains every single PCI rule in plain English, with simple examples you can check in two seconds.
                </p>

                {/* Quick Highlight Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-4">
                    <div className="rounded-xl bg-white border border-[#DBEAFE] p-3 text-left">
                        <div className="font-display text-[18px] sm:text-[20px] font-black text-[#059669]">50%</div>
                        <div className="font-sans text-[11.5px] text-[#6B7FA3] font-semibold">Combined pass mark</div>
                    </div>
                    <div className="rounded-xl bg-white border border-[#DBEAFE] p-3 text-left">
                        <div className="font-display text-[18px] sm:text-[20px] font-black text-[#4C6EF5]">40 + 60</div>
                        <div className="font-sans text-[11.5px] text-[#6B7FA3] font-semibold">New 2026 NEP split</div>
                    </div>
                    <div className="rounded-xl bg-white border border-[#DBEAFE] p-3 text-left">
                        <div className="font-display text-[18px] sm:text-[20px] font-black text-[#1A2B6B]">75 + 25</div>
                        <div className="font-sans text-[11.5px] text-[#6B7FA3] font-semibold">Old 2014 theory split</div>
                    </div>
                    <div className="rounded-xl bg-white border border-[#DBEAFE] p-3 text-left">
                        <div className="font-display text-[18px] sm:text-[20px] font-black text-[#D97706]">193</div>
                        <div className="font-sans text-[11.5px] text-[#6B7FA3] font-semibold">Total NEP credits</div>
                    </div>
                </div>

                <p className="font-sans text-[12px] text-[#6B7FA3] text-left leading-relaxed">
                    Published: Dec 17, 2026 · Updated: Dec 22, 2026 · Verified from official PCI B.Pharm Syllabus 2026 (NEP 2020) PDF · PharmaCode Editorial Team
                </p>
            </header>

            {/* QUICK SUMMARY CARD */}
            <section className="mb-10 rounded-2xl border border-[#A7F3D0] bg-gradient-to-br from-[#ECFDF5] via-[#F0FDF4] to-[#FFFFFF] p-5 sm:p-6 shadow-sm">
                <h2 className="font-display text-[19px] sm:text-[22px] font-black text-[#065F46] mb-3.5 flex items-center gap-2 text-left">
                    <CheckCircle2 size={21} className="text-[#059669] shrink-0" />
                    Quick summary (read this first)
                </h2>
                <ul className="space-y-2.5 font-sans text-[14px] sm:text-[14.5px] text-[#1E293B] leading-[1.65] list-disc pl-5">
                    <li className="text-justify hyphens-auto">
                        <strong>How much do you need to pass?</strong> Always <strong>50% total</strong> in each subject (college marks + final exam marks added together).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>New 2026 NEP batch:</strong> Marks are split <strong>40% college + 60% final exam</strong> (for example, 40 + 60 = 100 marks for big 4-credit subjects).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Old batch (joined before 2026–27):</strong> Marks are still split <strong>25% college + 75% final exam</strong> for theory, and <strong>15 + 35</strong> for practicals.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Attendance rule:</strong> At least <strong>75% attendance separately</strong> in every theory class and every practical lab.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>If you fail a subject:</strong> Your college marks stay safe. You only give the final exam again.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Big Semester VIII rule:</strong> You can move to the next semester with a backlog, but you <strong>cannot sit for Semester VIII final exams</strong> until you clear every subject from Semester I to VII.
                    </li>
                </ul>
            </section>

            {/* SECTION 1: PASSING MARKS */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 text-left leading-snug">
                    What is the minimum passing mark in B.Pharm under PCI rules?
                </h2>
                <p className="answer-block font-sans text-[14.5px] sm:text-[15.5px] text-[#1E293B] leading-[1.7] text-justify hyphens-auto bg-[#F0F4FF] border-l-4 border-[#4C6EF5] p-4 sm:p-5 rounded-r-xl shadow-sm">
                    To pass any B.Pharm subject under PCI rules, you must get at least 50% marks when your internal (college) marks and external (final university exam) marks are added together. For a 100-mark subject you need 50, for a 75-mark subject you need 37.5, and for a 50-mark subject you need 25.
                </p>
                <p className={`${PROSE_CLASS} text-[#475569] mt-3.5`}>
                    Theory and practical are always counted separately. Even if you score 45 out of 50 in a lab practical, it will <strong>not</strong> help you pass a theory paper where you scored 45 out of 100.
                </p>
            </section>

            {/* SECTION 2: OLD VS NEW */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 text-left leading-snug">
                    Which marks pattern applies to you: 40+60 or 75+25?
                </h2>
                <p className={`${PROSE_CLASS} text-[#475569] mb-4`}>
                    In 2026, PCI released a new B.Pharm syllabus based on NEP 2020. It is planned to start from the <strong>2026–27 academic year</strong> once officially notified by PCI and adopted by your university.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                    <div className="rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#1A2B6B] bg-white p-5 shadow-sm">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#1A2B6B] text-[11px] font-bold uppercase mb-2">
                            Old Pattern · 2014 Rules
                        </span>
                        <h3 className="font-display text-[17px] font-extrabold text-[#1A2B6B] mb-1.5 text-left">
                            25 College + 75 Final Exam
                        </h3>
                        <p className="font-sans text-[13.5px] text-[#475569] leading-[1.65] text-justify hyphens-auto">
                            For students who joined <strong>before 2026–27</strong> (current 2nd, 3rd, and 4th year seniors).
                        </p>
                        <ul className="mt-3 space-y-1.5 font-sans text-[13.5px] text-[#334155] list-disc pl-5 text-left">
                            <li>Theory: <strong>25 + 75 = 100</strong> (need 50)</li>
                            <li>Practical: <strong>15 + 35 = 50</strong> (need 25)</li>
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-[#BFDBFE] border-t-4 border-t-[#4C6EF5] bg-gradient-to-br from-[#F0F4FF] to-[#FFFFFF] p-5 shadow-sm">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#4C6EF5] text-white text-[11px] font-bold uppercase mb-2">
                            New Pattern · 2026 NEP
                        </span>
                        <h3 className="font-display text-[17px] font-extrabold text-[#1A2B6B] mb-1.5 text-left">
                            40% College + 60% Final Exam
                        </h3>
                        <p className="font-sans text-[13.5px] text-[#475569] leading-[1.65] text-justify hyphens-auto">
                            For new batches under the <strong>2026 NEP 2020 syllabus</strong>. Total marks depend on subject size (credits).
                        </p>
                        <ul className="mt-3 space-y-1.5 font-sans text-[13.5px] text-[#334155] list-disc pl-5 text-left">
                            <li>Big (4 credits): <strong>40 + 60 = 100</strong> (need 50)</li>
                            <li>Medium (3 credits): <strong>30 + 45 = 75</strong> (need 37.5)</li>
                            <li>Small (1–2 credits): <strong>20 + 30 = 50</strong> (need 25)</li>
                        </ul>
                    </div>
                </div>
                <p className={`${PROSE_CLASS} text-[#475569] mb-3`}>
                    Here is the full marks table for the new 2026 NEP 2020 syllabus, including internships and final-year research projects:
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                    <table className="w-full min-w-[540px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#1A2B6B] text-white font-display font-bold">
                                <th className="p-3.5">Subject Type (2026 NEP)</th>
                                <th className="p-3.5 whitespace-nowrap">Total</th>
                                <th className="p-3.5 whitespace-nowrap">College (40%)</th>
                                <th className="p-3.5 whitespace-nowrap">Final Exam (60%)</th>
                                <th className="p-3.5 whitespace-nowrap">Need to Pass</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {NEW_CREDIT_MARKS.map((row, idx) => (
                                <tr key={row.credits} className={idx % 2 === 1 ? "bg-[#F8FAFF]" : "bg-white"}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.credits}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.maxMarks}</td>
                                    <td className="p-3.5 font-mono">{row.internal}</td>
                                    <td className="p-3.5 font-mono">{row.external}</td>
                                    <td className="p-3.5 font-mono font-bold text-[#059669] whitespace-nowrap">{row.passMark}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Official source: Section 10.3, Table X(a–h), Section 21, and Section 22 of the PCI 2026 PDF.
                </p>
            </section>

            {/* SECTION 3: EXAMPLES */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 text-left leading-snug">
                    Easy pass vs backlog examples (check your own score)
                </h2>
                <p className={`${PROSE_CLASS} text-[#475569] mb-4`}>
                    Just add your college marks and your final exam marks. If the total reaches 50%, you pass.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                    <table className="w-full min-w-[580px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#1A2B6B] text-white font-display font-bold">
                                <th className="p-3.5">Example Score</th>
                                <th className="p-3.5 whitespace-nowrap">Total</th>
                                <th className="p-3.5 whitespace-nowrap">Result</th>
                                <th className="p-3.5">Simple Explanation</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {PASS_EXAMPLES.map((row, idx) => (
                                <tr key={row.caseName} className={idx % 2 === 1 ? "bg-[#F8FAFF]" : "bg-white"}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.caseName}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap font-semibold">{row.total}</td>
                                    <td className="p-3.5 whitespace-nowrap">
                                        <span
                                            className={`inline-block px-2.5 py-0.5 rounded-full text-[11.5px] font-extrabold ${
                                                row.status === "PASS"
                                                    ? "bg-[#ECFDF5] text-[#059669]"
                                                    : "bg-[#FEF2F2] text-[#DC2626]"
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
                <div className="mt-4 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-4 flex items-start gap-3">
                    <AlertTriangle size={18} className="text-[#D97706] shrink-0 mt-0.5" />
                    <p className="font-sans text-[13.5px] sm:text-[14px] text-[#78350F] leading-[1.65] text-justify hyphens-auto">
                        <strong>One quick tip:</strong> PCI&apos;s own rule checks only the 50% combined total and does not list a separate minimum score for the final exam paper. Still, a few state universities add their own extra rule (like getting at least 30% or 40% in the final exam alone). Read your university&apos;s exam notice once before exams so there are no surprises.
                    </p>
                </div>
            </section>

            {/* SECTION 4: INTERNAL ASSESSMENT & ATTENDANCE */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 text-left leading-snug">
                    Where do your college (internal) marks come from in 2026?
                </h2>
                <p className="answer-block font-sans text-[14.5px] sm:text-[15px] text-[#1E293B] leading-[1.7] text-justify hyphens-auto bg-[#F0F4FF] border-l-4 border-[#4C6EF5] p-4 sm:p-5 rounded-r-xl mb-4 shadow-sm">
                    In the 2026 NEP 2020 syllabus, college marks are 40% of your final result. Half of those marks come from two sessional tests, and the other half come from attendance, talking/participating in class, and three small class activities (or lab files and viva for practicals).
                </p>
                <p className={`${PROSE_CLASS} text-[#475569] mb-4`}>
                    If you attend class, submit assignments on time, and prepare well for the two sessional exams, you can lock in most of your 40% marks before the final university exam even starts.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white mb-4 shadow-sm">
                    <table className="w-full min-w-[540px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#4C6EF5] text-white font-display font-bold">
                                <th className="p-3.5">Subject</th>
                                <th className="p-3.5">Attendance + Class Talk</th>
                                <th className="p-3.5">3 Class Activities*</th>
                                <th className="p-3.5">2 Sessional Tests</th>
                                <th className="p-3.5 whitespace-nowrap">Total</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {INTERNAL_BREAKDOWN.map((row, idx) => (
                                <tr key={row.course} className={idx % 2 === 1 ? "bg-[#F8FAFF]" : "bg-white"}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.course}</td>
                                    <td className="p-3.5 font-mono">{row.attendance}</td>
                                    <td className="p-3.5 font-mono">{row.activities}</td>
                                    <td className="p-3.5 font-mono">{row.sessional}</td>
                                    <td className="p-3.5 font-mono font-bold text-[#1A2B6B] whitespace-nowrap">{row.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[13.5px] text-[#475569] leading-[1.65] text-justify hyphens-auto mb-6">
                    *Teachers take the average of any <strong>three</strong> of these: quiz, assignment, open-book test, field work, group discussion, or seminar. For labs, those marks come from your practical record file and regular viva.
                </p>

                <h3 className="font-display text-[18px] font-extrabold text-[#1A2B6B] mb-2 flex items-center gap-2 text-left">
                    <Clock size={18} className="text-[#4C6EF5] shrink-0" />
                    How many marks do you get for attendance?
                </h3>
                <p className={`${PROSE_CLASS} text-[#475569] mb-3`}>
                    You need at least <strong>75% attendance in every subject</strong>, counted separately for theory and practical. If you fall below 75% in even one lab or theory subject, you get 0 attendance marks and are not allowed to sit for that exam.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                    <table className="w-full min-w-[500px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#1A2B6B] text-white font-display font-bold">
                                <th className="p-3.5 whitespace-nowrap">Your Attendance</th>
                                <th className="p-3.5 whitespace-nowrap">4-Credit Theory</th>
                                <th className="p-3.5 whitespace-nowrap">3-Credit Theory</th>
                                <th className="p-3.5 whitespace-nowrap">1/2-Credit Theory</th>
                                <th className="p-3.5 whitespace-nowrap">Practical</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {ATTENDANCE_SLABS.map((row) => (
                                <tr
                                    key={row.slab}
                                    className={
                                        row.tone === "fail"
                                            ? "bg-[#FEF2F2] text-[#991B1B]"
                                            : row.tone === "warn"
                                            ? "bg-[#FFFBEB]"
                                            : "bg-white"
                                    }
                                >
                                    <td className="p-3.5 font-semibold whitespace-nowrap">{row.slab}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c4}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c3}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c21}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.prac}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Official source: Section 6, Table XI, and Table XII of the PCI 2026 PDF.
                </p>
            </section>

            {/* SECTION 5: QUESTION PAPER PATTERN */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 text-left leading-snug">
                    What does the question paper look like in the 2026 syllabus?
                </h2>
                <p className={`${PROSE_CLASS} text-[#475569] mb-4`}>
                    In the new syllabus, papers are shorter than before. Every theory paper has three easy-to-follow parts: MCQs (all compulsory), short answers (with choices), and long answers (with choices).
                </p>

                <h3 className="font-display text-[17.5px] font-extrabold text-[#1A2B6B] mb-2 text-left">
                    Final (End-Semester) Theory Paper
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white mb-5 shadow-sm">
                    <table className="w-full min-w-[540px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#1A2B6B] text-white font-display font-bold">
                                <th className="p-3.5">Paper Part</th>
                                <th className="p-3.5 whitespace-nowrap">4-Credit</th>
                                <th className="p-3.5 whitespace-nowrap">3-Credit</th>
                                <th className="p-3.5 whitespace-nowrap">1 or 2-Credit</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {END_SEM_PATTERN.map((row, idx) => (
                                <tr
                                    key={row.section}
                                    className={
                                        idx === END_SEM_PATTERN.length - 1
                                            ? "bg-[#EFF6FF] font-bold text-[#1A2B6B]"
                                            : idx % 2 === 1
                                            ? "bg-[#F8FAFF]"
                                            : "bg-white"
                                    }
                                >
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.section}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c4}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c3}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c21}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h3 className="font-display text-[17.5px] font-extrabold text-[#1A2B6B] mb-2 text-left">
                    College Sessional Theory Paper (always 1 hour)
                </h3>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white mb-4 shadow-sm">
                    <table className="w-full min-w-[540px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#4C6EF5] text-white font-display font-bold">
                                <th className="p-3.5">Paper Part</th>
                                <th className="p-3.5 whitespace-nowrap">4-Credit</th>
                                <th className="p-3.5 whitespace-nowrap">3-Credit</th>
                                <th className="p-3.5 whitespace-nowrap">1 or 2-Credit</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {SESSIONAL_PATTERN.map((row, idx) => (
                                <tr
                                    key={row.section}
                                    className={
                                        idx === SESSIONAL_PATTERN.length - 1
                                            ? "bg-[#EFF6FF] font-bold text-[#1A2B6B]"
                                            : idx % 2 === 1
                                            ? "bg-[#F8FAFF]"
                                            : "bg-white"
                                    }
                                >
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.section}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c4}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c3}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.c21}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="rounded-2xl border border-[#DBEAFE] bg-[#F0F4FF] p-4 sm:p-5 font-sans text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.65]">
                    <p className="font-display font-extrabold text-[#1A2B6B] mb-2 text-left">
                        Practical (lab) exam marks split
                    </p>
                    <ul className="space-y-1.5 list-disc pl-5">
                        <li className="text-justify hyphens-auto">
                            <strong>Sessional lab (10 marks):</strong> Synopsis 2 + Major experiment 4 + Minor experiment 2 + Viva 2.
                        </li>
                        <li className="text-justify hyphens-auto">
                            <strong>Final university lab (30 marks):</strong> Synopsis 7.5 + Major experiment 10 + Minor experiment 5 + Viva 7.5.
                        </li>
                        <li className="text-justify hyphens-auto">
                            <strong>Lab exam time:</strong> 4 hours if the lab runs 4 hours/week in your timetable; 3 hours if it runs less than 4 hours/week.
                        </li>
                    </ul>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Official source: Tables XIII, XIV, XV, and XVI of the PCI 2026 PDF.
                </p>
            </section>

            {/* SECTION 6: BACKLOG & PROMOTION RULES */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 flex items-center gap-2 text-left leading-snug">
                    <ShieldCheck size={24} className="text-[#4C6EF5] shrink-0" />
                    Backlog, promotion, and re-exam rules (in plain words)
                </h2>
                <p className={`${PROSE_CLASS} text-[#475569] mb-4`}>
                    These are the seven rules that affect you the most if you miss a test or fail a paper:
                </p>
                <div className="space-y-3">
                    {BACKLOG_RULES.map((rule) => (
                        <div
                            key={rule.num}
                            className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 flex items-start gap-3.5 shadow-sm"
                        >
                            <span
                                className="w-8 h-8 rounded-xl shrink-0 flex items-center justify-center font-display text-[14px] font-black"
                                style={{ backgroundColor: rule.bg, color: rule.accent }}
                            >
                                {rule.num}
                            </span>
                            <div className="min-w-0">
                                <h3 className="font-display text-[15px] sm:text-[16px] font-extrabold text-[#1A2B6B] mb-1 text-left leading-snug">
                                    {rule.title}
                                </h3>
                                <p className="font-sans text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.65] text-justify hyphens-auto">
                                    {rule.body}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2.5 text-left">
                    Official source: Sections 12.2, 13, 14, 15, 16, 24, 26, and 27 of the PCI 2026 PDF.
                </p>
            </section>

            {/* SECTION 7: GRADES & CGPA */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 flex items-center gap-2 text-left leading-snug">
                    <Award size={24} className="text-[#059669] shrink-0" />
                    How do grades, SGPA, CGPA, and percentage work?
                </h2>
                <p className="answer-block font-sans text-[14.5px] sm:text-[15px] text-[#1E293B] leading-[1.7] text-justify hyphens-auto bg-[#F0F4FF] border-l-4 border-[#059669] p-4 sm:p-5 rounded-r-xl mb-4 shadow-sm">
                    PCI uses a simple 10-point grading scale. Score 90% or more and you get grade O (10 points); score 50–59.99% and you get grade D (6 points). To turn your CGPA into a percentage, just multiply by 10 (for example, 7.50 CGPA = 75%).
                </p>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white mb-4 shadow-sm">
                    <table className="w-full min-w-[460px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#1A2B6B] text-white font-display font-bold">
                                <th className="p-3.5 whitespace-nowrap">Your % Marks</th>
                                <th className="p-3.5 whitespace-nowrap">Grade</th>
                                <th className="p-3.5 whitespace-nowrap">Points</th>
                                <th className="p-3.5">Meaning</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {GRADES.map((row, idx) => (
                                <tr key={row.letter} className={idx % 2 === 1 ? "bg-[#F8FAFF]" : "bg-white"}>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.range}</td>
                                    <td className="p-3.5 whitespace-nowrap">
                                        <span className={`inline-block min-w-[34px] text-center px-2 py-0.5 rounded-full text-[12px] font-extrabold ${row.pill}`}>
                                            {row.letter}
                                        </span>
                                    </td>
                                    <td className="p-3.5 font-mono font-bold whitespace-nowrap">{row.gp}</td>
                                    <td className="p-3.5">{row.label}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Degree Class Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                    <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-3.5 text-left">
                        <div className="font-display text-[17px] font-black text-[#047857]">7.50+ CGPA</div>
                        <div className="font-sans text-[12.5px] font-semibold text-[#065F46]">First Class with Distinction</div>
                    </div>
                    <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5 text-left">
                        <div className="font-display text-[17px] font-black text-[#1D4ED8]">6.00 – 7.49</div>
                        <div className="font-sans text-[12.5px] font-semibold text-[#1E3A8A]">First Class</div>
                    </div>
                    <div className="rounded-xl border border-[#FDE68A] bg-[#FFFBEB] p-3.5 text-left">
                        <div className="font-display text-[17px] font-black text-[#B45309]">5.00 – 5.99</div>
                        <div className="font-sans text-[12.5px] font-semibold text-[#78350F]">Second Class</div>
                    </div>
                </div>
                <p className={`${PROSE_CLASS} text-[#475569]`}>
                    <strong>What SGPA and CGPA mean:</strong> SGPA is your average for one semester (including F and AB as 0). CGPA is your overall average across all 8 semesters, written to two decimal places. Your marksheet must show both marks and CGPA, and your credits are uploaded to <strong>ABC (Academic Bank of Credits)</strong> and <strong>NAD</strong>.
                </p>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Official source: Sections 17, 18, 19, and 20, and Table XVII of the PCI 2026 PDF.
                </p>
            </section>

            {/* SECTION 8: 193 CREDITS */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-3 flex items-center gap-2 text-left leading-snug">
                    <GraduationCap size={24} className="text-[#8B5CF6] shrink-0" />
                    New 2026 NEP 2020 syllabus: 193 credits at a glance
                </h2>
                <p className={`${PROSE_CLASS} text-[#475569] mb-3`}>
                    Every semester has at least <strong>90 teaching days</strong> with a break of at least <strong>7 days</strong> between semesters. Credits just measure how many hours you study a subject each week:
                </p>
                <ul className="space-y-1.5 font-sans text-[14px] text-[#334155] list-disc pl-5 mb-4">
                    <li className="text-left"><strong>1 hour of theory class/week</strong> = 1 credit</li>
                    <li className="text-left"><strong>2 hours of lab practical/week</strong> = 1 credit (a 0.5 fraction rounds down)</li>
                    <li className="text-left"><strong>30 hours of internship or research project</strong> = 1 credit</li>
                </ul>
                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white mb-5 shadow-sm">
                    <table className="w-full min-w-[480px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#1A2B6B] text-white font-display font-bold">
                                <th className="p-3.5 whitespace-nowrap">Semester</th>
                                <th className="p-3.5 whitespace-nowrap">Credits</th>
                                <th className="p-3.5">What Is New Here</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {SEMESTER_CREDITS.map((row, idx) => (
                                <tr key={row.sem} className={idx % 2 === 1 ? "bg-[#F8FAFF]" : "bg-white"}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B] whitespace-nowrap">
                                        <span
                                            className="inline-block w-2.5 h-2.5 rounded-full mr-2 align-middle"
                                            style={{ backgroundColor: row.color }}
                                        />
                                        {row.sem}
                                    </td>
                                    <td className="p-3.5 font-mono font-bold whitespace-nowrap">{row.credits}</td>
                                    <td className="p-3.5">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h3 className="font-display text-[17.5px] font-extrabold text-[#1A2B6B] mb-2.5 text-left">
                    Extra compulsory things besides written exams
                </h3>
                <ul className="space-y-2.5 font-sans text-[14px] text-[#334155] leading-[1.68] list-disc pl-5">
                    <li className="text-justify hyphens-auto">
                        <strong>Mandatory internship (240 hours total):</strong> Split across two semesters in a pharma company, hospital, community pharmacy, cosmetics, food, or medical devices unit. Each internship is 100 marks (75 for report and certificate, 25 for presentation).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Final-year research project (Sem VII &amp; VIII):</strong> Done in groups of up to 3 students with a bound report of at least 25 pages (3 copies). Out of 150 marks, 60 are for the report (same for the whole group) and 90 are for your own presentation, speaking, and Q&amp;A.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>One industrial or field visit every year:</strong> Your college must take you to a new API plant, formulation unit, testing lab, or NABH hospital each year without repeating the same place.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>D.Pharm lateral entry bridge subjects:</strong> Students joining directly in Semester III get 41 credits from D.Pharm plus 6 credits from four extra courses: Healthcare Psychology &amp; Communication Skills (theory + practical), Basics of Python Programming (in Sem III), and Applied Biostatistics &amp; Data Analytics (in Sem IV).
                    </li>
                </ul>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Official source: Sections 5, 7, 21, 22, and 23, and Table IX of the PCI 2026 PDF.
                </p>
            </section>

            {/* CTA BANNER */}
            <section className="mb-10 rounded-2xl bg-gradient-to-r from-[#1A2B6B] via-[#283E8E] to-[#4C6EF5] p-6 sm:p-7 text-white shadow-md">
                <h2 className="font-display text-[20px] sm:text-[22px] font-black mb-2 text-left">
                    Want free unit-wise notes for your exams?
                </h2>
                <p className="font-sans text-[14px] text-[#DBEAFE] leading-[1.65] text-justify hyphens-auto mb-4">
                    Prepare faster with 5-unit breakdowns, free B.Pharm PDFs, and our complete 8-semester PCI NEP 2020 syllabus directory built specifically for pharmacy students.
                </p>
                <div className="flex flex-wrap gap-2.5">
                    <Link
                        href="/notes/"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-white text-[#1A2B6B] font-display text-[13.5px] font-extrabold hover:bg-[#F0F4FF] transition-colors"
                    >
                        Free Notes PDF <ArrowRight size={15} />
                    </Link>
                    <Link
                        href="/syllabus/"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#4C6EF5]/40 border border-white/30 text-white font-display text-[13.5px] font-bold hover:bg-[#4C6EF5]/60 transition-colors"
                    >
                        8-Sem Syllabus
                    </Link>
                    <Link
                        href="/blog/bpharm-1st-semester-nep-2020-notes-study-plan/"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#4C6EF5]/40 border border-white/30 text-white font-display text-[13.5px] font-bold hover:bg-[#4C6EF5]/60 transition-colors"
                    >
                        Sem 1 Study Plan
                    </Link>
                </div>
            </section>

            {/* FAQ */}
            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[26px] font-black text-[#1A2B6B] mb-4 flex items-center gap-2 text-left leading-snug">
                    <HelpCircle size={23} className="text-[#4C6EF5] shrink-0" />
                    Common questions students ask
                </h2>
                <div className="space-y-3">
                    {FAQS.map((f) => (
                        <div key={f.q} className="rounded-2xl border border-[#E2E8F0] border-l-4 border-l-[#4C6EF5] bg-white p-4 sm:p-5 shadow-sm">
                            <h3 className="font-display text-[15px] sm:text-[15.5px] font-extrabold text-[#1A2B6B] mb-1.5 text-left leading-snug">
                                {f.q}
                            </h3>
                            <p className="font-sans text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.68] text-justify hyphens-auto">
                                {f.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* OFFICIAL SOURCES */}
            <section className="mb-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2.5">
                <h3 className="font-display text-[15px] font-extrabold text-[#1A2B6B] flex items-center gap-2 text-left">
                    <BookOpen size={16} className="text-[#4C6EF5]" /> Official PCI Sources
                </h3>
                <p className="text-[13px] font-sans text-[#475569] flex items-start gap-2 text-left leading-relaxed">
                    <FileText size={14} className="mt-1 shrink-0 text-[#4C6EF5]" />
                    <span>
                        <cite className="not-italic font-semibold text-[#1A2B6B]">Pharmacy Council of India (PCI) — Primary Source:</cite>{" "}
                        <a
                            href={PCI_PDF_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#2563EB] hover:underline"
                        >
                            B.Pharm Syllabus 2026 (NEP 2020) Official Regulation PDF (pci.gov.in)
                        </a>
                    </span>
                </p>
                <p className="text-[13px] font-sans text-[#475569] text-left leading-relaxed">
                    <cite className="not-italic font-semibold text-[#1A2B6B]">Pharmacy Council of India Website:</cite>{" "}
                    <a
                        href="https://www.pci.nic.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#2563EB] hover:underline"
                    >
                        pci.nic.in — Bachelor of Pharmacy (B.Pharm) Course Regulations
                    </a>
                </p>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
