import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { BookOpen } from "lucide-react";

const PAGE_PATH = "/blog/bpharm-1st-semester-nep-2020-notes-study-plan/";

export const metadata: Metadata = {
    title: "BPharm 1st Semester NEP 2020: Subjects, Credits & Free Notes PDF",
    description:
        "Complete guide to B.Pharm 1st Semester under PCI NEP 2020 (21 credits): BP101T Python Programming, BP102T General Pharmacy, BP103T, BP104T HAP-I, BP105T Pharmacognosy & BP106T Analysis with free unit PDFs.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "bpharm 1st semester notes pdf",
        "bpharm 1st sem nep 2020 syllabus",
        "BP101T python programming notes",
        "BP104T HAP 1 notes pdf",
        "bpharm 1st year subjects list",
        "PCI NEP 2020 B.Pharm semester 1",
    ],
    ...buildSocialMetadata({
        title: "BPharm 1st Semester NEP 2020: Subjects, Credits & Free Notes PDF",
        description:
            "All 6 theory subjects, 5 practicals (21 credits), and direct unit-wise free PDF links for B.Pharm 1st Semester under PCI NEP 2020.",
        path: PAGE_PATH,
        imageAlt: "BPharm 1st Semester NEP 2020 Subjects and Free Notes",
        type: "article",
    }),
};

const SEM1_SUBJECTS = [
    {
        code: "BP101T",
        name: "Basics of Python Programming for Pharmaceutical Sciences",
        credits: "2 Credits",
        slug: "/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences/",
        tip: "Focus on loops, functions, lists/dictionaries, and basic NumPy/Pandas syntax; theory questions often ask short code snippets.",
    },
    {
        code: "BP102T",
        name: "General Pharmacy",
        credits: "3 Credits",
        slug: "/syllabus/semester-1/bp102t-general-pharmacy/",
        tip: "Revise Indian Pharmacopoeia editions, prescription parts, posology formulas (Young's, Dilling's, Clark's), and dosage form classifications.",
    },
    {
        code: "BP103T",
        name: "Healthcare Psychology and Communication Skills",
        credits: "1 Credit",
        slug: "/syllabus/semester-1/bp103t-healthcare-psychology-and-communication-skills/",
        tip: "Short scoring paper; practice patient counseling barriers and verbal/non-verbal communication diagrams.",
    },
    {
        code: "BP104T",
        name: "Human Anatomy, Physiology and Pathophysiology I",
        credits: "4 Credits",
        slug: "/syllabus/semester-1/bp104t-human-anatomy-physiology-and-pathophysiology-i/",
        tip: "Highest credit subject (4 credits). Draw neat labeled diagrams of cell transport, cardiac cycle, ECG, and action potential.",
    },
    {
        code: "BP105T",
        name: "Introduction to Pharmacognosy",
        credits: "3 Credits",
        slug: "/syllabus/semester-1/bp105t-introduction-to-pharmacognosy/",
        tip: "Memorize morphological vs chemical classification, adulteration types, and standard evaluation parameters (ash values, extractive values).",
    },
    {
        code: "BP106T",
        name: "Pharmaceutical Inorganic and Analytical Chemistry",
        credits: "3 Credits",
        slug: "/syllabus/semester-1/bp106t-pharmaceutical-inorganic-and-analytical-chemistry/",
        tip: "Practice limit tests (Chloride, Sulphate, Iron, Arsenic), acid-base titration curves, and primary vs secondary standards.",
    },
];

const FAQS = [
    {
        q: "How many total credits are in B.Pharm 1st Semester under PCI NEP 2020?",
        a: "B.Pharm Semester 1 carries 21 credits in total: 16 credits across 6 theory subjects (BP101T to BP106T) and 5 credits across 5 practical courses (BP107P to BP111P).",
    },
    {
        q: "Are BPharm 1st semester unit-wise notes free on PharmaCode?",
        a: "Yes. All 30 unit-wise PDFs for Semester 1 (BP101T through BP106T, Units I to V) are 100% free inside the PharmaCode Android app and on our syllabus pages.",
    },
];

export default function BpharmSem1GuidePage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "BPharm 1st Semester NEP 2020 Guide", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "BPharm 1st Semester NEP 2020: Subjects, Credits & Free Notes PDF",
                    description:
                        "Complete B.Pharm 1st Semester PCI NEP 2020 breakdown with all 6 theory subjects, 21 total credits, exam tips, and free unit-wise PDF links.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-17",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4C6EF5] text-[11px] font-bold uppercase tracking-wider mb-3">
                    PCI NEP 2020 · Semester 1 Study Guide
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    BPharm 1st Semester NEP 2020: Subjects, Credits &amp; Free Notes PDF
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-relaxed mb-3">
                    If you just joined B.Pharm under the updated PCI NEP 2020 syllabus, the subject list looks very different from older batches—especially with Python Programming (BP101T) now in Semester 1. Here is the exact 21-credit subject breakdown and where to focus first so you clear all sessional and university exams without backlogs.
                </p>
                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 17, 2026
                </p>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    Which subjects are in B.Pharm 1st Semester under NEP 2020?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#4C6EF5] p-4 rounded-r-xl">
                    Under PCI NEP 2020, B.Pharm 1st Semester has 6 theory papers—BP101T Python Programming (2 credits), BP102T General Pharmacy (3), BP103T Healthcare Psychology (1), BP104T HAP-I (4), BP105T Pharmacognosy (3), and BP106T Inorganic &amp; Analytical Chemistry (3)—plus 5 practicals (BP107P–BP111P), totaling 21 credits.
                </p>
            </section>

            <section className="mb-10 space-y-4">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B]">
                    Subject-Wise Breakdown &amp; Direct Syllabus Links
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SEM1_SUBJECTS.map((sub) => (
                        <div key={sub.code} className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-2xs flex flex-col justify-between">
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <span className="px-2 py-0.5 rounded bg-[#EEF2FF] text-[#4C6EF5] font-mono text-[11px] font-bold">
                                        {sub.code}
                                    </span>
                                    <span className="text-[11px] font-semibold text-[#64748B]">{sub.credits}</span>
                                </div>
                                <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-1.5">{sub.name}</h3>
                                <p className="font-sans text-[13px] text-[#475569] leading-relaxed mb-3">{sub.tip}</p>
                            </div>
                            <Link href={sub.slug} className="text-[13px] font-bold text-[#4C6EF5] hover:underline">
                                View {sub.code} 5-Unit Syllabus &amp; Notes →
                            </Link>
                        </div>
                    ))}
                </div>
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
                    <BookOpen size={16} /> Official Curriculum Reference
                </h3>
                <p className="text-[12.5px] font-sans text-[#475569]">
                    <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                    <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">
                        pci.nic.in — B.Pharm NEP 2020 Syllabus &amp; Regulations
                    </a>{" "}
                    · Explore all{" "}
                    <Link href="/notes/" className="font-semibold text-[#4C6EF5] hover:underline">
                        BPharm Notes PDF
                    </Link>{" "}
                    and{" "}
                    <Link href="/syllabus/semester-1/" className="font-semibold text-[#4C6EF5] hover:underline">
                        Semester 1 Full Hub
                    </Link>
                    .
                </p>
            </section>

            <PlayStoreBanner campaign="bpharm-1st-semester-nep-2020-notes-study-plan_banner" variant="sem1" />
        </div>
    );
}
