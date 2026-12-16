import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { BookOpen, CheckCircle2 } from "lucide-react";

const PAGE_PATH = "/blog/pharmacist-license-registration-india-state-pharmacy-council/";

export const metadata: Metadata = {
    title: "Pharmacist Registration in India After B.Pharm (State Pharmacy Council & Documents) — PharmaCode",
    description:
        "Step-by-step guide to getting your Pharmacist License in India after B.Pharm: State Pharmacy Council portal, ₹1,000–₹5,000 fees, full document checklist, physical verification & DigiPharmed HPR.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "pharmacist registration process in India after B.Pharm",
        "State Pharmacy Council registration documents",
        "how to get pharmacist license after B.Pharm",
        "DigiPharmed registration PCI",
        "B.Pharm pharmacist license fees",
    ],
    ...buildSocialMetadata({
        title: "Pharmacist Registration in India After B.Pharm (State Pharmacy Council)",
        description:
            "Complete checklist of documents, online portal steps, fees, and DigiPharmed HPR integration for B.Pharm pharmacist license registration in India.",
        path: PAGE_PATH,
        imageAlt: "Pharmacist License Registration Process After B.Pharm",
        type: "article",
    }),
};

const DOCUMENTS = [
    "10th (Matriculation) Certificate & Marksheet for Date of Birth proof",
    "10+2 (Intermediate) Marksheet & Passing Certificate",
    "All Semester-wise B.Pharm Marksheets (Sem 1 to Sem 8)",
    "B.Pharm Final Degree or University Provisional Degree Certificate",
    "Aadhaar Card / PAN / Voter ID and State Domicile Proof (if college was in another state)",
    "4 to 6 recent passport-size photographs and stamp-paper affidavit (if required by your State Council)",
];

const FAQS = [
    {
        q: "Do B.Pharm graduates need a 500-hour hospital training certificate like D.Pharm students?",
        a: "No. Under PCI rules, D.Pharm candidates must complete 500 hours of practical training before registration, whereas B.Pharm graduates do not need a separate 500-hour certificate because industrial/hospital training is already part of the 4-year B.Pharm curriculum.",
    },
    {
        q: "How much does State Pharmacy Council registration cost in India?",
        a: "Registration fees vary by state but typically fall between ₹1,000 and ₹5,000, paid online through your State Pharmacy Council portal.",
    },
];

export default function PharmacistRegistrationPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "Pharmacist Registration After B.Pharm", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Pharmacist Registration in India After B.Pharm (State Pharmacy Council)",
                    description:
                        "Step-by-step State Pharmacy Council registration guide for B.Pharm graduates in India, including documents, fees, and DigiPharmed HPR.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-17",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <span className="inline-block px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold uppercase tracking-wider mb-3">
                    Pharmacy Act 1948 · License Guide
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    How to Register as a Pharmacist in India After B.Pharm
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-relaxed mb-3">
                    Finishing your final semester exams does not automatically make you a Registered Pharmacist. Under the Pharmacy Act, 1948, you must register with your State Pharmacy Council (SPC) before you can legally practice, open a medical store, or apply for government pharmacist posts.
                </p>
                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 17, 2026
                </p>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    How do you apply for a Pharmacist License after B.Pharm?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F0FDFA] border-l-4 border-[#059669] p-4 rounded-r-xl">
                    Apply online on your State Pharmacy Council portal using a PCI-approved B.Pharm degree or provisional certificate, upload all semester marksheets and ID/domicile proofs, pay the state fee (₹1,000–₹5,000), complete physical document verification if scheduled, and link your profile on the DigiPharmed HPR portal.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    7-Step State Pharmacy Council Registration Process
                </h2>
                <ol className="list-decimal pl-5 space-y-2.5 font-sans text-[14.5px] text-[#334155] leading-relaxed">
                    <li>Verify that your college is approved by the Pharmacy Council of India (PCI) under Section 12 of the Pharmacy Act.</li>
                    <li>Open the official portal of your State Pharmacy Council (for example, UPPC, Maharashtra SPC, or Bihar SPC).</li>
                    <li>Create an applicant account with your mobile number and email ID and fill out the registration form.</li>
                    <li>Upload clear scans of your marksheets, provisional/final degree, Aadhaar, and domicile certificate.</li>
                    <li>Pay the prescribed registration fee online (typically ₹1,000 to ₹5,000 depending on the state).</li>
                    <li>Attend physical verification at the State Council office with original documents if your state requires an in-person slot.</li>
                    <li>Once your certificate is issued, complete your Healthcare Professional Registry (HPR) link on DigiPharmed (digipharmed.pci.gov.in).</li>
                </ol>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Required Documents Checklist
                </h2>
                <ul className="space-y-2.5 font-sans text-[14px] text-[#334155]">
                    {DOCUMENTS.map((doc) => (
                        <li key={doc} className="flex items-start gap-2.5">
                            <CheckCircle2 size={16} className="text-[#10B981] shrink-0 mt-0.5" />
                            <span>{doc}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mb-10 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    Preparing for Pharma Jobs After Graduation?
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                    Explore our{" "}
                    <Link href="/career/" className="font-semibold text-[#2563EB] hover:underline">
                        B.Pharm Career Roadmap
                    </Link>{" "}
                    or compare fresher salaries in our{" "}
                    <Link href="/blog/bpharm-jobs-fresher-salary-india-2026/" className="font-semibold text-[#2563EB] hover:underline">
                        B.Pharm Jobs &amp; Fresher Salary Guide (2026)
                    </Link>
                    .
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
                    <BookOpen size={16} /> Official Portals Cited
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                        <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#059669] hover:underline">
                            pci.nic.in — Pharmacy Act 1948 &amp; State Council Directory
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">DigiPharmed Portal:</cite>{" "}
                        <a href="https://digipharmed.pci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#059669] hover:underline">
                            digipharmed.pci.gov.in — Healthcare Professional Registry (HPR)
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </div>
    );
}
