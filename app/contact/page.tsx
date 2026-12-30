import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { CopyEmailBox } from "@/components/CopyEmailBox";
import { breadcrumbSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, SITE } from "@/lib/site";
import { Mail, Send, Clock, ShieldCheck, BookOpen, HelpCircle, Globe, Linkedin } from "lucide-react";

export const revalidate = 86400;

export const metadata: Metadata = {
    title: "Contact Us — Support, Feedback & Academic Inquiries",
    description:
        "Contact the PharmaCode team for B.Pharm syllabus corrections, study note requests, GPAT mock test feedback, privacy/data deletion inquiries, or collaborations.",
    alternates: { canonical: absUrl("/contact/") },
    keywords: [
        "Contact PharmaCode",
        "PharmaCode email",
        "PharmaCode support",
        "B.Pharm notes request",
        "PCI syllabus correction",
    ],
    ...buildSocialMetadata({
        title: "Contact PharmaCode — Support & Academic Inquiries",
        description:
            "Reach the PharmaCode team for syllabus updates, notes feedback, privacy requests, or student support.",
        path: "/contact/",
        imageAlt: "Contact PharmaCode Team",
    }),
};

const CONTACT_FAQS = [
    {
        q: "How quickly does the PharmaCode team respond to emails?",
        a: "We typically respond to all academic, technical, and privacy emails sent to pharmacode.connect@gmail.com within 24 to 48 business hours. Urgent Google Play data deletion requests or syllabus error reports are prioritized.",
    },
    {
        q: "How can I report a syllabus typo or broken PDF link?",
        a: "Email pharmacode.connect@gmail.com with the subject code (for example, BP101T or BP604T), unit number, and a brief description of the issue. Our academic team verifies every correction against the official PCI NEP 2020 syllabus.",
    },
    {
        q: "Can I contribute B.Pharm notes or career guides to PharmaCode?",
        a: "Yes. Pharmacy students, faculty, and industry professionals can share original, non-copyrighted study notes or career insights via our Contribute page or by emailing us directly with sample material.",
    },
];

export default function ContactPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Contact Us", href: "/contact/" },
    ];

    const contactSchema = {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact PharmaCode",
        description:
            "Official contact and support page for PharmaCode (pharmacode.in) — B.Pharm NEP 2020 syllabus, free notes, and career guidance platform.",
        url: absUrl("/contact/"),
        mainEntity: {
            "@type": "EducationalOrganization",
            "@id": absUrl("/#organization"),
            name: "PharmaCode",
            url: absUrl("/"),
            email: "pharmacode.connect@gmail.com",
            contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer support",
                email: "pharmacode.connect@gmail.com",
                availableLanguage: ["English", "Hindi"],
                areaServed: "IN",
            },
        },
    };

    return (
        <div className="mx-auto w-full max-w-[920px] px-5 sm:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd data={contactSchema} />
            <Breadcrumb items={breadcrumbs} />

            <header className="mt-4 border-b border-[#DCE4F5] pb-6 mb-8">
                <div className="inline-flex items-center gap-2 text-[#3B5BDB] font-sans text-[12px] font-bold uppercase tracking-wider mb-3">
                    <Mail size={16} aria-hidden="true" />
                    Official Support &amp; Inquiries
                </div>
                <h1 className="font-display text-[28px] sm:text-[38px] font-black text-[#1A2B6B] leading-tight">
                    Contact PharmaCode
                </h1>
                <p className="mt-2 font-sans text-[14px] sm:text-[15px] text-[#475569] leading-[1.7] max-w-[680px]">
                    Have a question about the PCI NEP 2020 B.Pharm syllabus, free unit-wise notes PDFs, GPAT mock tests, or data privacy? Reach out directly to our academic and technical team.
                </p>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
                <div className="rounded-[18px] border border-[#DDE8FF] bg-white p-6 shadow-2xs space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-[12px] bg-[#EEF2FF] text-[#4C6EF5] flex items-center justify-center shrink-0">
                            <Mail size={20} aria-hidden="true" />
                        </div>
                        <div>
                            <h2 className="font-display text-[17px] font-extrabold text-[#1A2B6B]">
                                Direct Email Support
                            </h2>
                            <p className="font-sans text-[12.5px] text-[#6B7FA3]">
                                Best for syllabus, notes &amp; privacy queries
                            </p>
                        </div>
                    </div>
                    <CopyEmailBox email="pharmacode.connect@gmail.com" label="OFFICIAL EMAIL" />
                    <div className="flex items-center gap-2 font-sans text-[13px] text-[#475569]">
                        <Clock size={15} className="text-[#10B981] shrink-0" aria-hidden="true" />
                        <span>Typical response time: 24–48 hours (Mon–Sat)</span>
                    </div>
                </div>

                <div className="rounded-[18px] border border-[#BAE6FD] bg-[#F0F9FF] p-6 shadow-2xs flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-[12px] bg-[#0369A1] text-white flex items-center justify-center shrink-0">
                                <Send size={18} aria-hidden="true" />
                            </div>
                            <div>
                                <h2 className="font-display text-[17px] font-extrabold text-[#0F1D5C]">
                                    Student Community
                                </h2>
                                <p className="font-sans text-[12.5px] text-[#475569]">
                                    Fast updates on notes &amp; job alerts
                                </p>
                            </div>
                        </div>
                        <p className="font-sans text-[13.5px] text-[#334155] leading-relaxed">
                            Join our official Telegram channel for daily B.Pharm Sem 1–8 PDF notes, PCI syllabus announcements, and pharma fresher career updates.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5">
                        <a
                            href={SITE.telegramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#0369A1] px-4 py-2.5 font-sans text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#075985]"
                        >
                            <Send size={15} strokeWidth={2.4} aria-hidden="true" />
                            Join Telegram
                        </a>
                        <a
                            href={SITE.linkedInUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-[12px] bg-[#0A66C2] px-4 py-2.5 font-sans text-[13.5px] font-bold text-white shadow-sm transition-colors hover:bg-[#084d94]"
                        >
                            <Linkedin size={15} strokeWidth={2.4} aria-hidden="true" />
                            LinkedIn Page
                        </a>
                    </div>
                </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                <div className="rounded-[14px] border border-[#E8EDFF] bg-white p-5">
                    <BookOpen size={20} className="text-[#4C6EF5] mb-2" aria-hidden="true" />
                    <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                        Academic &amp; Syllabus
                    </h3>
                    <p className="font-sans text-[13px] text-[#475569] leading-relaxed">
                        Report errors in course codes, unit headings, or practical manuals so we can verify against <cite>pci.nic.in</cite>.
                    </p>
                </div>
                <div className="rounded-[14px] border border-[#E8EDFF] bg-white p-5">
                    <ShieldCheck size={20} className="text-[#10B981] mb-2" aria-hidden="true" />
                    <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                        Privacy &amp; Legal
                    </h3>
                    <p className="font-sans text-[13px] text-[#475569] leading-relaxed">
                        For data deletion, copyright concerns, or AdSense/cookie questions, review our{" "}
                        <Link href="/privacy-policy/" className="text-[#2563EB] font-semibold hover:underline">
                            Privacy Policy
                        </Link>
                        .
                    </p>
                </div>
                <div className="rounded-[14px] border border-[#E8EDFF] bg-white p-5">
                    <Globe size={20} className="text-[#F59E0B] mb-2" aria-hidden="true" />
                    <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-1">
                        Collaborations
                    </h3>
                    <p className="font-sans text-[13px] text-[#475569] leading-relaxed">
                        Want to contribute original notes or career guides? Visit our{" "}
                        <Link href="/contribute/" className="text-[#2563EB] font-semibold hover:underline">
                            Contribute page
                        </Link>
                        .
                    </p>
                </div>
            </section>

            <section className="rounded-[18px] border border-[#E2E8F0] bg-[#F8FAFF] p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-5">
                    <HelpCircle size={20} className="text-[#1A2B6B]" aria-hidden="true" />
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B]">
                        Frequently Asked Questions
                    </h2>
                </div>
                <div className="space-y-5">
                    {CONTACT_FAQS.map((item) => (
                        <div key={item.q} className="border-b border-[#DCE4F5] last:border-b-0 pb-4 last:pb-0">
                            <h3 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5">
                                {item.q}
                            </h3>
                            <p className="font-sans text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.7] answer-block">
                                {item.a}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
