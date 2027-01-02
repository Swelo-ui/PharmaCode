import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema, faqSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { BookOpen, CheckCircle2, ExternalLink } from "lucide-react";

const PAGE_PATH = "/blog/free-clinical-research-courses-with-certificate/";

export const metadata: Metadata = {
    title: "Free Clinical Research & ICH-GCP Courses with Certificate (2026)",
    description:
        "Verified free online Clinical Research and ICH-GCP courses with certificates for B.Pharm and M.Pharm students: NIDA CTN GCP, Global Health Network ICH-GCP E6(R3) & Introduction to Clinical Research.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "free clinical research courses with certificate",
        "free ICH GCP certificate online",
        "NIDA GCP training free certificate",
        "Global Health Network ICH GCP E6 R3",
        "clinical research courses for B.Pharm freshers",
        "free CRA training India",
    ],
    ...buildSocialMetadata({
        title: "Free Clinical Research & ICH-GCP Courses with Certificate (2026)",
        description:
            "Real, zero-fee Clinical Research and Good Clinical Practice (ICH-GCP) certificate courses from NIDA and The Global Health Network.",
        path: PAGE_PATH,
        imageAlt: "Free Clinical Research and ICH-GCP Courses with Certificate",
        type: "article",
    }),
};

const COURSES = [
    {
        name: "ICH Good Clinical Practice E6(R3)",
        provider: "The Global Health Network (Global Health Training Centre)",
        duration: "~180 minutes (8 self-paced modules)",
        passingScore: "80% in final quiz",
        url: "https://globalhealthtrainingcentre.tghn.org/elearning/",
        notes:
            "Updated for ICH-GCP E6(R3) guidelines covering clinical trial safety, data integrity, and applied ethics. Once you score 80% or higher on the quiz, the certificate saves directly to your profile.",
    },
    {
        name: "Good Clinical Practice (GCP) Training",
        provider: "NIDA Clinical Trials Network (NIH, USA)",
        duration: "~4 to 6 hours (12 self-paced modules)",
        passingScore: "80% per module quiz (retakes allowed)",
        url: "https://gcp.nidatraining.org/",
        notes:
            "Widely accepted by hospitals, CROs, and academic sites because it meets NIH-funded trial requirements. Covers IRBs, Informed Consent, Adverse Events, Research Misconduct, and INDs. Certificate stays valid for 3 years.",
    },
    {
        name: "Introduction to Clinical Research",
        provider: "The Global Health Network (TGHN)",
        duration: "~45 minutes",
        passingScore: "80% in end-of-course quiz",
        url: "https://globalhealthtrainingcentre.tghn.org/elearning/",
        notes:
            "Short starter course explaining basic clinical study designs, why trials are run, and ethical oversight. Good first step before attempting the full E6(R3) GCP course.",
    },
];

const FAQS = [
    {
        q: "Are NIDA and Global Health Network GCP certificates accepted by CROs in India?",
        a: "Most Indian CROs and hospital ethics committees recognize NIDA CTN and Global Health Network certificates for entry-level CRC, CTA, and CRA interviews as proof that you understand ICH-GCP basics. Individual sponsors running commercial trials may still ask you to complete their own TransCelerate-recognized GCP module after joining.",
    },
    {
        q: "Do these clinical research courses charge any hidden fee for the PDF certificate?",
        a: "No. Both NIDA (gcp.nidatraining.org) and The Global Health Network (globalhealthtrainingcentre.tghn.org) issue downloadable certificates at zero cost once you pass the quiz with at least 80%.",
    },
    {
        q: "Which semester should B.Pharm students complete a GCP certificate?",
        a: "Semester 6, 7, or 8 is ideal because you have already studied basic pharmacology and regulatory subjects, and you can list the certificate during campus placements or walk-in interviews.",
    },
];

export default function FreeClinicalResearchCoursesPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "Free Clinical Research & GCP Courses", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "Free Clinical Research & ICH-GCP Courses with Certificate (2026)",
                    description:
                        "Verified free Clinical Research and ICH-GCP certificate courses from NIDA Clinical Trials Network and The Global Health Network for pharmacy students.",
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
                    Verified Free Certificates · Clinical Research
                </span>
                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    Free Clinical Research &amp; ICH-GCP Courses with Certificates (2026)
                </h1>
                <p className="font-sans text-[15px] text-[#475569] leading-relaxed mb-3">
                    If you are applying for Clinical Research Coordinator (CRC), Clinical Trial Assistant (CTA), or CRA trainee jobs after B.Pharm, almost every interviewer asks whether you know ICH-GCP. You do not need to pay ₹15,000 to a private institute just to get a starter certificate. Two public research platforms issue verifiable GCP certificates completely free.
                </p>
                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 17, 2026 · Updated: Dec 17, 2026 · Checked against official portals
                </p>
            </header>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    Which free online courses give a real ICH-GCP certificate?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#059669] p-4 rounded-r-xl">
                    The two most widely accepted zero-cost options are the NIDA Clinical Trials Network Good Clinical Practice course (gcp.nidatraining.org) and The Global Health Network ICH-GCP E6(R3) course (globalhealthtrainingcentre.tghn.org). Both require an 80% quiz score and let you download a PDF certificate immediately without paying.
                </p>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Quick Comparison of Free Clinical Research Courses
                </h2>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F0FDFA] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Course</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Provider</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Time Needed</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Pass Score</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            {COURSES.map((c) => (
                                <tr key={c.name}>
                                    <td className="p-3.5 font-semibold text-[#1A2B6B]">{c.name}</td>
                                    <td className="p-3.5">{c.provider}</td>
                                    <td className="p-3.5">{c.duration}</td>
                                    <td className="p-3.5 font-semibold text-[#059669]">{c.passingScore}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10 space-y-5">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B]">
                    Step-by-Step Details &amp; Direct Links
                </h2>
                {COURSES.map((c, idx) => (
                    <div key={c.name} className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-2xs">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#059669] mb-1">
                            Option {idx + 1} · {c.provider}
                        </div>
                        <h3 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">{c.name}</h3>
                        <p className="font-sans text-[14px] text-[#475569] leading-relaxed mb-3">{c.notes}</p>
                        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#F1F5F9] text-[13px]">
                            <span className="font-sans text-[#64748B]">
                                Duration: <strong className="text-[#1A2B6B]">{c.duration}</strong>
                            </span>
                            <a
                                href={c.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-bold text-[#059669] hover:underline"
                            >
                                Open Official Portal <ExternalLink size={14} />
                            </a>
                        </div>
                    </div>
                ))}
            </section>

            <section className="mb-10 rounded-[16px] border border-[#DBEAFE] bg-[#F8FAFF] p-5 sm:p-6">
                <h2 className="font-display text-[19px] font-bold text-[#1A2B6B] mb-2">
                    What to study alongside your GCP certificate
                </h2>
                <p className="font-sans text-[14px] text-[#475569] leading-relaxed mb-3">
                    A certificate gets your resume shortlisted, but interviews test whether you can explain Source Document Verification (SDV), 24-hour SAE reporting, and Trial Master File (TMF) workflows. You can read our free{" "}
                    <Link href="/blog/cro-operations-manual/" className="font-semibold text-[#2563EB] hover:underline">
                        15-Chapter CRO Operations Manual
                    </Link>{" "}
                    or check{" "}
                    <Link href="/blog/clinical-data-management-guide/" className="font-semibold text-[#2563EB] hover:underline">
                        Clinical Data Management (CDM) Guide
                    </Link>{" "}
                    for interview prep.
                </p>
                <ul className="space-y-1.5 text-[13.5px] font-sans text-[#334155]">
                    <li className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-[#10B981] shrink-0" />
                        <span>Learn the 13 core principles of ICH-GCP and Informed Consent form elements.</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <CheckCircle2 size={15} className="text-[#10B981] shrink-0" />
                        <span>Practice ALCOA+ attributes (Attributable, Legible, Contemporaneous, Original, Accurate).</span>
                    </li>
                </ul>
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
                    <BookOpen size={16} /> Official Sources Cited
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">The Global Health Network:</cite>{" "}
                        <a href="https://globalhealthtrainingcentre.tghn.org/elearning/" target="_blank" rel="noopener noreferrer" className="text-[#059669] hover:underline">
                            globalhealthtrainingcentre.tghn.org/elearning/
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">NIDA Clinical Trials Network (NIH):</cite>{" "}
                        <a href="https://gcp.nidatraining.org/" target="_blank" rel="noopener noreferrer" className="text-[#059669] hover:underline">
                            gcp.nidatraining.org/
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner campaign="free-clinical-research-courses-with-certificate_banner" />
        </div>
    );
}
