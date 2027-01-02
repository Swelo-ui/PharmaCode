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
    title: "5 Regulatory Affairs & GCP Study Options: Fees and Certificates",
    description:
        "Compare five regulatory and clinical research study options, check certificate terms and fees, and learn how to list completed training on a CV.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "B.Pharm regulatory affairs fresher resume",
    ],
    ...buildSocialMetadata({
        title: "5 Regulatory Affairs & GCP Study Options: Fees and Certificates | PharmaCode",
        description:
            "Compare five regulatory and clinical research study options, check certificate terms and fees, and learn how to list completed training on a CV.",
        path: PAGE_PATH,
        imageAlt: "Regulatory affairs and GCP training options",
        type: "article",
    }),
};

const STUDY_OPTIONS = [
    {
        name: "1. ICH Good Clinical Practice (GCP) E6(R3) Training",
        provider: "The Global Health Network (TGHN)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Latest ICH E6(R3) principles for designing, conducting, recording, and reporting human trials",
            "Investigator site responsibilities, informed consent, and essential trial documents",
            "Data integrity and inspection readiness expectations required for regulatory submissions",
        ],
        howToGet:
            "Check the E6 revision and whether your institution accepts this training.",
    },
    {
        name: "2. Introduction to Good Clinical Laboratory Practice (GCLP)",
        provider: "The Global Health Network (TGHN)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Regulatory expectations for laboratories handling clinical trial biological samples",
            "Quality assurance, SOP control, and audit-ready lab documentation",
            "How GCLP protects sample reliability before data goes into regulatory dossiers",
        ],
        howToGet:
            "Check whether the laboratory module includes a graded assessment.",
    },
    {
        name: "3. Introduction to Data Management for Clinical Research Studies",
        provider: "The Global Health Network (TGHN)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Secure data handling and compliance throughout the clinical data lifecycle",
            "Maintaining traceable, error-checked datasets for regulatory review",
            "Practical roles and responsibilities between site staff and data managers",
        ],
        howToGet:
            "Look for exercises on identifying discrepancies and documenting corrections.",
    },
    {
        name: "4. Introduction to Clinical Research",
        provider: "The Global Health Network (TGHN)",
        url: "https://globalhealthtrainingcentre.tghn.org/",
        whatYouLearn: [
            "Why and how clinical studies are carried out under ethical and regulatory oversight",
            "Core study designs, informed consent, and patient protection fundamentals",
            "How ethics review protects study participants",
        ],
        howToGet:
            "Check the prerequisites and whether completion is recorded in your profile.",
    },
    {
        name: "5. Drug Safety & Pharmacovigilance Basics",
        provider: "WHO-UMC (Uppsala Monitoring Centre)",
        url: "https://learning.who-umc.org/main_catalog",
        whatYouLearn: [
            "Adverse drug reaction (ADR) reporting workflows and post-marketing drug safety",
            "WHO-UMC causality assessment categories used in global regulatory reporting",
            "Signal detection fundamentals relevant to both PV and Regulatory Affairs teams",
        ],
        howToGet:
            "Check individual module terms; access and certificates can vary across the catalogue.",
    },
];

const PLATFORM_TERMS = [
    {
        platform: "US FDA CDERLearn & SBIA Learn",
        learningCost: "Free resources",
        certStatus: "No generic resume diploma",
        verdict: "Use for real IND, NDA, ANDA & cGMP knowledge directly from the FDA.",
    },
    {
        platform: "SWAYAM–NPTEL (CDSCO / CDSA)",
        learningCost: "Free resources",
        certStatus: "Check the current exam fee",
        verdict: "Look for a current course on Indian clinical trial regulations.",
    },
    {
        platform: "Alison (Pharma & Validation)",
        learningCost: "Free to study",
        certStatus: "Paid PDF download",
        verdict: "Good revision, but downloading the CPD certificate costs money.",
    },
    {
        platform: "OpenWHO",
        learningCost: "Free resources",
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
        q: "How do I check if a course includes a free certificate?",
        a: "Check the provider’s course page for eligibility, assessment rules and a separate certificate fee. If the terms are unclear, contact the provider before enrolling.",
    },
    {
        q: "Does free CTD/eCTD training include a certificate?",
        a: "Check each course individually. Free study materials do not necessarily include a graded exam or a certificate.",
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
        a: "List only completed courses. Include the exact course title, provider, date and one task you can explain in an interview.",
    },
];

export default function FreeRegulatoryAffairsCoursesPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "Regulatory & GCP Training", href: PAGE_PATH },
    ];

    return (
        <div className="w-full overflow-x-hidden bg-[#F8FAFF]">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "5 Regulatory Affairs & GCP Study Options: Fees and Certificates",
                    description:
                        "Compare five regulatory and clinical research study options, check certificate terms and fees, and learn how to list completed training on a CV.",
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
                badgeLabel="Regulatory Affairs & Compliance"
                badgeIcon={Award}
                titleLine1="5 Regulatory & GCP Study Options"
                titleHighlight="Certificate Requirements"
                titleHighlightColor="#A7F3D0"
                titleLine3="& Fees to Check"
                summary="Compare five regulatory and clinical research study options, check certificate terms and fees, and learn how to list completed training on a CV."
                metaLine="By PharmaCode · Updated Dec 31, 2026"
                features={[
                    { icon: Award, label: "5 Study Options", color: "#A7F3D0" },
                    { icon: AlertTriangle, label: "Fee Checklist", color: "#FCD34D" },
                    { icon: FileCheck, label: "Resume Bullet Format", color: "#93C5FD" },
                    { icon: ShieldCheck, label: "Interview Q&A", color: "#F9A8D4" },
                ]}
                primaryCta={{ label: "Compare Study Options", href: "#verified-courses" }}
                secondaryCta={{ label: "Read Full RA Guide", href: RA_GUIDE_URL }}
                toc={[
                    { id: "verified-courses", label: "Study Options" },
                    { id: "not-free", label: "Fee Reality Check" },
                    { id: "resume", label: "Resume Format" },
                    { id: "interview", label: "Interview Q&A" },
                    { id: "faq", label: "FAQs" },
                ]}
            />

            <article className="mx-auto max-w-[960px] px-4 sm:px-8 py-8 sm:py-12 space-y-12">
                <section>
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                        How can I check whether a course includes a free certificate?
                    </h2>
                    <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-white border border-[#A7F3D0] border-l-4 border-l-[#10B981] p-5 rounded-r-2xl shadow-sm">
                        Check the current course listing for three separate costs: access to lessons, the assessment and the certificate itself. A free course may charge for the exam or document. If the provider does not state the terms, ask before enrolling or adding the course to your CV.
                    </p>
                </section>

                <section id="verified-courses" className="space-y-5">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B]">
                        Five Topics to Explore in Provider Catalogues
                    </h2>
                    {STUDY_OPTIONS.map((course) => (
                        <div key={course.name} className="p-5 sm:p-6 rounded-2xl border border-[#DDE6FF] bg-white shadow-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <span className="font-sans text-[12px] font-bold text-[#4C6EF5] uppercase tracking-wide">
                                    {course.provider}
                                </span>
                            </div>

                            <h3 className="font-display text-[18px] font-bold text-[#1A2B6B] mb-2">
                                {course.name}
                            </h3>

                            <ul className="space-y-1.5 mb-4">
                                {course.whatYouLearn.map((item) => (
                                    <li key={item} className="flex items-start gap-2 font-sans text-[14px] text-[#334155] leading-relaxed">
                                        <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-1" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <p className="font-sans text-[13.5px] text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3.5 leading-relaxed mb-4">
                                <strong className="text-[#1A2B6B]">What to check:</strong> {course.howToGet}
                            </p>

                            <a
                                href={course.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-[44px] items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A2B6B] text-white text-[13.5px] font-semibold hover:bg-[#23388A] transition-colors"
                            >
                                Visit provider catalogue <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    ))}
                </section>

                <section id="not-free">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-2 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0" />
                        Course Access and Certificate Terms to Check
                    </h2>
                    <div className="sm:hidden space-y-2.5">
                        {PLATFORM_TERMS.map((row) => (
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
                                {PLATFORM_TERMS.map((row) => (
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
• [Exact completed course title] — [Provider], [Month and year]
  [Task you completed or skill you practiced]`}
                        accentColor="#059669"
                        label="Copy"
                    />
                </section>

                <section id="interview">
                    <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-4">
                        4 Practice Interview Questions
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
                        Provider Links
                    </h2>
                    <ul className="list-disc pl-5 space-y-1.5 font-sans text-[13.5px] text-[#475569]">
                        <li><cite>The Global Health Network</cite>: <a href="https://globalhealthtrainingcentre.tghn.org/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">Global Health Training Centre</a></li>
                        <li><cite>WHO Uppsala Monitoring Centre</cite>: <a href="https://learning.who-umc.org/main_catalog" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">WHO-UMC E-Learning Catalog</a></li>
                        <li><cite>U.S. FDA</cite>: <a href="https://www.fda.gov/training-and-continuing-education/cderlearn" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">CDERLearn Reference Hub</a></li>
                        <li><cite>NPTEL / SWAYAM (CDSCO &amp; CDSA)</cite>: <a href="https://swayam.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">SWAYAM Official Portal</a></li>
                        <li><cite>OpenWHO</cite>: <a href="https://openwho.org/" target="_blank" rel="noopener noreferrer" className="text-[#4C6EF5] hover:underline">Open Learning Platform (No Certificates)</a></li>
                    </ul>
                </section>

                <PlayStoreBanner campaign="free-regulatory-affairs-courses-with-certificate_banner" />
            </article>
        </div>
    );
}
