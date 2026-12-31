import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GuideHero } from "@/components/GuideHero";
import { CopyCodeBlock } from "@/components/CopyCodeBlock";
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
    FileCheck,
    ShieldCheck,
} from "lucide-react";

const PAGE_PATH = "/blog/free-regulatory-affairs-courses-with-certificate/";
const RA_GUIDE_URL = "/blog/regulatory-affairs-complete-guide/";
const PV_COURSES_URL = "/blog/free-pharmacovigilance-courses-who-umc/";
const CR_COURSES_URL = "/blog/free-clinical-research-courses-with-certificate/";

export const metadata: Metadata = {
    title: "5 Free Regulatory & GCP Courses With Real Certificate (2026)",
    description:
        "Verified ₹0 PDF certificates only: TGHN ICH GCP E6(R3), GCLP, Data Management, Clinical Research & WHO-UMC. Includes CV bullets, interview Q&A, plus FDA/NPTEL/Alison fee check.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "free regulatory affairs courses with certificate",
        "free ICH GCP E6 R3 certificate course",
        "GCLP free online course with certificate",
        "WHO UMC free certificate courses",
        "pharmaceutical regulatory compliance free certificate",
        "CDSCO NPTEL regulatory affairs certificate fee",
        "OpenWHO certificate update 2026",
        "B.Pharm regulatory affairs fresher resume",
    ],
    ...buildSocialMetadata({
        title: "5 Free Regulatory & GCP Courses With Real Certificate (2026) | PharmaCode",
        description:
            "5 verified pharma compliance courses that genuinely issue a ₹0 certificate, CV wording guide, interview Q&A, and fee check on FDA CDERLearn, CDSCO/NPTEL, Alison & OpenWHO.",
        path: PAGE_PATH,
        imageAlt: "5 Free Regulatory, GCP, GCLP and Drug Safety Courses With Verified Certificates",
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

const INTERVIEW_QA = [
    {
        q: "What changed in ICH GCP E6(R3) compared to E6(R2)?",
        a: "E6(R3) adopts a more flexible, quality-by-design approach built around fit-for-purpose data integrity and modern digital clinical trials rather than rigid one-size-fits-all checklists.",
    },
    {
        q: "Why does GCLP matter to a Regulatory Affairs team?",
        a: "If clinical laboratory samples lack traceable chain-of-custody, SOP control, or calibration records, regulators can reject the biomarker or PK endpoint data during dossier review.",
    },
    {
        q: "What are the 4 minimum criteria for a valid ICSR?",
        a: "An identifiable patient, an identifiable reporter, a suspect medicinal product, and an adverse event or reaction.",
    },
    {
        q: "How do NDCT Rules 2019 affect clinical trials in India?",
        a: "They govern ethics committee registration, clinical trial approval timelines, BA/BE studies, and post-trial access under CDSCO using online portals like SUGAM and CTRI.",
    },
];

const FAQS = [
    {
        q: "Which free courses actually give a ₹0 Regulatory & GCP certificate in 2026?",
        a: "The Global Health Network (TGHN) issues free printable PDF certificates (80%+ quiz score) for ICH GCP E6(R3), GCLP, Data Management for Clinical Research, and Introduction to Clinical Research. WHO-UMC also issues free completion certificates for its introductory pharmacovigilance modules.",
    },
    {
        q: "Is there any 100% free certificate course specifically for CTD/eCTD dossier writing?",
        a: "Not from official regulators. Bodies like US FDA CDERLearn and WHO publish free study material on drug review and CTD basics, while structured Indian regulatory courses like SWAYAM-NPTEL (CDSCO/CDSA) charge around ₹1,000 for the proctored certificate exam.",
    },
    {
        q: "Why did people say OpenWHO gives free certificates earlier?",
        a: "OpenWHO used to offer certificates, but after redesigning the platform it dropped both user registration and certificates. Its videos remain free for learning only.",
    },
    {
        q: "Does Alison give a free PDF certificate for its pharmaceutical courses?",
        a: "No. Alison lets you read course material and take assessments for free, but downloading the official digital or printed CPD certificate normally requires paying a fee.",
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
        <div className="w-full overflow-x-hidden bg-[#F8FAFF]">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "5 Free Regulatory & GCP Courses With Real Certificate (2026)",
                    description:
                        "Verified list of 5 pharma compliance, ICH GCP, GCLP, and drug safety courses that genuinely issue a ₹0 certificate, plus CV bullets, interview Q&A, and a fee check on popular RA portals.",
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

            <GuideHero
                breadcrumbs={breadcrumbs}
                gradient="linear-gradient(135deg, #0B2545 0%, #134E4A 52%, #059669 100%)"
                orbColorA="#6EE7B7"
                orbColorB="#93C5FD"
                badgeLabel="Verified ₹0 Certificates · Regulatory & Compliance"
                badgeIcon={Award}
                titleLine1="5 Free Regulatory & GCP Courses"
                titleHighlight="With Real ₹0 PDF Certificates"
                titleHighlightColor="#A7F3D0"
                titleLine3="Plus Honest Fee Reality Check"
                summary="If a blog promises a free certificate, you should actually download a PDF without pulling out a card. Here are five verified compliance, GCP, GCLP, and drug safety courses that give real ₹0 certificates, plus CV wording, interview Q&A, and a transparent fee check on FDA, NPTEL/CDSCO, Alison, and OpenWHO."
                metaLine="Written & verified by PharmaCode Academic Team · Updated Dec 31, 2026 · Checked against official portals"
                features={[
                    { icon: Award, label: "5 Verified ₹0 Certs", color: "#A7F3D0" },
                    { icon: AlertTriangle, label: "No Hidden Paywalls", color: "#FCD34D" },
                    { icon: FileCheck, label: "Resume Bullet Format", color: "#93C5FD" },
                    { icon: ShieldCheck, label: "Interview Q&A", color: "#F9A8D4" },
                ]}
                primaryCta={{ label: "See 5 Verified Free Courses", href: "#verified-courses" }}
                secondaryCta={{ label: "Read Full RA Guide", href: RA_GUIDE_URL }}
                toc={[
                    { id: "verified-courses", label: "5 Free Certificates" },
                    { id: "not-free", label: "Fee Reality Check" },
                    { id: "resume", label: "Resume Format" },
                    { id: "interview", label: "Interview Q&A" },
                    { id: "faq", label: "FAQs" },
                ]}
            />

            <main className="mx-auto max-w-[960px] px-4 sm:px-8 py-8 sm:py-12 space-y-12">
                <section>
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        Which free pharma regulatory courses give a real certificate without paying?
                    </h2>
                    <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-white border border-[#A7F3D0] border-l-4 border-l-[#10B981] p-5 rounded-r-2xl shadow-sm">
                        Five courses reliably issue a ₹0 downloadable certificate after completion: The Global Health Network (TGHN) offers four free certificates (ICH GCP E6(R3), GCLP, Data Management for Clinical Research, and Introduction to Clinical Research at 80%+ quiz score), and WHO-UMC offers free completion certificates on introductory pharmacovigilance modules.
                    </p>
                </section>

                <section id="verified-courses" className="space-y-5">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B]">
                        5 Courses With Verified ₹0 Certificates
                    </h2>
                    {REAL_FREE_CERTIFICATES.map((course) => (
                        <div key={course.name} className="p-5 sm:p-6 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm">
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
                                    <li key={item} className="flex items-start gap-2 font-sans text-[14px] text-[#334155] leading-relaxed">
                                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <p className="font-sans text-[13.5px] text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 leading-relaxed mb-4">
                                <strong className="text-[#1A2B6B]">How to claim your certificate:</strong> {course.howToGet}
                            </p>

                            <a
                                href={course.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A2B6B] text-white text-[13.5px] font-semibold hover:bg-[#23388A] transition-colors"
                            >
                                Start Free &amp; Get Certificate <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    ))}
                </section>

                <section id="not-free">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-2 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                        Popular RA Portals That Do NOT Give a Free Certificate
                    </h2>
                    <div className="sm:hidden space-y-2.5">
                        {NO_FREE_CERT_TABLE.map((row) => (
                            <div key={row.platform} className="rounded-2xl border border-[#FDE68A] bg-white p-4 shadow-sm">
                                <p className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">{row.platform}</p>
                                <div className="flex flex-wrap gap-2 mb-2">
                                    <span className="rounded-full bg-[#F0F4FF] px-2.5 py-0.5 font-sans text-[11.5px] font-semibold text-[#1A2B6B]">{row.learningCost}</span>
                                    <span className="rounded-full bg-[#FFFBEB] border border-[#FDE68A] px-2.5 py-0.5 font-sans text-[11.5px] font-bold text-[#B45309]">{row.certStatus}</span>
                                </div>
                                <p className="font-sans text-[13px] text-[#334155] leading-relaxed">{row.verdict}</p>
                            </div>
                        ))}
                    </div>
                    <div className="hidden sm:block rounded-2xl border border-[#FDE68A] bg-white shadow-sm overflow-hidden">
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
                                    <tr key={row.platform} className="border-b border-[#FEF3C7] last:border-0">
                                        <td className="py-3 px-4 font-semibold text-[#1A2B6B]">{row.platform}</td>
                                        <td className="py-3 px-4 whitespace-nowrap">{row.learningCost}</td>
                                        <td className="py-3 px-4 font-medium text-[#B45309]">{row.certStatus}</td>
                                        <td className="py-3 px-4">{row.verdict}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section id="resume" className="rounded-2xl border border-[#DDE6FF] bg-white p-5 sm:p-6 shadow-sm">
                    <h2 className="font-display text-[21px] sm:text-[24px] font-black text-[#1A2B6B] mb-2">
                        How to List These Certificates on a B.Pharm Fresher CV
                    </h2>
                    <p className="font-sans text-[14px] text-[#475569] mb-3">
                        Skip giant certificate badges and write two tight lines showing what you actually learned:
                    </p>
                    <CopyCodeBlock
                        title="Resume Certifications Template"
                        code={`CERTIFICATIONS
• ICH GCP E6(R3) Investigator Site Training — The Global Health Network (Score: 90%+)
• Introduction to Good Clinical Laboratory Practice (GCLP) — TGHN
• Drug Safety & ADR Reporting Basics — WHO Uppsala Monitoring Centre (UMC)`}
                        accentColor="#059669"
                        label="Copy"
                    />
                </section>

                <section id="interview">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        4 Interview Questions Recruiters Ask After Seeing These Certificates
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {INTERVIEW_QA.map((item) => (
                            <div key={item.q} className="p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm">
                                <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5">{item.q}</h3>
                                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">{item.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Link href={RA_GUIDE_URL} className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#4C6EF5] transition-colors min-h-[128px]">
                        <div>
                            <BookOpen className="w-5 h-5 text-[#4C6EF5] mb-2" />
                            <p className="font-display font-bold text-[15px] text-[#1A2B6B]">RA Complete Guide</p>
                            <p className="font-sans text-[12.5px] text-[#64748B] mt-1">20 sections on CDSCO, CTD, eCTD, NDA &amp; ANDA.</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#4C6EF5] mt-3">
                            Read Guide <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                    </Link>
                    <Link href={PV_COURSES_URL} className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#10B981] transition-colors min-h-[128px]">
                        <div>
                            <ShieldCheck className="w-5 h-5 text-[#10B981] mb-2" />
                            <p className="font-display font-bold text-[15px] text-[#1A2B6B]">Free PV Courses</p>
                            <p className="font-sans text-[12.5px] text-[#64748B] mt-1">WHO-UMC Uppsala free pharmacovigilance list.</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#059669] mt-3">
                            Open List <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                    </Link>
                    <Link href={CR_COURSES_URL} className="flex flex-col justify-between p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm hover:border-[#8B5CF6] transition-colors min-h-[128px]">
                        <div>
                            <CheckCircle2 className="w-5 h-5 text-[#8B5CF6] mb-2" />
                            <p className="font-display font-bold text-[15px] text-[#1A2B6B]">Free Clinical Research</p>
                            <p className="font-sans text-[12.5px] text-[#64748B] mt-1">NIDA CTN &amp; TGHN ICH-GCP certificate guides.</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#7C3AED] mt-3">
                            View Courses <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                    </Link>
                </section>

                <section id="faq">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-3">
                        {FAQS.map((faq) => (
                            <div key={faq.q} className="p-4 sm:p-5 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm">
                                <h3 className="font-display text-[15.5px] font-bold text-[#1A2B6B] mb-1.5">{faq.q}</h3>
                                <p className="font-sans text-[14px] text-[#475569] leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-2xl border border-[#DDE6FF] bg-white p-5 sm:p-6 shadow-sm">
                    <h2 className="font-display text-[16px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                        Official Sources Verified
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                        <li><cite>The Global Health Network</cite>: <a href="https://globalhealthtrainingcentre.tghn.org/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">Global Health Training Centre</a></li>
                        <li><cite>WHO Uppsala Monitoring Centre</cite>: <a href="https://learning.who-umc.org/main_catalog" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">WHO-UMC E-Learning Catalog</a></li>
                        <li><cite>U.S. FDA</cite>: <a href="https://www.fda.gov/training-and-continuing-education/cderlearn" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">CDERLearn Reference Hub</a></li>
                        <li><cite>NPTEL / SWAYAM (CDSCO &amp; CDSA)</cite>: <a href="https://swayam.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">SWAYAM Official Portal</a></li>
                        <li><cite>OpenWHO</cite>: <a href="https://openwho.org/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">Open Learning Platform (No Certificates)</a></li>
                    </ul>
                </section>

                <PlayStoreBanner />
            </main>
        </div>
    );
}
