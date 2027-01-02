import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { BookOpen } from "lucide-react";

const PAGE_PATH = "/blog/bpharm-jobs-fresher-salary-india-2026/";

export const metadata: Metadata = {
    title: "B.Pharm Fresher Salary 2026: PV, QA, QC & Coding Table",
    description:
        "Real 2026 B.Pharm fresher CTC in India: QA ₹3.5–5.5 LPA, PV ₹3.5–5 LPA, QC ₹2.5–4.5 LPA & Medical Coding ₹1.8–3.2 LPA — plus top hiring pharma companies.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "B.Pharm fresher salary in India 2026",
        "jobs after B.Pharm with salary",
        "pharmacovigilance fresher salary India",
        "QA QC fresher salary B.Pharm",
        "medical coding salary for B.Pharm freshers",
    ],
    ...buildSocialMetadata({
        title: "B.Pharm Fresher Salary 2026: PV, QA, QC & Coding Table | PharmaCode",
        description:
            "Real 2026 B.Pharm fresher CTC comparison across Pharmacovigilance, QA, QC, and Medical Coding in India with top hiring companies.",
        path: PAGE_PATH,
        imageAlt: "Jobs and Fresher Salary After B.Pharm in India 2026",
        type: "article",
    }),
};

const SALARIES = [
    {
        role: "Pharmacovigilance (PV)",
        ctc: "₹3.5 – ₹5.0 LPA",
        workType: "Corporate / Desk Job",
        employers: "TCS, Cognizant, Accenture, IQVIA, Indegene",
    },
    {
        role: "Quality Assurance (QA)",
        ctc: "₹3.5 – ₹5.5 LPA",
        workType: "Plant / Documentation Mix",
        employers: "Sun Pharma, Cipla, Dr. Reddy's, Lupin",
    },
    {
        role: "Quality Control (QC)",
        ctc: "₹2.5 – ₹4.5 LPA",
        workType: "Lab / Analytical Shifts",
        employers: "API & Formulation Plants, Testing Labs",
    },
    {
        role: "Medical Coding",
        ctc: "₹1.8 – ₹3.2 LPA",
        workType: "Corporate / Healthcare Data",
        employers: "Optum, Omega Healthcare, Cognizant",
    },
];

const FAQS = [
    {
        q: "Which job after B.Pharm pays the highest starting salary for a desk role?",
        a: "Among corporate desk roles, Pharmacovigilance (Drug Safety) and Clinical Data Management (CDM) typically offer ₹3.5 to ₹5.0 LPA for B.Pharm freshers at MNCs in Bengaluru, Hyderabad, Mumbai, and Pune.",
    },
    {
        q: "Why do QC fresher salaries sometimes start lower in smaller cities?",
        a: "In local or mid-sized manufacturing plants, entry-level QC analysts often start around ₹15,000–₹20,000/month, though pay rises significantly once you gain 1–2 years of hands-on HPLC, GC, and dissolution testing experience.",
    },
];

export default function BpharmSalary2026Page() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "B.Pharm Jobs & Fresher Salary", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Jobs & Fresher Salary After B.Pharm in India (2026)",
                    description:
                        "Realistic fresher salary comparison across Pharmacovigilance, QA, QC, and Medical Coding for B.Pharm graduates in India.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-31",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FFF7ED] text-[#EA580C] text-[11px] font-bold uppercase tracking-wider mb-3">
                    Career &amp; Salary · India 2026
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    Jobs &amp; Fresher Salary After B.Pharm in India (2026)
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-relaxed mb-3">
                    A lot of career blogs quote inflated numbers that leave final-year students disappointed during campus placements. Starting pay in pharma depends heavily on your city (Hyderabad, Bengaluru, Mumbai, Pune vs Tier-2 plants) and whether you enter corporate drug safety or plant operations. Here are realistic 2026 fresher ranges.
                </p>
                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 31, 2026
                </p>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    What is the average fresher salary after B.Pharm in India?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#FFF7ED] border-l-4 border-[#EA580C] p-4 rounded-r-xl">
                    In 2026, B.Pharm freshers in India typically earn ₹3.5–₹5.0 LPA in Pharmacovigilance, ₹3.5–₹5.5 LPA in Quality Assurance, ₹2.5–₹4.5 LPA in Quality Control labs, and ₹1.8–₹3.2 LPA in entry-level Medical Coding, with higher packages in metro pharma hubs and MNCs.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Role-by-Role Fresher Salary Comparison
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#FFF7ED] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Domain</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Fresher CTC</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Work Setup</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Major Hirers</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {SALARIES.map((row) => (
                                <tr key={row.role}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{row.role}</td>
                                    <td className="p-3.5 font-bold text-[#EA580C]">{row.ctc}</td>
                                    <td className="p-3.5">{row.workType}</td>
                                    <td className="p-3.5">{row.employers}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    How to Stand Out in Fresher Interviews
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                    Knowing the practical terminology before your interview matters more than memorizing definitions. Check our{" "}
                    <Link href="/blog/pharmacovigilance-interview-preparation-kit/" className="font-semibold text-[#2563EB] hover:underline">
                        Pharmacovigilance Interview Kit
                    </Link>
                    ,{" "}
                    <Link href="/blog/qa-qms-mastery-kit/" className="font-semibold text-[#2563EB] hover:underline">
                        QA &amp; QMS Mastery Kit
                    </Link>
                    , or{" "}
                    <Link href="/blog/pharma-interview-preparation-kit/" className="font-semibold text-[#2563EB] hover:underline">
                        QA | QC | Production Interview Prep Kit
                    </Link>{" "}
                    for real interview questions and checklists.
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
                    <BookOpen size={16} /> Regulatory &amp; Career Context
                </h3>
                <p className="text-[12.5px] font-sans text-[#475569]">
                    <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                    <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#EA580C] hover:underline">
                        pci.nic.in
                    </a>{" "}
                    ·{" "}
                    <cite className="not-italic font-semibold">CDSCO India:</cite>{" "}
                    <a href="https://cdsco.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#EA580C] hover:underline">
                        cdsco.gov.in
                    </a>
                </p>
            </section>

            <PlayStoreBanner campaign="bpharm-jobs-fresher-salary-india-2026_banner" />
        </div>
    );
}
