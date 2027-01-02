import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";

const PAGE_PATH = "/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/";
const PCI_PDF_URL =
    "https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf";

export const metadata: Metadata = {
    title: "B.Pharm Lateral Entry After D.Pharm (2026 NEP): Bridge Courses & 47 Credits",
    description:
        "Complete PCI 2026 NEP 2020 guide to B.Pharm lateral entry after D.Pharm: direct Semester III admission, 41+6=47 credit rule, 4 mandatory bridge courses (Python, Psychology, Biostatistics), 6-year limit, and Semester VIII backlog gate.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "B.Pharm lateral entry after D.Pharm",
        "D.Pharm to B.Pharm bridge courses 2026",
        "B.Pharm lateral entry 2026 NEP 2020",
        "B.Pharm lateral entry 47 credits PCI",
        "B.Pharm 3rd semester lateral entry subjects",
        "D.Pharm to B.Pharm admission rules PCI",
        "B.Pharm lateral entry passing rules",
        "B.Pharm lateral entry Python biostatistics",
    ],
    ...buildSocialMetadata({
        title: "B.Pharm Lateral Entry After D.Pharm (2026 NEP): Bridge Courses & 47 Credits",
        description:
            "Every official PCI 2026 rule for D.Pharm students entering B.Pharm Semester III: eligibility, 41+6=47 credits, 4 bridge courses, marksheet entry, and progression rules.",
        path: PAGE_PATH,
        imageAlt: "B.Pharm Lateral Entry After D.Pharm 2026 NEP 2020 Bridge Courses Guide",
        type: "article",
    }),
};

const BRIDGE_COURSES = [
    {
        course: "Healthcare Psychology and Communication Skills (Theory)",
        sem: "Semester III",
        credits: "1",
        marks: "50 (20 + 30)",
    },
    {
        course: "Healthcare Psychology and Communication Skills (Practical)",
        sem: "Semester III",
        credits: "1",
        marks: "50 (20 + 30)",
    },
    {
        course: "Basics of Python Programming for Pharmaceutical Sciences (Theory)",
        sem: "Semester III",
        credits: "2",
        marks: "50 (20 + 30)",
    },
    {
        course: "Applied Biostatistics and Data Analytics for Pharmaceutical Sciences (Theory)",
        sem: "Semester IV",
        credits: "2",
        marks: "50 (20 + 30)",
    },
];

const SEM_CREDITS_LATERAL = [
    { sem: "D.Pharm Diploma Transfer", credits: "41", note: "Added to your Semester III marksheet after bridge courses" },
    { sem: "Bridge Courses (Sem III & IV)", credits: "6", note: "Python, Psychology (T+P), and Biostatistics" },
    { sem: "Semester III (Regular)", credits: "25", note: "Includes Machine Learning (BP301T) & AEC electives" },
    { sem: "Semester IV (Regular)", credits: "23", note: "Includes mandatory Internship (BP411I, 4 credits)" },
    { sem: "Semester V (Regular)", credits: "22", note: "Core theory + Innovation & Startup Ecosystem" },
    { sem: "Semester VI (Regular)", credits: "26", note: "AI in Pharma, electives + Internship (BP612I, 4 credits)" },
    { sem: "Semester VII (Regular)", credits: "26", note: "PV, RA, AI in Clinical + Research Project (6 credits)" },
    { sem: "Semester VIII (Regular)", credits: "24", note: "AI Ethics, NDDS, electives + Research Project (6 credits)" },
];

const CHECKLIST_ITEMS = [
    {
        title: "Pass D.Pharm from a PCI-approved college",
        body: "Under Section 2.2 of the 2026 regulations, you must have passed D.Pharm from an institution approved by PCI under Section 12 of the Pharmacy Act.",
    },
    {
        title: "You skip Semesters I and II completely",
        body: "Lateral entry admits you straight into Semester III (second year). Your B.Pharm runs for 6 semesters (3 academic years) instead of 8 semesters.",
    },
    {
        title: "Take 4 extra bridge courses in Semesters III and IV",
        body: "Because regular B.Pharm students now learn Python, Healthcare Psychology, and Biostatistics in Year 1 under NEP 2020, lateral entry students clear those 6 credits during Semesters III and IV.",
    },
    {
        title: "Watch the 41-credit D.Pharm entry on your Semester III marksheet",
        body: "Once you pass the bridge courses, your university awards 47 credits total: 41 credits transferred from your D.Pharm diploma (printed on your Semester III marksheet) plus 6 credits from the bridge courses.",
    },
    {
        title: "Clear everything from Semester III to VII before Semester VIII",
        body: "Under Section 16, you can move ahead with backlogs in Semesters III to VI, but you cannot sit for the Semester VIII final exam until every course from Semester III through Semester VII is cleared.",
    },
    {
        title: "You get a maximum of 6 years to finish",
        body: "PCI allows twice the prescribed duration (Section 26). For lateral entry students on a 3-year track, the hard cutoff is 6 years. Study breaks longer than 2 years cannot be condoned (Section 27).",
    },
];

const FAQS = [
    {
        q: "Can a D.Pharm student take direct admission into B.Pharm 2nd year under 2026 PCI rules?",
        a: "Yes. Section 2.2 of the PCI B.Pharm Syllabus 2026 (NEP 2020) keeps direct lateral entry into Semester III for anyone who passed D.Pharm from a PCI-approved college under Section 12 of the Pharmacy Act. The course lasts 6 semesters (3 years) instead of 8.",
    },
    {
        q: "Which bridge courses are compulsory for B.Pharm lateral entry in 2026 NEP?",
        a: "You must clear four extra courses worth 6 credits total: Healthcare Psychology and Communication Skills (Theory and Practical) and Basics of Python Programming (Theory) in Semester III, plus Applied Biostatistics and Data Analytics (Theory) in Semester IV.",
    },
    {
        q: "How many credits do D.Pharm lateral entry students get transferred?",
        a: "Once you complete the four bridge courses, you receive 47 credits total. Out of those, 41 credits count for your D.Pharm diploma (recorded on your Semester III marksheet) and 6 credits come from the bridge courses. Combined with Semesters III–VIII (146 credits), you reach the mandatory 193-credit degree requirement.",
    },
    {
        q: "Is Python programming compulsory even if I came from D.Pharm?",
        a: "Yes. Under the 2026 NEP 2020 curriculum, Basics of Python Programming for Pharmaceutical Sciences (2 credits) is a required bridge course during Semester III for lateral entry students, because Semester III also introduces Machine Learning in Pharmaceutical Sciences (BP301T).",
    },
    {
        q: "What is the passing mark for lateral entry bridge courses?",
        a: "Like every other B.Pharm course under PCI rules (Section 12.1), you need at least 50% combined marks (internal + external) to pass. For a 1- or 2-credit 50-mark course (20 college + 30 final exam), you need 25 out of 50 to pass.",
    },
    {
        q: "Are lateral entry students eligible for university ranks and medals?",
        a: "Section 24 specifies that candidates must pass every course with zero failures and complete the programme within the minimum prescribed years. Because individual universities handle lateral entry merit lists differently, check your university ordinance before applying for rank awards.",
    },
];

const PROSE = "font-sans text-[15px] text-[#334155] leading-[1.75] text-justify hyphens-auto";

export default function BpharmLateralEntryPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "B.Pharm Lateral Entry After D.Pharm (2026 NEP)", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "B.Pharm Lateral Entry After D.Pharm (2026 NEP): Bridge Courses & 47 Credits",
                    description:
                        "Official PCI 2026 NEP 2020 rules for D.Pharm students entering B.Pharm Semester III: eligibility, 41+6=47 credit transfer, 4 mandatory bridge courses, passing marks, and Sem VIII progression gate.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-22",
                    dateModified: "2026-12-22",
                    reviewedBy: "PharmaCode Academic Editorial Board",
                    citations: [PCI_PDF_URL, "https://www.pci.nic.in/"],
                    about: [
                        "Pharmacy Council of India",
                        "Diploma in Pharmacy",
                        "Bachelor of Pharmacy Lateral Entry",
                        "National Education Policy 2020",
                        "B.Pharm Bridge Courses",
                    ],
                    keywords: [
                        "B.Pharm lateral entry after D.Pharm",
                        "D.Pharm to B.Pharm bridge courses 2026",
                        "B.Pharm lateral entry 47 credits",
                        "B.Pharm 3rd semester lateral entry",
                    ],
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            {/* HEADER */}
            <header className="mt-5 mb-8 pb-6 border-b border-[#E2E8F0]">
                <p className="font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-[#4C6EF5] mb-2.5 text-left">
                    PCI 2026 NEP Guide · Lateral Entry
                </p>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-[1.2] tracking-[-0.015em] mb-4 text-left">
                    B.Pharm Lateral Entry After D.Pharm (2026 NEP): Bridge Courses &amp; 47 Credits
                </h1>
                <p className={`article-summary ${PROSE} text-[#475569] mb-4`}>
                    If you are finishing D.Pharm and planning to join B.Pharm directly in the second year, old blog posts will mislead you. Under the Pharmacy Council of India (PCI) 2026 NEP 2020 syllabus, the first year now includes Python, Healthcare Psychology, and Biostatistics—so lateral entry rules have changed too. Here is every rule straight from the official PDF, in plain English.
                </p>
                <p className="font-sans text-[12.5px] text-[#6B7FA3] text-left leading-relaxed">
                    Published Dec 22, 2026 · Source: Official PCI B.Pharm Syllabus 2026 (NEP 2020) PDF · By PharmaCode Editorial Team
                </p>

                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-[#F1F5F9]">
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Entry Point</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">Semester III</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Duration</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">3 Years</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Diploma + Bridge</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">41 + 6 = 47</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#6B7FA3] font-medium">Degree Total</dt>
                        <dd className="font-display text-[18px] font-black text-[#1A2B6B] mt-0.5">193 Credits</dd>
                    </div>
                </dl>
            </header>

            {/* QUICK SUMMARY */}
            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-3 text-left">
                    Quick summary for D.Pharm students
                </h2>
                <ul className="space-y-2 font-sans text-[14.5px] text-[#334155] leading-[1.68] list-disc pl-5">
                    <li className="text-justify hyphens-auto">
                        <strong>Where you join:</strong> Direct admission into <strong>Semester III</strong> (3-year / 6-semester track).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Who is eligible:</strong> Anyone who passed D.Pharm from a PCI-approved college (Section 12 of the Pharmacy Act).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>4 mandatory bridge courses (6 credits):</strong> Healthcare Psychology &amp; Communication Skills (T + P) and Python Programming in Sem III, plus Biostatistics &amp; Data Analytics in Sem IV.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Credit transfer:</strong> 41 credits for D.Pharm + 6 credits for bridge courses = <strong>47 credits</strong>, matching Year 1 (21 + 26 = 47 credits).
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Pass mark:</strong> Same <strong>50% combined rule</strong> (internal + external) as regular B.Pharm students.
                    </li>
                </ul>
            </section>

            {/* 1. WHO IS ELIGIBLE */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    How does B.Pharm lateral entry work under PCI 2026 NEP rules?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#1E293B] leading-[1.72] text-justify hyphens-auto border-l-[3px] border-[#1A2B6B] pl-4 py-1 mb-3.5">
                    Students who pass D.Pharm from a PCI-approved college can join B.Pharm directly in Semester III and finish in 6 semesters (3 years). To match the new NEP 2020 first-year syllabus, they must clear four extra bridge courses worth 6 credits during Semesters III and IV to unlock 41 transferred D.Pharm credits.
                </p>
                <p className={PROSE}>
                    Notice how neatly the math works out. Regular B.Pharm students earn 21 credits in Semester I and 26 credits in Semester II (21 + 26 = <strong>47 credits</strong>). Lateral entry students receive exactly <strong>47 credits</strong> too—41 for their D.Pharm diploma and 6 from the bridge subjects—so everyone finishes at the same <strong>193 credits</strong> by Semester VIII.
                </p>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Sections 2.2, 3, and 7.1.2, PCI B.Pharm Syllabus 2026 (NEP 2020) PDF.
                </p>
            </section>

            {/* 2. BRIDGE COURSES */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Which 4 bridge courses do lateral entry students have to clear?
                </h2>
                <p className={`${PROSE} mb-4`}>
                    In the old 2014 syllabus, lateral entry students usually skipped straight into core subjects without any Python or data analytics. In the 2026 NEP syllabus, PCI added four bridge subjects so you are ready for Machine Learning (BP301T) in Semester III and AI courses in later semesters.
                </p>

                {/* Mobile Cards (zero slider) */}
                <div className="sm:hidden space-y-2.5">
                    {BRIDGE_COURSES.map((row) => (
                        <div key={row.course} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                            <div className="font-display text-[14.5px] font-bold text-[#1A2B6B] leading-snug mb-2">
                                {row.course}
                            </div>
                            <dl className="grid grid-cols-3 gap-2 text-[12.5px] border-t border-[#F1F5F9] pt-2.5">
                                <div>
                                    <dt className="text-[#6B7FA3]">When</dt>
                                    <dd className="font-semibold text-[#1A2B6B]">{row.sem}</dd>
                                </div>
                                <div>
                                    <dt className="text-[#6B7FA3]">Credits</dt>
                                    <dd className="font-mono font-semibold text-[#1A2B6B]">{row.credits}</dd>
                                </div>
                                <div>
                                    <dt className="text-[#6B7FA3]">Marks</dt>
                                    <dd className="font-mono text-[#334155]">{row.marks}</dd>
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
                                <th className="p-3.5">Bridge Course Name</th>
                                <th className="p-3.5 whitespace-nowrap">Semester</th>
                                <th className="p-3.5 whitespace-nowrap">Credits</th>
                                <th className="p-3.5 whitespace-nowrap">Marks (Int + Ext)</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {BRIDGE_COURSES.map((row) => (
                                <tr key={row.course}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.course}</td>
                                    <td className="p-3.5 whitespace-nowrap">{row.sem}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.credits}</td>
                                    <td className="p-3.5 font-mono whitespace-nowrap">{row.marks}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className={`${PROSE} mt-3.5 text-[14px] text-[#475569]`}>
                    Because each bridge course carries 1 or 2 credits, it follows the 50-mark pattern under 2026 NEP rules (20 college + 30 final exam). You need <strong>25 out of 50</strong> combined to pass each one. Read the full marks and attendance breakdown in our{" "}
                    <Link href="/blog/pci-bpharm-passing-marks-75-25-exam-rules/" className="text-[#2563EB] hover:underline font-medium">
                        PCI B.Pharm Passing Marks &amp; Exam Rules Guide
                    </Link>
                    .
                </p>
            </section>

            {/* 3. HOW 193 CREDITS ADD UP */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    How do lateral entry credits add up to 193?
                </h2>
                <p className={`${PROSE} mb-4`}>
                    Every regular B.Pharm student must earn 193 credits to graduate. As a D.Pharm lateral entry student, your diploma and bridge courses replace Semesters I and II, and then you complete Semesters III through VIII alongside your classmates.
                </p>

                <div className="rounded-xl border border-[#E2E8F0] overflow-hidden bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3 sm:p-3.5">Component</th>
                                <th className="p-3 sm:p-3.5 whitespace-nowrap">Credits</th>
                                <th className="p-3 sm:p-3.5">What It Covers</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {SEM_CREDITS_LATERAL.map((row) => (
                                <tr key={row.sem}>
                                    <td className="p-3 sm:p-3.5 font-medium text-[#1A2B6B]">{row.sem}</td>
                                    <td className="p-3 sm:p-3.5 font-mono font-semibold whitespace-nowrap">{row.credits}</td>
                                    <td className="p-3 sm:p-3.5">{row.note}</td>
                                </tr>
                            ))}
                            <tr className="bg-[#F8FAFC] font-bold text-[#1A2B6B]">
                                <td className="p-3 sm:p-3.5">Total Mandatory Credits</td>
                                <td className="p-3 sm:p-3.5 font-mono">193</td>
                                <td className="p-3 sm:p-3.5">47 (transfer + bridge) + 146 (Sem III–VIII)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="font-sans text-[12px] text-[#6B7FA3] mt-2 text-left">
                    Reference: Table IX and Section 7.1.2, PCI 2026 PDF.
                </p>
            </section>

            {/* 4. 6 KEY RULES */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    Six rules every D.Pharm-to-B.Pharm student should know
                </h2>
                <ol className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] list-decimal pl-5">
                    {CHECKLIST_ITEMS.map((item) => (
                        <li key={item.title} className="py-4 pl-1.5 marker:font-display marker:font-bold marker:text-[#1A2B6B]">
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1 text-left leading-snug">
                                {item.title}
                            </h3>
                            <p className="font-sans text-[14.5px] text-[#475569] leading-[1.68] text-justify hyphens-auto">
                                {item.body}
                            </p>
                        </li>
                    ))}
                </ol>
            </section>

            {/* 5. HOW TO PREPARE */}
            <section className="mb-11">
                <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#1A2B6B] mb-3 text-left leading-snug">
                    How to prepare before joining Semester III
                </h2>
                <p className={`${PROSE} mb-3`}>
                    The biggest jump from D.Pharm to B.Pharm is coding and data handling—not pharmacology or dispensing, where diploma students are usually ahead of regular students. Spend 2–3 weeks before college starts doing these three simple things:
                </p>
                <ul className="space-y-2 font-sans text-[14.5px] text-[#334155] leading-[1.68] list-disc pl-5">
                    <li className="text-justify hyphens-auto">
                        <strong>Learn basic Python syntax:</strong> Variables, loops, lists, and reading CSV files are enough to handle the Semester III bridge paper without stress. Browse our{" "}
                        <Link href="/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences/" className="text-[#2563EB] hover:underline font-medium">
                            BP101T Python Syllabus
                        </Link>{" "}
                        to see the exact topics.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Preview Semester III subjects early:</strong> Check{" "}
                        <Link href="/syllabus/semester-3/" className="text-[#2563EB] hover:underline font-medium">
                            Semester III Syllabus &amp; Course Codes
                        </Link>{" "}
                        so you know how General Pharmacology, Heterocyclic Chemistry, and Machine Learning fit together.
                    </li>
                    <li className="text-justify hyphens-auto">
                        <strong>Plan your mandatory internships ahead:</strong> In Semesters IV and VI you must complete{" "}
                        <Link href="/blog/bpharm-mandatory-internship-240-hours-research-project-guide/" className="text-[#2563EB] hover:underline font-medium">
                            240 hours of mandatory internship
                        </Link>{" "}
                        and later a final-year research project. Starting early helps you pick a better pharma company or hospital site.
                    </li>
                </ul>
            </section>

            {/* INTERNAL CTA */}
            <section className="mb-11 rounded-xl border border-[#E2E8F0] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[18px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2 text-left">
                    Explore related B.Pharm guides &amp; free notes
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-[1.68] text-justify hyphens-auto mb-4">
                    Get free unit-wise PDFs, check the full 8-semester PCI NEP 2020 syllabus, or read our guide on passing marks and attendance rules.
                </p>
                <div className="flex flex-wrap gap-2.5">
                    <Link
                        href="/notes/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg bg-[#1A2B6B] text-white font-display text-[13.5px] font-bold hover:bg-[#283E8E] transition-colors"
                    >
                        Free Notes PDF
                    </Link>
                    <Link
                        href="/blog/pci-bpharm-passing-marks-75-25-exam-rules/"
                        className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white text-[#1A2B6B] font-display text-[13.5px] font-bold hover:bg-[#F1F5F9] transition-colors"
                    >
                        Passing Marks Rules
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
                    <a href={PCI_PDF_URL} target="_blank" rel="noopener noreferrer" className="text-[#2563EB] hover:underline">
                        B.Pharm Syllabus 2026 (NEP 2020) Official Regulation PDF (pci.gov.in)
                    </a>
                </p>
                <p className="text-[13.5px] font-sans text-[#475569] text-left leading-relaxed">
                    <cite className="not-italic font-semibold text-[#1A2B6B]">Pharmacy Council of India Portal:</cite>{" "}
                    <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#2563EB] hover:underline">
                        pci.nic.in — Bachelor of Pharmacy (B.Pharm) Course Regulations
                    </a>
                </p>
                <p className="text-[12.5px] font-sans text-[#6B7FA3] text-left leading-relaxed pt-1 border-t border-[#E2E8F0]">
                    <strong className="text-[#1A2B6B]">How to cite:</strong> PharmaCode, &ldquo;B.Pharm Lateral Entry After D.Pharm (2026 NEP): Bridge Courses &amp; 47 Credits,&rdquo; verified against the 358-page PCI 2026 NEP 2020 PDF, {absUrl(PAGE_PATH)}
                </p>
            </section>

            <PlayStoreBanner campaign="bpharm-lateral-entry-after-dpharm-2026-bridge-courses_banner" />
        </article>
    );
}
