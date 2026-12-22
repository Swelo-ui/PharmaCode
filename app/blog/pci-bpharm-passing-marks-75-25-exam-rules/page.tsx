import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { BookOpen, FileText } from "lucide-react";

const PAGE_PATH = "/blog/pci-bpharm-passing-marks-75-25-exam-rules/";
const PCI_PDF_URL =
    "https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf";

export const metadata: Metadata = {
    title: "PCI B.Pharm Passing Marks & Exam Rules: 2026 NEP (40+60) vs Old (75+25)",
    description:
        "Verified PCI B.Pharm passing marks and exam rules from the official 2026 NEP 2020 syllabus PDF: new 40:60 credit-based pattern vs legacy 75+25 split, 50% pass rule, attendance marks, question paper format, SGPA/CGPA, and Semester VIII backlog gate.",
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
            "Every rule checked against the official PCI B.Pharm 2026 NEP 2020 PDF: 40:60 vs 75:25 marks, 50% combined pass criteria, question paper patterns, grades, and backlog rules.",
        path: PAGE_PATH,
        imageAlt: "PCI B.Pharm Passing Marks and Exam Rules 2026 NEP 2020 vs 75+25 Pattern",
        type: "article",
    }),
};

const NEW_CREDIT_MARKS = [
    {
        credits: "4 Credits (Theory)",
        maxMarks: "100",
        internal: "40",
        external: "60 (3 Hr)",
        passMark: "50 / 100",
    },
    {
        credits: "3 Credits (Theory)",
        maxMarks: "75",
        internal: "30",
        external: "45 (2 Hr)",
        passMark: "37.5 / 75",
    },
    {
        credits: "2 or 1 Credit (Theory)",
        maxMarks: "50",
        internal: "20",
        external: "30 (1.5 Hr)",
        passMark: "25 / 50",
    },
    {
        credits: "2 or 1 Credit (Practical)",
        maxMarks: "50",
        internal: "20",
        external: "30 (3 or 4 Hr)",
        passMark: "25 / 50",
    },
    {
        credits: "Internship (BP411I / BP612I)",
        maxMarks: "100",
        internal: "75 Report + Cert.",
        external: "25 Presentation",
        passMark: "50 / 100",
    },
    {
        credits: "Research Project (BP710RP / BP810RP)",
        maxMarks: "150",
        internal: "60 Dissertation",
        external: "90 Presentation",
        passMark: "75 / 150",
    },
];

const INTERNAL_BREAKDOWN = [
    {
        course: "4-Credit Theory (100 Marks)",
        attendance: "10",
        activities: "10",
        sessional: "20 (1 Hr avg of 2)",
        total: "40",
    },
    {
        course: "3-Credit Theory (75 Marks)",
        attendance: "7.5",
        activities: "7.5",
        sessional: "15 (1 Hr avg of 2)",
        total: "30",
    },
    {
        course: "2 or 1-Credit Theory (50 Marks)",
        attendance: "5",
        activities: "5",
        sessional: "10 (1 Hr avg of 2)",
        total: "20",
    },
    {
        course: "2 or 1-Credit Practical (50 Marks)",
        attendance: "5",
        activities: "5 (Records & viva)",
        sessional: "10 (avg of 2)",
        total: "20",
    },
];

const ATTENDANCE_SLABS = [
    { slab: "90% – 100%", c4: "4", c3: "3.5", c21: "2", prac: "2" },
    { slab: "85% – 89%", c4: "3", c3: "2.5", c21: "1.5", prac: "1.5" },
    { slab: "75% – 84%", c4: "2", c3: "1.5", c21: "1", prac: "1" },
    { slab: "Below 75%", c4: "0", c3: "0", c21: "0", prac: "0" },
];

const PASS_EXAMPLES = [
    {
        caseName: "2026 NEP (4-credit Theory): 30 Internal + 24 External",
        total: "54 / 100",
        status: "PASS",
        reason: "Combined score is 54%, above the 50% requirement.",
    },
    {
        caseName: "2026 NEP (3-credit Theory): 22 Internal + 14 External",
        total: "36 / 75",
        status: "BACKLOG",
        reason: "Below 37.5 (50% of 75). Rewrite only the 45-mark external paper.",
    },
    {
        caseName: "Legacy 2014 (Theory): 20 Internal + 32 External",
        total: "52 / 100",
        status: "PASS",
        reason: "Combined total crosses 50 out of 100.",
    },
    {
        caseName: "Legacy 2014 (Theory): 18 Internal + 28 External",
        total: "46 / 100",
        status: "BACKLOG",
        reason: "Below 50/100. Internal 18 carries forward to the next attempt.",
    },
    {
        caseName: "Practical (either syllabus): 14 Internal + 15 External",
        total: "29 / 50",
        status: "PASS",
        reason: "Combined score is 58%, above the 25/50 cutoff.",
    },
];

const SEMESTER_CREDITS = [
    { sem: "Semester I", credits: "21", note: "Adds Python (BP101T) & Healthcare Psychology" },
    { sem: "Semester II", credits: "26", note: "Adds Biostatistics & Data Analytics + SEC1–3" },
    { sem: "Semester III", credits: "25", note: "Adds Machine Learning (BP301T) + AEC1–3" },
    { sem: "Semester IV", credits: "23", note: "Includes mandatory Internship (BP411I, 4 credits)" },
    { sem: "Semester V", credits: "22", note: "Core theory + Innovation & Startup Ecosystem" },
    { sem: "Semester VI", credits: "26", note: "AI in Pharma, AEC, SEC, VAC + Internship (BP612I)" },
    { sem: "Semester VII", credits: "26", note: "AI in Clinical, PV, RA + Research Project (6 credits)" },
    { sem: "Semester VIII", credits: "24", note: "AI Ethics, NDDS, Electives + Research Project (6 credits)" },
];

const GRADES = [
    { range: "90.00 – 100", letter: "O", gp: "10", label: "Outstanding" },
    { range: "80.00 – 89.99", letter: "A", gp: "9", label: "Excellent" },
    { range: "70.00 – 79.99", letter: "B", gp: "8", label: "Good" },
    { range: "60.00 – 69.99", letter: "C", gp: "7", label: "Fair" },
    { range: "50.00 – 59.99", letter: "D", gp: "6", label: "Average" },
    { range: "Below 50", letter: "F", gp: "0", label: "Fail" },
    { range: "Absent / Unregistered", letter: "AB", gp: "0", label: "Fail" },
];

const END_SEM_PATTERN = [
    {
        section: "I. MCQs / Objective (Compulsory)",
        c4: "20 × 1 or 10 × 2 = 20",
        c3: "10 × 1 = 10",
        c21: "10 × 1 = 10",
    },
    {
        section: "II. Short Answers (attempt 5 of 7)",
        c4: "5 × 4 = 20",
        c3: "5 × 4 = 20",
        c21: "5 × 2 = 10",
    },
    {
        section: "III. Long Answers (attempt 2 of 3)",
        c4: "2 × 10 = 20",
        c3: "2 × 7.5 = 15",
        c21: "2 × 5 = 10",
    },
    {
        section: "Total Marks / Duration",
        c4: "60 Marks / 3 Hr",
        c3: "45 Marks / 2 Hr",
        c21: "30 Marks / 1.5 Hr",
    },
];

const FAQS = [
    {
        q: "Did PCI replace the 75 + 25 B.Pharm exam pattern in 2026?",
        a: "Yes. In the official B.Pharm Syllabus 2026 (NEP 2020), proposed from the 2026–27 academic year, PCI switched to a 40% internal and 60% external split scaled by credits: 40+60 (100 marks) for 4-credit courses, 30+45 (75 marks) for 3-credit courses, and 20+30 (50 marks) for 1- or 2-credit courses. Older batches admitted before 2026–27 continue under the legacy 75+25 theory and 35+15 practical pattern.",
    },
    {
        q: "What is the minimum passing mark in B.Pharm under PCI rules?",
        a: "Under both the legacy 2014 scheme and the 2026 NEP 2020 regulations (Section 12.1), you must score at least 50% combined marks (Internal Assessment + End-Semester Exam) in each course. That means 50/100 for a 100-mark course, 37.5/75 for a 75-mark course, and 25/50 for a 50-mark theory or practical course.",
    },
    {
        q: "Can I improve my internal sessional marks if I scored poorly?",
        a: "Yes, once per semester. Under Section 14 of the 2026 NEP 2020 regulations, a student gets one chance to rewrite the Sessional exam within that same semester to improve sessional marks. Your continuous internal assessment marks (attendance, interaction, and academic activities) do not change.",
    },
    {
        q: "What happens if I fail a subject and move to the next semester?",
        a: "Your internal assessment marks carry forward safely, and you only rewrite the end-semester external paper (Section 13). You can progress to the next semester with backlogs, but under Section 16 you must clear every single course up to Semester VII before you are allowed to sit for the Semester VIII end-semester exam.",
    },
    {
        q: "How do you convert B.Pharm CGPA to percentage under the 2026 PCI rules?",
        a: "Section 19 sets a uniform conversion factor of 10.0 across examining authorities. Multiply your CGPA by 10 to get your percentage (for example, a CGPA of 7.65 equals 76.5%). Marksheets must list both actual marks and SGPA/CGPA, and credits are uploaded to ABC (Academic Bank of Credits) and NAD.",
    },
    {
        q: "Is there any restriction on university ranks if I have one cleared backlog?",
        a: "Yes. Under Section 24, a student who fails even one course during the programme is not eligible for university ranks or medals, even after clearing it later. To qualify for ranks, you must also finish the degree within the minimum four years.",
    },
    {
        q: "How many credits are required for a B.Pharm degree under NEP 2020?",
        a: "The 2026 PCI syllabus requires 193 mandatory credits across eight semesters (Section 7.1.2 and Table IX). Regular students have up to 8 years (twice the prescribed duration) to finish. D.Pharm lateral entry students join in Semester III and receive 47 credits after clearing four bridge courses (41 from D.Pharm plus 6 from bridge courses).",
    },
    {
        q: "When do supplementary exams happen after regular results?",
        a: "Under Section 15 of the 2026 regulations, universities should complete supplementary examinations within two months of publishing the regular end-semester results. Odd semester regular exams (I, III, V, VII) are tentatively scheduled for November/December, and even semesters (II, IV, VI, VIII) for May/June.",
    },
];

export default function PciPassingMarksPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "PCI B.Pharm Passing Marks & Exam Rules", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 text-left [&_p]:text-left [&_li]:text-left">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "PCI B.Pharm Passing Marks & Exam Rules: 2026 NEP (40+60) vs Old (75+25)",
                    description:
                        "Every passing mark, internal assessment split, attendance rule, question paper pattern, backlog condition, and grading formula verified against the official PCI B.Pharm 2026 NEP 2020 Syllabus PDF.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-22",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] text-[11px] font-bold uppercase tracking-wider mb-3">
                    PCI 2026 NEP 2020 · Official Exam Rules
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    PCI B.Pharm Passing Marks &amp; Exam Rules: 2026 NEP (40+60) vs Old (75+25)
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-relaxed mb-3">
                    Most pharmacy websites still quote only the old 75 external + 25 internal rule. In 2026, the Pharmacy Council of India (PCI) published the 358-page NEP 2020 B.Pharm syllabus proposed from the 2026–27 session, and it changes how marks, sessional tests, question papers, and even Semester VIII eligibility work. Every number below comes directly from that official PDF, alongside the legacy 75+25 rule for senior batches still finishing under the 2014 regulations.
                </p>
                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 22, 2026 · Checked against PCI B.Pharm Syllabus 2026 (NEP 2020), Sections 1–27 · Reviewed by PharmaCode Editorial Team
                </p>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is the minimum passing mark in B.Pharm under PCI rules?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#2563EB] p-4 rounded-r-xl">
                    Under both the 2014 PCI regulations and the 2026 NEP 2020 syllabus (Section 12.1), you must score at least 50% combined marks (Internal Assessment + End-Semester Exam) in each course separately. That is 50 out of 100 for a 4-credit paper, 37.5 out of 75 for a 3-credit paper, and 25 out of 50 for a 1- or 2-credit theory or practical course.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    Which exam pattern applies to your batch: 40+60 or 75+25?
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-relaxed mb-4">
                    PCI proposed the NEP 2020 B.Pharm syllabus for rollout starting in the 2026–27 academic year, subject to official notification and university adoption. If you were admitted before 2026–27, your university almost certainly still evaluates you under the legacy 2014 scheme (75 external + 25 internal for theory; 35 external + 15 internal for practicals). If your college moved to the 2026 NEP 2020 syllabus, every course follows a 40% internal and 60% external split scaled by credits.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full min-w-[520px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Course Type (2026 NEP)</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">Max Marks</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">Internal (40%)</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">External (60%)</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">50% Pass Mark</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {NEW_CREDIT_MARKS.map((row) => (
                                <tr key={row.credits}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.credits}</td>
                                    <td className="p-3.5 font-mono">{row.maxMarks}</td>
                                    <td className="p-3.5 font-mono">{row.internal}</td>
                                    <td className="p-3.5 font-mono">{row.external}</td>
                                    <td className="p-3.5 font-mono font-bold text-[#059669]">{row.passMark}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[12.5px] text-[#64748B] mt-2.5">
                    Source: Section 10.3, Table X(a–h), Section 21, and Section 22 of the PCI B.Pharm Syllabus 2026 (NEP 2020) PDF.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    How are internal assessment marks calculated in the 2026 syllabus?
                </h2>
                <p className="answer-block font-sans text-[14.5px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#4C6EF5] p-4 rounded-r-xl mb-4">
                    Half of your internal marks come from continuous assessment (attendance, student–teacher interaction, and three academic activities or practical records) and the other half from the average of two sessional exams (Table XI). Because internal marks now carry 40% of your total score, college work matters far more than it did under the old 25% cap.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white mb-5">
                    <table className="w-full min-w-[520px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Course</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Attendance &amp; Interaction</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Activities (avg of 3)*</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Sessional Exams</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">Internal Total</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {INTERNAL_BREAKDOWN.map((row) => (
                                <tr key={row.course}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.course}</td>
                                    <td className="p-3.5 font-mono">{row.attendance}</td>
                                    <td className="p-3.5 font-mono">{row.activities}</td>
                                    <td className="p-3.5 font-mono">{row.sessional}</td>
                                    <td className="p-3.5 font-mono font-bold text-[#1A2B6B]">{row.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[13px] text-[#475569] leading-relaxed mb-4">
                    *For theory courses, colleges average any three of these: quiz, assignment, open-book test, field work, group discussion, or seminar. Practical courses with 4 hours per week have a 4-hour sessional and end-semester exam; practicals under 4 hours per week have a 3-hour exam.
                </p>

                <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2.5">
                    Attendance Marks Slab (Section 6 &amp; Table XII)
                </h3>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed mb-3">
                    You need at least 75% attendance in every individual course, counted separately for theory and practical. Falling below 75% gives you zero attendance marks and makes you ineligible to sit for that course&apos;s end-semester exam.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Attendance %</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">4-Credit Theory</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">3-Credit Theory</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">2/1-Credit Theory</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Practical</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {ATTENDANCE_SLABS.map((row) => (
                                <tr key={row.slab}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.slab}</td>
                                    <td className="p-3.5 font-mono">{row.c4}</td>
                                    <td className="p-3.5 font-mono">{row.c3}</td>
                                    <td className="p-3.5 font-mono">{row.c21}</td>
                                    <td className="p-3.5 font-mono">{row.prac}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is the new end-semester question paper pattern (Table XV &amp; XVI)?
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-relaxed mb-4">
                    In the 2026 NEP 2020 scheme, end-semester theory papers are shorter and scaled to credits. A 4-credit paper lasts 3 hours for 60 marks, a 3-credit paper lasts 2 hours for 45 marks, and a 1- or 2-credit paper lasts 1.5 hours for 30 marks. Every paper splits into compulsory MCQs/objective questions, 5 short answers out of 7, and 2 long answers out of 3.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white mb-4">
                    <table className="w-full min-w-[520px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Section</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">4-Credit</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">3-Credit</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">2 or 1-Credit</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {END_SEM_PATTERN.map((row) => (
                                <tr key={row.section}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.section}</td>
                                    <td className="p-3.5 font-mono">{row.c4}</td>
                                    <td className="p-3.5 font-mono">{row.c3}</td>
                                    <td className="p-3.5 font-mono">{row.c21}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[13.5px] text-[#475569] leading-relaxed">
                    For practical end-semester exams (30 marks total, Table XVI), marks break down as: Synopsis 7.5, Major Experiment 10, Minor Experiment 5, and Viva voce 7.5. Sessional practical exams (10 marks, Table XIV) follow the same four parts: Synopsis 2, Major Experiment 4, Minor Experiment 2, and Viva voce 2.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Real pass vs backlog examples (both patterns)
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full min-w-[560px] text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Score Split</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">Total</th>
                                <th className="p-3.5 border-b border-[#E2E8F0] whitespace-nowrap">Result</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Why</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {PASS_EXAMPLES.map((row) => (
                                <tr key={row.caseName}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.caseName}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.total}</td>
                                    <td className={`p-3.5 font-bold whitespace-nowrap ${row.status === "PASS" ? "text-[#059669]" : "text-[#DC2626]"}`}>
                                        {row.status}
                                    </td>
                                    <td className="p-3.5">{row.reason}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[13px] text-[#475569] leading-relaxed mt-3">
                    One catch to verify with your own college: core PCI regulations rely on the 50% combined total, with no separate minimum external mark listed in Section 12.1. Some affiliated universities still enforce a separate minimum external score in their local ordinances (for example, 30% or 40% in the theory paper), so check your university exam notice before skipping a unit.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    Backlog, promotion, and re-exam rules students often miss
                </h2>
                <ul className="space-y-3 font-sans text-[14.5px] text-[#334155] leading-relaxed list-disc pl-5">
                    <li>
                        <strong>Semester VIII backlog gate (Section 16):</strong> You can move into the next semester even with failed subjects, but you cannot sit for the Semester VIII end-semester exam until you have cleared every course from Semester I through Semester VII (Semester III to VII for D.Pharm lateral entry).
                    </li>
                    <li>
                        <strong>One-time sessional improvement (Section 14):</strong> If a sessional goes badly, you get one chance to retake it within the same semester. Continuous assessment marks (attendance, quizzes, assignments) stay locked.
                    </li>
                    <li>
                        <strong>Internal marks carry forward (Section 13):</strong> When you fail a course, you only rewrite the end-semester external exam. Your internal score stays intact.
                    </li>
                    <li>
                        <strong>Supplementary timeline (Section 15):</strong> Universities are expected to finish supplementary exams within 2 months of declaring regular results. Odd semester exams fall tentatively in November/December and even semesters in May/June.
                    </li>
                    <li>
                        <strong>Grace marks (Section 12.2):</strong> Grace marks and moderation follow individual university norms, aimed at helping students progress rather than repeat a year.
                    </li>
                    <li>
                        <strong>Maximum 8 years to finish (Sections 26–27):</strong> You must complete the degree within twice its prescribed length (8 years for regular, 6 years for lateral entry). If you take a break in studies longer than 2 years, condonation for re-admission is not granted.
                    </li>
                    <li>
                        <strong>No ranks with a backlog (Section 24):</strong> Even one failed paper during the degree disqualifies you from university ranks and medals, and you must also complete B.Pharm in the minimum 4 years to qualify.
                    </li>
                </ul>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    How do PCI letter grades, SGPA, CGPA, and degree class work?
                </h2>
                <p className="answer-block font-sans text-[14.5px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#2563EB] p-4 rounded-r-xl mb-4">
                    PCI uses a 10-point grading scale where 90–100% earns an O (10 points) and 50–59.99% earns a D (6 points). Both F and AB count as 0 in SGPA calculations. Under Section 19 of the 2026 rules, CGPA converts to percentage with a flat multiplier of 10.0, so a 7.50 CGPA equals 75.0%.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white mb-4">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Percentage of Marks</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Letter Grade</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Grade Point</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Performance</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {GRADES.map((row) => (
                                <tr key={row.letter}>
                                    <td className="p-3.5 font-mono">{row.range}</td>
                                    <td className="p-3.5 font-bold text-[#1A2B6B]">{row.letter}</td>
                                    <td className="p-3.5 font-mono">{row.gp}</td>
                                    <td className="p-3.5">{row.label}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                    <strong>Declaration of Class (Section 20):</strong> First Class with Distinction requires a CGPA of <strong>7.50 and above</strong>, First Class is <strong>6.00 to 7.49</strong>, and Second Class is <strong>5.00 to 5.99</strong>. Examining authorities must record both raw marks and SGPA/CGPA on your marksheet and upload credits to the Academic Bank of Credits (ABC) and National Academic Depository (NAD).
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    New 2026 NEP 2020 semester-wise credits (193 total)
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-relaxed mb-4">
                    Each semester runs at least 90 working days with a minimum 7-day break between semesters (Section 5). Credits use a simple rule: 1 lecture hour per week equals 1 credit, 2 practical hours per week equal 1 credit (fractions of 0.5 or less round down), and 30 hours of internship or research project equal 1 credit.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EFF6FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Semester</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Credits</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Key Additions in 2026 NEP Syllabus</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {SEMESTER_CREDITS.map((row) => (
                                <tr key={row.sem}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.sem}</td>
                                    <td className="p-3.5 font-mono font-bold">{row.credits}</td>
                                    <td className="p-3.5">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[13px] text-[#475569] leading-relaxed mt-3">
                    Two practical requirements sit outside classroom exams: at least <strong>240 hours of mandatory internship</strong> spread across two semesters (Section 22; evaluated as 75 marks for report and certificate plus 25 for presentation), and at least <strong>one industrial or field visit every year</strong> to a non-repeated API, formulation, testing lab, or NABH-accredited hospital facility (Section 23.1).
                </p>
            </section>

            <section className="mb-10 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    Preparing for your next sessional or university exam?
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                    Grab unit-wise notes from the{" "}
                    <Link href="/notes/" className="font-semibold text-[#2563EB] hover:underline">
                        Free B.Pharm Notes PDF Hub
                    </Link>
                    , check all 8 semesters and 193 credits in the{" "}
                    <Link href="/syllabus/" className="font-semibold text-[#2563EB] hover:underline">
                        Complete PCI NEP 2020 Syllabus
                    </Link>
                    , or start with our{" "}
                    <Link href="/blog/bpharm-1st-semester-nep-2020-notes-study-plan/" className="font-semibold text-[#2563EB] hover:underline">
                        Semester 1 Study Plan &amp; Notes Guide
                    </Link>
                    .
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Frequently asked questions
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

            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-2">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] flex items-center gap-2">
                    <BookOpen size={16} /> Official References
                </h3>
                <p className="text-[12.5px] font-sans text-[#475569] flex items-start gap-2">
                    <FileText size={14} className="mt-0.5 shrink-0 text-[#2563EB]" />
                    <span>
                        <cite className="not-italic font-semibold">Pharmacy Council of India (PCI) — Primary Source:</cite>{" "}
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
                <p className="text-[12.5px] font-sans text-[#475569]">
                    <cite className="not-italic font-semibold">Pharmacy Council of India Portal:</cite>{" "}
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
