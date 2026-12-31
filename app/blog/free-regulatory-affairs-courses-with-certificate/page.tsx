import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import {
    breadcrumbSchema,
    articleSchema,
    faqSchema,
    webPageSpeakableSchema,
} from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import {
    AlertTriangle,
    ArrowRight,
    Award,
    BookOpen,
    CheckCircle2,
    ExternalLink,
    ShieldCheck,
} from "lucide-react";

const PAGE_PATH = "/blog/free-regulatory-affairs-courses-with-certificate/";
const RA_GUIDE_URL = "/blog/regulatory-affairs-complete-guide/";
const PV_COURSES_URL = "/blog/free-pharmacovigilance-courses-who-umc/";
const CR_COURSES_URL = "/blog/free-clinical-research-courses-with-certificate/";

export const metadata: Metadata = {
    title: "5 Free Regulatory & GCP Courses With Real Certificate (2026)",
    description:
        "Only verified courses that actually give a ₹0 PDF certificate: TGHN ICH GCP E6(R3), GCLP, Data Management, Clinical Research & WHO-UMC. Plus FDA, CDSCO & Alison fee check.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "free regulatory affairs courses with certificate",
        "free ICH GCP E6 R3 certificate course",
        "GCLP free online course with certificate",
        "WHO UMC free certificate courses",
        "pharmaceutical regulatory compliance free certificate",
        "CDSCO NPTEL regulatory affairs certificate fee",
        "OpenWHO certificate update 2026",
        "B.Pharm regulatory affairs fresher certificate",
    ],
    ...buildSocialMetadata({
        title: "5 Free Regulatory & GCP Courses With Real Certificate (2026) | PharmaCode",
        description:
            "Step-by-step guide to 5 verified pharma compliance courses that genuinely issue a ₹0 certificate, plus which popular RA portals charge a fee or give no certificate.",
        path: PAGE_PATH,
        imageAlt:
            "5 Free Regulatory, GCP, GCLP and Drug Safety Courses With Verified Certificates",
        type: "article",
    }),
};

const REAL_FREE_CERTIFICATES = [
    {
        name: "1. ICH Good Clinical Practice (GCP) E6(R3) Training",
        provider: "The Global Health Network (TGHN)",
        duration: "8 modules (~180 min)",
        passScore: "80% on final quiz",
        certificateCost: "₹0 (Free printable PDF)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Latest ICH E6(R3) principles for designing, conducting, recording, and reporting human trials",
            "Investigator site responsibilities, informed consent, and essential trial documents",
            "Data integrity and inspection readiness expectations required for regulatory submissions",
        ],
        howToGet:
            "Create a free TGHN account, finish all 8 self-paced modules, score 80% or higher on the final assessment, and download your certificate directly from your profile dashboard.",
    },
    {
        name: "2. Introduction to Good Clinical Laboratory Practice (GCLP)",
        provider: "The Global Health Network (TGHN)",
        duration: "60 to 120 min",
        passScore: "80% on final quiz",
        certificateCost: "₹0 (Free printable PDF)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Regulatory expectations for laboratories handling clinical trial biological samples",
            "Quality assurance, SOP control, and audit-ready lab documentation",
            "How GCLP protects sample reliability before data goes into regulatory dossiers",
        ],
        howToGet:
            "Enroll with your free TGHN account under Study Implementation & Operations, complete the module, pass the quiz with 80%+, and download the PDF certificate immediately.",
    },
    {
        name: "3. Introduction to Data Management for Clinical Research Studies",
        provider: "The Global Health Network (TGHN)",
        duration: "Self-paced module",
        passScore: "80% on final quiz",
        certificateCost: "₹0 (Free printable PDF)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Secure data handling and compliance throughout the clinical data lifecycle",
            "Maintaining traceable, error-checked datasets that regulators accept during review",
            "Practical roles and responsibilities between site staff and data managers",
        ],
        howToGet:
            "Complete the self-paced eLearning lessons on TGHN, score 80% or above on the quiz, and save the generated certificate for your CV or LinkedIn.",
    },
    {
        name: "4. Introduction to Clinical Research",
        provider: "The Global Health Network (TGHN)",
        duration: "1 module (~45 min)",
        passScore: "80% on final quiz",
        certificateCost: "₹0 (Free printable PDF)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Why and how clinical studies are carried out under ethical and regulatory oversight",
            "Core study designs, informed consent, and patient protection fundamentals",
            "Good quick starter certificate if you are in B.Pharm 2nd or 3rd year",
        ],
        howToGet:
            "Open the course on TGHN, read the single module (~45 min), pass the short quiz at 80%+, and download your certificate free.",
    },
    {
        name: "5. Drug Safety & Pharmacovigilance Basics",
        provider: "WHO-UMC (Uppsala Monitoring Centre)",
        duration: "Bite-sized self-paced modules",
        passScore: "Module completion & assessment",
        certificateCost: "₹0 (Free certificate of completion)",
        url: "https://learning.who-umc.org/main_catalog",
        whatYouLearn: [
            "Adverse drug reaction (ADR) reporting workflows and post-marketing drug safety",
            "WHO-UMC causality assessment categories used in global regulatory reporting",
            "Signal detection fundamentals relevant to both PV and Regulatory Affairs teams",
        ],
        howToGet:
            "Sign up for a free account on the WHO-UMC learning catalog, pick introductory pharmacovigilance modules, complete each quiz, and download your completion certificates.",
    },
];

const NO_FREE_CERT_TABLE = [
    {
        platform: "US FDA CDERLearn & SBIA Learn",
        learningCost: "100% free",
        certStatus: "No generic resume diploma",
        verdict: "Use for real IND, NDA, ANDA & cGMP knowledge directly from the FDA.",
    },
    {
        platform: "SWAYAM–NPTEL (CDSCO / CDSA)",
        learningCost: "100% free",
        certStatus: "~₹1,000 paid proctored exam",
        verdict: "Best Indian RA syllabus (NDCT Rules 2019, SUGAM, CTRI, Medical Devices/IVDs).",
    },
    {
        platform: "Alison (Pharma & Validation)",
        learningCost: "Free to study",
        certStatus: "Paid PDF download",
        verdict: "Good revision, but downloading the CPD certificate costs money.",
    },
    {
        platform: "OpenWHO",
        learningCost: "100% free",
        certStatus: "No certificates issued anymore",
        verdict: "OpenWHO removed registration and certificates; use only for reference videos.",
    },
];

const FAQS = [
    {
        q: "Which free courses actually give a ₹0 Regulatory & GCP certificate in 2026?",
        a: "The Global Health Network (TGHN) issues genuinely free printable PDF certificates (at 80%+ quiz score) for ICH GCP E6(R3), GCLP, Data Management for Clinical Research, and Introduction to Clinical Research. WHO-UMC also issues free completion certificates for its self-paced pharmacovigilance modules.",
    },
    {
        q: "Is there any 100% free certificate course specifically for CTD/eCTD dossier writing?",
        a: "Not from official regulators. Bodies like US FDA CDERLearn and WHO publish free study material on drug review and CTD basics, while structured Indian regulatory courses like SWAYAM-NPTEL (CDSCO/CDSA) charge around ₹1,000 for the proctored certificate exam. Avoid unverified sites promising paid miracle diplomas.",
    },
    {
        q: "Why did people say OpenWHO gives free certificates earlier?",
        a: "OpenWHO used to offer certificates, but after redesigning the platform it dropped both user registration and certificates. Its videos and slides remain free to read and watch, so do not spend hours expecting a certificate download there.",
    },
    {
        q: "Does Alison give a free PDF certificate for its pharmaceutical courses?",
        a: "No. Alison lets you read all course material and take assessments for free, but downloading the official digital or printed CPD certificate normally requires paying a fee.",
    },
    {
        q: "What should a B.Pharm fresher put on a resume for Regulatory Affairs?",
        a: "Pair 2 or 3 real ₹0 certificates (ICH GCP E6(R3), GCLP, and a WHO-UMC drug safety module) with genuine interview knowledge of CTD/eCTD Modules 1 to 5, NDA vs ANDA, NDCT Rules 2019, and CDSCO SUGAM workflows.",
    },
];

export default function FreeRegulatoryAffairsCoursesPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "Free Regulatory & GCP Certificates (2026)", href: PAGE_PATH },
    ];

    return (
        <article className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "5 Free Regulatory & GCP Courses With Real Certificate (2026)",
                    description:
                        "Verified list of 5 pharma compliance, ICH GCP, GCLP, and drug safety courses that genuinely issue a ₹0 certificate, plus a clear fee check on FDA CDERLearn, CDSCO/NPTEL, Alison, and OpenWHO.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-31",
                    dateModified: "2026-12-31",
                    imageUrl: "/og-image.png",
                })}
            />
            <JsonLd data={faqSchema(FAQS)} />
            <JsonLd
                data={webPageSpeakableSchema(
                    PAGE_PATH,
                    [".answer-block", ".article-summary"],
                    "2026-12-31T00:00:00+05:30",
                    "2026-12-31T00:00:00+05:30"
                )}
            />

            <Breadcrumb items={breadcrumbs} />

            <header className="mt-5 mb-8">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-bold uppercase tracking-wider">
                        <Award className="w-3.5 h-3.5" />
                        Verified ₹0 Certificates
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] text-[#4C6EF5] text-[11px] font-bold uppercase tracking-wider">
                        Regulatory &amp; Compliance
                    </span>
                </div>

                <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight mb-3">
                    5 Free Regulatory &amp; GCP Courses That Actually Give a Real ₹0 Certificate (2026)
                </h1>

                <p className="article-summary font-sans text-[15px] text-[#475569] leading-relaxed mb-4">
                    If a blog promises a &quot;free certificate&quot;, you should actually walk away with a downloadable PDF without pulling out a card. Below are five verified compliance, GCP, GCLP, and drug safety courses that issue real ₹0 certificates, followed by an honest fee check on popular RA portals like US FDA, NPTEL/CDSCO, Alison, and OpenWHO.
                </p>

                <p className="font-sans text-[12px] text-[#64748B]">
                    Published: Dec 31, 2026 · Updated: Dec 31, 2026 · Editorial Review: PharmaCode Team
                </p>
            </header>

            <section className="mb-9">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    Which free pharma regulatory courses give a real certificate without paying?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#ECFDF5] border-l-4 border-[#10B981] p-4 rounded-r-xl">
                    Five courses reliably issue a ₹0 downloadable certificate after completion: The Global Health Network (TGHN) offers four free certificates (ICH GCP E6(R3), GCLP, Data Management for Clinical Research, and Introduction to Clinical Research at 80%+ quiz score), and WHO-UMC offers free completion certificates on introductory pharmacovigilance modules.
                </p>
            </section>

            <section className="mb-10 space-y-6">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B]">
                    5 Courses With Verified ₹0 Certificates
                </h2>

                {REAL_FREE_CERTIFICATES.map((course) => (
                    <div
                        key={course.name}
                        className="p-5 sm:p-6 rounded-2xl border border-[#CBD5E1] bg-white"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <span className="font-sans text-[12px] font-bold text-[#4C6EF5] uppercase tracking-wide">
                                {course.provider}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[12px] font-bold">
                                {course.certificateCost}
                            </span>
                        </div>

                        <h3 className="font-display text-[18px] font-bold text-[#1A2B6B] mb-2">
                            {course.name}
                        </h3>

                        <p className="font-sans text-[13px] text-[#64748B] mb-3">
                            Duration: <strong className="text-[#334155]">{course.duration}</strong> · Pass Requirement:{" "}
                            <strong className="text-[#334155]">{course.passScore}</strong>
                        </p>

                        <ul className="space-y-1.5 mb-4">
                            {course.whatYouLearn.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-start gap-2 font-sans text-[14px] text-[#334155] leading-relaxed"
                                >
                                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="font-sans text-[13.5px] text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 leading-relaxed mb-4">
                            <strong className="text-[#1A2B6B]">How to claim your certificate:</strong>{" "}
                            {course.howToGet}
                        </p>

                        <a
                            href={course.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A2B6B] text-white text-[13px] font-semibold hover:bg-[#23388A] transition-colors"
                        >
                            Start Free &amp; Get Certificate <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                    </div>
                ))}
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    Popular RA Portals That Do NOT Give a Free Certificate
                </h2>
                <p className="font-sans text-[14px] text-[#475569] mb-4">
                    Many lists mix paid or no-certificate portals under &quot;free certificate&quot; headlines. Here is what actually happens when you finish each one:
                </p>

                <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-[#FFFBEB] text-[#1A2B6B] text-[13px] font-display">
                                <th className="py-3 px-4 border-b border-[#FDE68A]">Platform</th>
                                <th className="py-3 px-4 border-b border-[#FDE68A]">Course Access</th>
                                <th className="py-3 px-4 border-b border-[#FDE68A]">Certificate Reality</th>
                                <th className="py-3 px-4 border-b border-[#FDE68A]">Should You Take It?</th>
                            </tr>
                        </thead>
                        <tbody className="text-[13.5px] text-[#334155]">
                            {NO_FREE_CERT_TABLE.map((row) => (
                                <tr key={row.platform} className="border-b border-[#F1F5F9] last:border-0">
                                    <td className="py-3 px-4 font-semibold text-[#1A2B6B]">
                                        {row.platform}
                                    </td>
                                    <td className="py-3 px-4 whitespace-nowrap">{row.learningCost}</td>
                                    <td className="py-3 px-4 font-medium text-[#B45309]">
                                        {row.certStatus}
                                    </td>
                                    <td className="py-3 px-4 leading-relaxed">{row.verdict}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-3">
                    Which 3-Step Order Works Best for B.Pharm Freshers?
                </h2>
                <ol className="list-decimal pl-5 space-y-2.5 font-sans text-[14.5px] text-[#334155] leading-relaxed">
                    <li>
                        <strong>Weekend 1 (Get your core PDF certificate):</strong> Finish the TGHN <strong>ICH GCP E6(R3)</strong> course (8 modules, ~3 hours) and pass the quiz at 80%+.
                    </li>
                    <li>
                        <strong>Weekend 2 (Add lab &amp; safety credibility):</strong> Complete <strong>GCLP</strong> on TGHN plus one introductory drug safety course on <strong>WHO-UMC</strong>.
                    </li>
                    <li>
                        <strong>Before interviews (Add real RA knowledge):</strong> Read Indian regulatory basics (NDCT Rules 2019, CDSCO SUGAM) on SWAYAM–NPTEL and US generic drug review (ANDA) concepts on FDA CDERLearn. Pay the ~₹1,000 NPTEL exam fee only if you specifically want an official proctored Indian certificate on your CV.
                    </li>
                </ol>
            </section>

            <section className="mb-10 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                    href={RA_GUIDE_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#4C6EF5] transition-colors"
                >
                    <div>
                        <BookOpen className="w-5 h-5 text-[#4C6EF5] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            RA Complete Guide
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            20 sections on CDSCO, CTD, eCTD, NDA, ANDA &amp; interviews.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4C6EF5] mt-3">
                        Read Guide <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>

                <Link
                    href={PV_COURSES_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#10B981] transition-colors"
                >
                    <div>
                        <ShieldCheck className="w-5 h-5 text-[#10B981] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            Free PV Courses
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            WHO-UMC Uppsala free pharmacovigilance training list.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#059669] mt-3">
                        Open List <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>

                <Link
                    href={CR_COURSES_URL}
                    className="flex flex-col justify-between p-4 rounded-2xl border border-[#CBD5E1] bg-white hover:border-[#8B5CF6] transition-colors"
                >
                    <div>
                        <CheckCircle2 className="w-5 h-5 text-[#8B5CF6] mb-2" />
                        <p className="font-display font-bold text-[15px] text-[#1A2B6B]">
                            Free Clinical Research
                        </p>
                        <p className="font-sans text-[12.5px] text-[#64748B] mt-1">
                            NIDA CTN &amp; TGHN ICH-GCP certificate guides.
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#7C3AED] mt-3">
                        View Courses <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                </Link>
            </section>

            <section className="mb-10">
                <h2 className="font-display text-[21px] sm:text-[25px] font-black text-[#1A2B6B] mb-4">
                    Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                    {FAQS.map((faq) => (
                        <div
                            key={faq.q}
                            className="p-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]"
                        >
                            <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5">
                                {faq.q}
                            </h3>
                            <p className="font-sans text-[14px] text-[#475569] leading-relaxed">
                                {faq.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-10 p-5 rounded-2xl border border-[#E2E8F0] bg-white">
                <h2 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-2">
                    Official Sources Verified
                </h2>
                <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                    <li>
                        <cite>The Global Health Network</cite>:{" "}
                        <a
                            href="https://globalhealthtrainingcentre.tghn.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Global Health Training Centre (Free Certificate Courses)
                        </a>
                    </li>
                    <li>
                        <cite>WHO Uppsala Monitoring Centre</cite>:{" "}
                        <a
                            href="https://learning.who-umc.org/main_catalog"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            WHO-UMC E-Learning Catalog
                        </a>
                    </li>
                    <li>
                        <cite>U.S. FDA</cite>:{" "}
                        <a
                            href="https://www.fda.gov/training-and-continuing-education/cderlearn"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            CDERLearn Reference Hub
                        </a>
                    </li>
                    <li>
                        <cite>NPTEL / SWAYAM (with CDSCO &amp; CDSA)</cite>:{" "}
                        <a
                            href="https://swayam.gov.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            SWAYAM Official Portal
                        </a>
                    </li>
                    <li>
                        <cite>OpenWHO</cite>:{" "}
                        <a
                            href="https://openwho.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#4C6EF5] hover:underline"
                        >
                            Open Learning Platform (No Certificates)
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner />
        </article>
    );
}
