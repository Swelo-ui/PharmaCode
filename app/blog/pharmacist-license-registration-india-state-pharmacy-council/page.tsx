import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { AlertCircle, BookOpen, CheckCircle2 } from "lucide-react";

const PAGE_PATH = "/blog/pharmacist-license-registration-india-state-pharmacy-council/";

export const metadata: Metadata = {
    title: "Pharmacist Registration India 2026: Fees & SPC Checklist",
    description:
        "Apply for your pharmacist license after B.Pharm: State Pharmacy Council fees (Rs 1,000–5,000), 7-step online process, document checklist & DigiPharmed HPR.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "pharmacist registration process in India after B.Pharm",
        "State Pharmacy Council registration documents",
        "how to get pharmacist license after B.Pharm",
        "DigiPharmed registration PCI",
        "B.Pharm pharmacist license fees",
        "pharmacist registration without 500 hours training",
    ],
    ...buildSocialMetadata({
        title: "Pharmacist Registration India 2026: Fees & SPC Checklist | PharmaCode",
        description:
            "7 online State Pharmacy Council steps, exact document checklist, Rs 1,000–5,000 fees, B.Pharm vs D.Pharm rules & DigiPharmed HPR setup.",
        path: PAGE_PATH,
        imageAlt: "Pharmacist License Registration Process After B.Pharm",
        type: "article",
    }),
};

const DOCUMENTS = [
    "10th (Matriculation) certificate and marksheet for date of birth proof",
    "10+2 (Intermediate) marksheet and passing certificate",
    "All semester-wise B.Pharm marksheets (Semester 1 to Semester 8)",
    "B.Pharm final degree or university provisional degree certificate",
    "Aadhaar card, PAN, or Voter ID for identity proof",
    "State domicile certificate (required if your college was in another state)",
    "4 to 6 recent passport-size photographs and an affidavit on stamp paper if your State Council asks for one",
];

const COMPARISON = [
    {
        item: "500-hour hospital training",
        bpharm: "Not required",
        dpharm: "Mandatory before registration",
    },
    {
        item: "Eligibility check",
        bpharm: "PCI-approved B.Pharm degree",
        dpharm: "PCI-approved D.Pharm diploma",
    },
    {
        item: "Where to apply",
        bpharm: "Home State Pharmacy Council",
        dpharm: "Home State Pharmacy Council",
    },
    {
        item: "Typical online fee",
        bpharm: "Rs 1,000 – Rs 5,000 (varies)",
        dpharm: "Rs 1,000 – Rs 5,000 (varies)",
    },
    {
        item: "DigiPharmed HPR link",
        bpharm: "Recommended after approval",
        dpharm: "Recommended after approval",
    },
];

const COMMON_MISTAKES = [
    {
        title: "Name or father's name mismatch",
        detail: "If your Aadhaar spelling differs from your 10th or B.Pharm marksheet, councils hold the file. Fix Aadhaar or attach a gazette/affidavit before applying.",
    },
    {
        title: "Applying to a college that lacked PCI approval for your batch",
        detail: "Check Section 12 approval on pci.nic.in for your exact admission year, not just the college homepage.",
    },
    {
        title: "Skipping domicile proof after studying out of state",
        detail: "If you studied in another state, your home State Council usually asks for domicile proof or a transfer/NOC rule check.",
    },
    {
        title: "Uploading blurry marksheets or incomplete semester PDFs",
        detail: "Back-paper marksheets and final consolidated sheets should both be clear, upright scans with readable roll numbers.",
    },
    {
        title: "Missing the renewal window later",
        detail: "A pharmacist certificate is not permanent without renewal. Track your state's renewal schedule on the SPC portal to keep your registration active.",
    },
];

const FAQS = [
    {
        q: "Do B.Pharm graduates need a 500-hour hospital training certificate like D.Pharm students?",
        a: "No. Under PCI rules, D.Pharm candidates must complete 500 hours of practical training before registration. B.Pharm graduates do not need a separate 500-hour certificate because industrial or hospital training is already built into the 4-year degree.",
    },
    {
        q: "How much does State Pharmacy Council registration cost in India?",
        a: "Fees depend on your state council, but most portals charge between Rs 1,000 and Rs 5,000 online. Some states charge extra for late renewal, domicile transfer, or duplicate certificates.",
    },
    {
        q: "Can I apply for pharmacist registration with a provisional degree certificate?",
        a: "Yes. Most State Pharmacy Councils accept a university provisional degree certificate along with all 8 semester marksheets until your original convocation degree arrives. Check your state portal before submitting.",
    },
    {
        q: "How long does it take to get the pharmacist registration certificate?",
        a: "Processing time varies by state and verification backlog. Online scrutiny plus document verification commonly takes 2 to 8 weeks, though busy state councils can take longer during final-year result season.",
    },
    {
        q: "Is DigiPharmed registration mandatory after getting the State Council certificate?",
        a: "DigiPharmed (digipharmed.pci.gov.in) links pharmacists to the digital Healthcare Professional Registry (HPR). After receiving your state registration number, create and link your DigiPharmed profile so your credentials stay verifiable online.",
    },
];

export default function PharmacistRegistrationPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "Pharmacist Registration After B.Pharm", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Pharmacist Registration After B.Pharm (2026 Guide)",
                    description:
                        "7 online State Pharmacy Council steps, exact document checklist, Rs 1,000-5,000 fees, B.Pharm vs D.Pharm rules, and DigiPharmed HPR setup.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-17",
                    dateModified: "2026-12-31",
                    reviewedBy: "PharmaCode Academic Editorial Board",
                    citations: ["https://www.pci.nic.in/", "https://digipharmed.pci.gov.in/"],
                    about: [
                        "Pharmacist Registration in India",
                        "State Pharmacy Council",
                        "Pharmacy Act 1948",
                        "DigiPharmed",
                    ],
                    keywords: [
                        "pharmacist registration after B.Pharm",
                        "State Pharmacy Council documents",
                        "DigiPharmed HPR registration",
                        "pharmacist license fees India",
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
                <span className="inline-block px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-[11px] font-bold uppercase tracking-wider mb-3">
                    Pharmacy Act 1948 · License Guide
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    Pharmacist Registration After B.Pharm (2026 Step-by-Step Guide)
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-[1.7] mb-3">
                    Passing your Semester 8 exam does not automatically make you a Registered Pharmacist. Under the Pharmacy Act, 1948, you have to register with your State Pharmacy Council (SPC) before you can legally dispense medicines, open a medical store, or apply for government pharmacist jobs.
                </p>
                <p className="font-sans text-[12.5px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 31, 2026 · Reviewed by PharmaCode Academic Editorial Board
                </p>

                <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-[#F1F5F9]">
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">Typical Fee</dt>
                        <dd className="font-display text-[17px] font-black text-[#1A2B6B] mt-0.5">Rs 1k – 5k</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">500-hr Training</dt>
                        <dd className="font-display text-[17px] font-black text-[#047857] mt-0.5">Not Needed</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">Provisional Cert</dt>
                        <dd className="font-display text-[17px] font-black text-[#1A2B6B] mt-0.5">Usually OK</dd>
                    </div>
                    <div>
                        <dt className="font-sans text-[11.5px] text-[#64748B]">Typical Time</dt>
                        <dd className="font-display text-[17px] font-black text-[#1A2B6B] mt-0.5">2 – 8 Weeks</dd>
                    </div>
                </dl>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-3">
                    How do you apply for a pharmacist license after B.Pharm?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-[1.7] bg-[#F0FDFA] border-l-4 border-[#059669] p-4 rounded-r-xl">
                    Register online on your State Pharmacy Council portal using a PCI-approved B.Pharm degree or provisional certificate, upload all semester marksheets plus ID and domicile proofs, pay the state fee (usually Rs 1,000–5,000), attend document verification if scheduled, and link your license number on DigiPharmed HPR.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-4">
                    7-step State Pharmacy Council registration process
                </h2>
                <ol className="list-decimal pl-5 space-y-3 font-sans text-[14.5px] text-[#334155] leading-[1.7]">
                    <li>Check on <cite className="not-italic font-medium">pci.nic.in</cite> that your college held PCI approval under Section 12 of the Pharmacy Act for your admission batch.</li>
                    <li>Open the official website of your State Pharmacy Council (such as UPPC, Maharashtra SPC, Bihar SPC, or your home state council).</li>
                    <li>Sign up with your mobile number and email ID, then complete the online pharmacist registration form carefully.</li>
                    <li>Upload clear scans of all 8 semester marksheets, provisional or final degree, Aadhaar/ID, and domicile certificate (if required).</li>
                    <li>Pay the state fee online (generally Rs 1,000 to Rs 5,000) and download the payment receipt and acknowledgement slip.</li>
                    <li>Carry your original documents for physical verification at the SPC office if your state schedules an in-person slot.</li>
                    <li>After your registration number is issued, sign in to DigiPharmed (<cite className="not-italic font-medium">digipharmed.pci.gov.in</cite>) and link your Healthcare Professional Registry (HPR) profile.</li>
                </ol>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-4">
                    Required documents checklist
                </h2>
                <ul className="space-y-2.5 font-sans text-[14.5px] text-[#334155] leading-[1.6]">
                    {DOCUMENTS.map((doc) => (
                        <li key={doc} className="flex items-start gap-2.5">
                            <CheckCircle2 size={17} className="text-[#10B981] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{doc}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-3">
                    B.Pharm vs D.Pharm pharmacist registration rules
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-[1.65] mb-4">
                    Students often confuse diploma rules with degree rules. B.Pharm graduates do not need a separate 500-hour hospital training certificate.
                </p>

                {/* Mobile cards (no horizontal slider) */}
                <div className="sm:hidden space-y-2.5">
                    {COMPARISON.map((row) => (
                        <div key={row.item} className="rounded-xl border border-[#E2E8F0] bg-white p-3.5">
                            <div className="font-display text-[14px] font-bold text-[#1A2B6B] mb-2">{row.item}</div>
                            <dl className="space-y-1 text-[13px]">
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#64748B]">B.Pharm:</dt>
                                    <dd className="font-medium text-[#047857] text-right">{row.bpharm}</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                    <dt className="text-[#64748B]">D.Pharm:</dt>
                                    <dd className="text-[#334155] text-right">{row.dpharm}</dd>
                                </div>
                            </dl>
                        </div>
                    ))}
                </div>

                {/* Desktop table */}
                <div className="hidden sm:block rounded-xl border border-[#E2E8F0] overflow-hidden bg-white">
                    <table className="w-full text-left border-collapse text-[14px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#1A2B6B] font-display font-bold border-b border-[#E2E8F0]">
                                <th className="p-3.5">Requirement</th>
                                <th className="p-3.5">B.Pharm</th>
                                <th className="p-3.5">D.Pharm</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {COMPARISON.map((row) => (
                                <tr key={row.item}>
                                    <td className="p-3.5 font-medium text-[#1A2B6B]">{row.item}</td>
                                    <td className="p-3.5 font-medium text-[#047857]">{row.bpharm}</td>
                                    <td className="p-3.5">{row.dpharm}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-4">
                    5 common mistakes that delay approval
                </h2>
                <div className="space-y-2.5">
                    {COMMON_MISTAKES.map((m) => (
                        <div key={m.title} className="rounded-xl border border-[#E2E8F0] bg-white p-4 flex items-start gap-3">
                            <AlertCircle size={18} className="text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                            <div>
                                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-0.5">{m.title}</h3>
                                <p className="font-sans text-[13.5px] text-[#475569] leading-[1.6]">{m.detail}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-3">
                    Reality checks most registration guides skip
                </h2>
                <p className="font-sans text-[14.5px] text-[#475569] leading-[1.65] mb-4">
                    Quick notes from what B.Pharm graduates actually run into after final-year results:
                </p>
                <div className="space-y-2.5">
                    <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#065F46] mb-1">
                            1. You do not need this license for most pharma company jobs
                        </h3>
                        <p className="font-sans text-[14px] text-[#064E3B] leading-[1.65]">
                            Recruiters in QA, QC, Production, Pharmacovigilance, Medical Coding, and Clinical Research hire B.Pharm freshers with your degree and marksheets alone. Registration is mainly required for dispensing, opening a medical store, and government or hospital pharmacist posts.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            2. Do not wait a year for the convocation degree
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Most State Councils let you apply with your university provisional certificate and all 8 semester marksheets. Check your state portal rules so you do not sit idle for months.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            3. Studying outside your home state adds extra paperwork
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Even with a PCI-approved college, applying in a different state usually triggers domicile checks or transfer/NOC steps. Keep those ready before booking a verification slot.
                        </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                        <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                            4. Skip middlemen and apply yourself
                        </h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.65]">
                            Agents often register applications using their own email or phone number, which locks you out of SMS alerts, correction requests, and DigiPharmed OTPs later. Always submit on the official portal and save every PDF receipt.
                        </p>
                    </div>
                </div>
            </section>

            <section className="mb-10 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    Applying for jobs while waiting for your license?
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed mb-3.5">
                    Most industry roles in QA, QC, Pharmacovigilance, and Clinical Research do not wait for your retail license. You can start applying right after results.
                </p>
                <div className="flex flex-wrap gap-2.5">
                    <Link
                        href="/career/"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1A2B6B] px-4 py-2 font-display text-[13.5px] font-bold text-white hover:bg-[#283E8E] transition-colors"
                    >
                        B.Pharm Career Roadmap
                    </Link>
                    <Link
                        href="/blog/bpharm-jobs-fresher-salary-india-2026/"
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 font-display text-[13.5px] font-bold text-[#1A2B6B] hover:bg-[#F1F5F9] transition-colors"
                    >
                        Fresher Salary Guide (2026)
                    </Link>
                </div>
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
                    <BookOpen size={16} aria-hidden="true" /> Official portals cited
                </h3>
                <ul className="space-y-1.5 text-[13px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                        <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#047857] hover:underline">
                            pci.nic.in — Pharmacy Act 1948 &amp; State Council Directory
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">DigiPharmed Portal:</cite>{" "}
                        <a href="https://digipharmed.pci.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#047857] hover:underline">
                            digipharmed.pci.gov.in — Healthcare Professional Registry (HPR)
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner campaign="pharmacist-license-registration-india-state-pharmacy-council_banner" />
        </article>
    );
}
