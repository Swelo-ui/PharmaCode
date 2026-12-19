import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { CopyEmailBox } from "@/components/CopyEmailBox";
import { FileText, AlertTriangle, BookOpen, Bot, ShieldAlert, Scale, Mail, Landmark, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
    title: "Terms of Service & Academic Disclaimer",
    description:
        "Terms of Service, acceptable use policy, and critical medical and academic disclaimers for PharmaCode and the PharmaHelper AI study tutor.",
    alternates: { canonical: absUrl("/terms/") },
    keywords: ["PharmaCode terms of service", "medical disclaimer pharmacy app", "Google Play 2026 compliance", "B.Pharm study terms"],
    ...buildSocialMetadata({
        title: "Terms of Service & Academic Disclaimer",
        description: "PCI B.Pharm NEP 2020 educational study terms, acceptable use policy, and critical medical disclaimers for PharmaCode.",
        path: "/terms/",
        imageAlt: "Terms of Service PharmaCode",
    }),
};

const OFFICIAL_PORTALS = [
    { label: "Pharmacy Council of India (PCI) — pci.gov.in", href: "https://pci.gov.in/" },
    { label: "Ministry of Education (NEP 2020) — education.gov.in", href: "https://www.education.gov.in/" },
    { label: "Department of Pharmaceuticals (Govt. of India) — pharma-dept.gov.in", href: "https://www.pharma-dept.gov.in/" },
    { label: "National Institutes of Pharmaceutical Education & Research (NIPER) — niper.gov.in", href: "https://niper.gov.in/" },
];

export default function TermsPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Terms of Service", href: "/terms/" },
    ];

    return (
        <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <Breadcrumb items={breadcrumbs} />

            <article className="mt-4">
                {/* Clean Editorial Header */}
                <header className="border-b border-[#DCE4F5] pb-6 mb-8">
                    <div className="inline-flex items-center gap-2 text-[#3B5BDB] font-sans text-[12px] font-bold uppercase tracking-wider mb-3">
                        <FileText size={16} aria-hidden="true" />
                        Legal &amp; Academic Terms
                    </div>
                    <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight">
                        Terms of Service &amp; Academic Disclaimer
                    </h1>
                    <p className="mt-2 font-sans text-[13px] text-[#50658A] leading-relaxed text-left break-words">
                        Effective Date: September 2026 · Application: PharmaCode (com.pharmacode.bpharm) · Google Play 2026 Compliant
                    </p>
                </header>

                {/* Non-Affiliation & Official Sources (left-accent strip, no nested box) */}
                <section className="border-l-4 border-[#1D4ED8] bg-[#F0F6FF]/70 pl-4 sm:pl-5 pr-4 py-4 mb-6 rounded-r-lg">
                    <h2 className="flex items-center gap-2 font-display text-[14.5px] sm:text-[15.5px] font-black text-[#1E3A8A] mb-2 uppercase tracking-wide leading-snug">
                        <Landmark className="text-[#1D4ED8] shrink-0" size={18} aria-hidden="true" />
                        Non-Affiliation &amp; Official Government Sources
                    </h2>
                    <p className="font-sans text-[13.5px] sm:text-[14px] text-[#1E3A8A] leading-relaxed mb-3">
                        <strong>PharmaCode is an independent educational study platform. This app and website do not represent a government entity</strong> and are not affiliated with, endorsed by, or authorized by the Pharmacy Council of India (PCI), any government body, or any university.
                    </p>
                    <p className="font-sans text-[13px] text-[#1E3A8A] font-semibold mb-2">
                        All curriculum outlines and exam references are compiled from publicly available official government portals:
                    </p>
                    <ul className="space-y-1.5 font-sans text-[13px] text-[#1D4ED8]">
                        {OFFICIAL_PORTALS.map((portal) => (
                            <li key={portal.href} className="leading-snug">
                                <a
                                    href={portal.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline font-semibold hover:text-[#1E3A8A] break-words"
                                >
                                    {portal.label}
                                    <ExternalLink size={12} className="inline-block ml-1 -mt-0.5 shrink-0" aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Critical Medical Disclaimer (left-accent strip, no nested box) */}
                <section className="border-l-4 border-[#D97706] bg-[#FFFBEB]/80 pl-4 sm:pl-5 pr-4 py-4 mb-8 rounded-r-lg">
                    <h2 className="flex items-center gap-2 font-display text-[14.5px] sm:text-[15.5px] font-black text-[#92400E] mb-2 uppercase tracking-wide leading-snug">
                        <AlertTriangle className="text-[#D97706] shrink-0" size={18} aria-hidden="true" />
                        Critical Medical &amp; Clinical Practice Disclaimer
                    </h2>
                    <p className="font-sans text-[13.5px] sm:text-[14px] text-[#78350F] leading-relaxed mb-2.5">
                        <strong>PharmaCode is strictly an educational learning companion for pharmacy college students and faculty.</strong>
                    </p>
                    <ul className="list-disc pl-5 font-sans text-[13px] sm:text-[13.5px] text-[#78350F] space-y-1.5 leading-relaxed">
                        <li><strong>No Clinical Diagnosis or Medical Advice:</strong> All materials—including drug classifications, mechanisms of action, pharmacokinetics, adverse drug reactions, contraindications, and laboratory procedures—are published exclusively for academic preparation under the PCI B.Pharm NEP 2020 curriculum and national competitive exams (GPAT/NIPER).</li>
                        <li><strong>Never for Patient Treatment:</strong> The application does NOT provide clinical diagnosis, medical therapy guidelines, or commercial prescription dispensing instructions. Never use educational content for clinical self-medication or real-world emergency care.</li>
                        <li><strong>Official Reference Mandate:</strong> Licensed practitioners and healthcare professionals must always consult certified medical specialists and authorized national pharmacopoeias (Indian Pharmacopoeia, British Pharmacopoeia, United States Pharmacopeia) for patient care.</li>
                    </ul>
                </section>

                {/* Document Sections — clean typographic dividers */}
                <div className="divide-y divide-[#E2E8F0]">
                    {/* Section 1 */}
                    <section className="py-6 first:pt-2">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <BookOpen size={18} className="text-[#1D4ED8] shrink-0" aria-hidden="true" />
                            1. Educational Purpose &amp; Academic Scope
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75]">
                            PharmaCode delivers syllabus outlines, unit-wise notes, and reference materials aligned with the Pharmacy Council of India (PCI) Bachelor of Pharmacy curriculum under the National Education Policy (NEP 2020). Materials are provided to facilitate non-commercial study and collegiate exam revision.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Bot size={18} className="text-[#6B21A8] shrink-0" aria-hidden="true" />
                            2. PharmaHelper AI Tutor — Terms &amp; Limitations
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-3">
                            PharmaHelper utilizes neural inference models (Groq, Google Gemini, NVIDIA NIM) to help students grasp pharmaceutical concepts:
                        </p>
                        <ul className="list-disc pl-5 font-sans text-[13.5px] sm:text-[14px] text-[#475569] space-y-2 leading-[1.7]">
                            <li><strong>Educational Guidance Only:</strong> AI outputs are synthesized automatically to clarify concepts, offer study summaries, and answer syllabus questions.</li>
                            <li><strong>Student Responsibility to Cross-Verify:</strong> AI models may occasionally generate imperfect outputs or outdated chemical nomenclature. Students must cross-verify all mathematical calculations, drug dosages, and chemical structures with standard textbooks (e.g., K.D. Tripathi, Lachman &amp; Lieberman, Remington) and university guidelines.</li>
                            <li><strong>No Commercial Training:</strong> Chat prompts are confidential and are never used to train public foundation AI models.</li>
                        </ul>
                    </section>

                    {/* Section 3 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Scale size={18} className="text-[#166534] shrink-0" aria-hidden="true" />
                            3. Acceptable Fair Use &amp; Intellectual Property
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-2.5">
                            All curriculum structures reflect the open public framework of the Pharmacy Council of India (PCI). User notes and study guides are provided for individual, non-commercial educational study.
                        </p>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75]">
                            You agree not to reverse-engineer, decompile, extract private API secrets from the application bundle, or employ automated scrapers to harvest study materials.
                        </p>
                    </section>

                    {/* Section 4 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <ShieldAlert size={18} className="text-[#991B1B] shrink-0" aria-hidden="true" />
                            4. Disclaimer of Warranties &amp; Limitation of Liability
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75]">
                            PharmaCode is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind. PharmaCode, its developers, and contributors shall not be held liable for any direct, indirect, or consequential damages resulting from academic exam outcomes or clinical misinterpretation of educational study notes.
                        </p>
                    </section>

                    {/* Section 5 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Mail size={18} className="text-[#92400E] shrink-0" aria-hidden="true" />
                            5. Developer Contact &amp; Legal Inquiries
                        </h2>
                        <div className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-5 space-y-1 break-words">
                            <p className="text-left">For any inquiries regarding these Terms of Service or academic licensing, please contact us directly:</p>
                            <p className="text-left"><strong>Developer:</strong> PharmaCode Team</p>
                            <p className="text-left"><strong>Email:</strong> <a href="mailto:pharmacode.connect@gmail.com" className="text-[#2563EB] hover:underline font-semibold break-all">pharmacode.connect@gmail.com</a></p>
                            <p className="text-left"><strong>Website:</strong> <a href="https://pharmacode.in" className="text-[#2563EB] hover:underline break-all">https://pharmacode.in</a></p>
                            <p className="text-left"><strong>Package ID:</strong> <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">com.pharmacode.bpharm</code></p>
                        </div>
                        <CopyEmailBox email="pharmacode.connect@gmail.com" label="OFFICIAL CONTACT EMAIL" />
                    </section>
                </div>
            </article>
        </div>
    );
}
