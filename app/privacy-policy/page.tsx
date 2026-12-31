import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { CopyEmailBox } from "@/components/CopyEmailBox";
import { ShieldCheck, Lock, EyeOff, FileText, Smartphone, Trash2, Mail, Globe } from "lucide-react";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "PharmaCode Privacy Policy — transparent information on data protection, zero registration policy, Google Play Data Safety, and analytics.",
    alternates: { canonical: absUrl("/privacy-policy/") },
    keywords: ["PharmaCode privacy policy", "data protection B.Pharm platform", "Google Play Data Safety"],
    ...buildSocialMetadata({
        title: "Privacy Policy",
        description: "Transparent information on data protection, zero mandatory registration, Google Play Data Safety, and analytics on PharmaCode.",
        path: "/privacy-policy/",
        imageAlt: "Privacy Policy PharmaCode",
    }),
};

const ANDROID_PERMISSIONS = [
    {
        name: "Internet",
        identifier: "android.permission.INTERNET",
        purpose: "Fetches syllabus updates, notes PDFs, and communicates with PharmaHelper AI.",
    },
    {
        name: "Network State",
        identifier: "android.permission.ACCESS_NETWORK_STATE",
        purpose: "Checks internet status to provide offline notes seamlessly.",
    },
    {
        name: "Notifications",
        identifier: "android.permission.POST_NOTIFICATIONS",
        purpose: "Optional: Sends daily PCI revision tips and exam alerts (user revocable).",
    },
    {
        name: "Exact Alarms",
        identifier: "android.permission.SCHEDULE_EXACT_ALARM",
        purpose: "Fires timely on-device study session reminders configured by the student.",
    },
    {
        name: "Scoped Storage",
        identifier: "Android Scoped Storage",
        purpose: "Saves downloaded study PDFs directly to Downloads. No broad storage access requested.",
    },
];

export default function PrivacyPolicyPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Privacy Policy", href: "/privacy-policy/" },
    ];

    return (
        <div className="mx-auto w-full max-w-[820px] px-5 sm:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <Breadcrumb items={breadcrumbs} />

            <article className="mt-4">
                {/* Clean Editorial Header */}
                <header className="border-b border-[#DCE4F5] pb-6 mb-6">
                    <div className="inline-flex items-center gap-2 text-[#3B5BDB] font-sans text-[12px] font-bold uppercase tracking-wider mb-3">
                        <ShieldCheck size={16} aria-hidden="true" />
                        Privacy &amp; Data Safety
                    </div>
                    <h1 className="font-display text-[26px] sm:text-[36px] font-black text-[#1A2B6B] leading-tight">
                        Privacy Policy &amp; Google Play Data Safety
                    </h1>
                    <p className="mt-2 font-sans text-[13px] text-[#50658A] leading-relaxed text-left break-words">
                        Effective Date: September 2026 · Updated: 31 December 2026 · PharmaCode website and Android app
                    </p>
                </header>

                <p className="font-sans text-[14px] sm:text-[15px] text-[#475569] leading-[1.75] mb-6 break-words">
                    PharmaCode (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) provides educational pharmaceutical reference materials, PCI B.Pharm curriculum guides, free downloadable unit notes, and the PharmaHelper AI study tutor. This Privacy Policy details our privacy practices for both the <strong>PharmaCode Website</strong> (https://pharmacode.in) and the <strong>PharmaCode Android Mobile Application</strong> (Package ID: <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">com.pharmacode.bpharm</code>).
                </p>

                {/* Document Sections — clean typographic dividers */}
                <div className="divide-y divide-[#E2E8F0]">
                    {/* Section 1 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Lock size={18} className="text-[#166534] shrink-0" aria-hidden="true" />
                            1. Zero Mandatory Accounts &amp; Anonymous Access
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75]">
                            We believe in open, accessible pharmacy education. You do not need to register, provide your real name, phone number, physical address, or payment details to browse the PCI syllabus, read unit notes, or download study PDFs. Core educational features are completely accessible anonymously.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Smartphone size={18} className="text-[#1D4ED8] shrink-0" aria-hidden="true" />
                            2. Android App Permissions &amp; Data Safety Justifications
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-4">
                            In strict accordance with Google Play&apos;s Principle of Least Privilege, PharmaCode uses only minimal permissions strictly required to serve students:
                        </p>

                        {/* Mobile clean divided list (no nested boxes, zero overflow) */}
                        <div className="sm:hidden divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
                            {ANDROID_PERMISSIONS.map((perm) => (
                                <div key={perm.identifier} className="py-3.5 space-y-1.5">
                                    <div className="font-display text-[14px] font-extrabold text-[#1A2B6B]">
                                        {perm.name}
                                    </div>
                                    <code className="inline-block font-mono text-[11px] font-semibold text-[#1E3A8A] bg-[#EEF2FF] rounded px-2 py-0.5 break-all max-w-full">
                                        {perm.identifier}
                                    </code>
                                    <p className="font-sans text-[13px] text-[#475569] leading-relaxed text-left">
                                        {perm.purpose}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Desktop clean borderless-outer table */}
                        <div className="hidden sm:block overflow-x-auto border-y border-[#E2E8F0]">
                            <table className="w-full text-left font-sans text-[13.5px] text-[#475569]">
                                <thead className="bg-[#F1F5F9]/70 text-[#1A2B6B] font-bold border-b border-[#E2E8F0]">
                                    <tr>
                                        <th className="py-3 px-3">Permission</th>
                                        <th className="py-3 px-3">Identifier</th>
                                        <th className="py-3 px-3">Purpose</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E2E8F0]">
                                    {ANDROID_PERMISSIONS.map((perm) => (
                                        <tr key={perm.identifier}>
                                            <td className="py-3 px-3 font-semibold text-[#1A2B6B] whitespace-nowrap">{perm.name}</td>
                                            <td className="py-3 px-3 font-mono text-[12px] text-[#1E3A8A] break-all">{perm.identifier}</td>
                                            <td className="py-3 px-3 leading-relaxed">{perm.purpose}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <EyeOff size={18} className="text-[#6B21A8] shrink-0" aria-hidden="true" />
                            3. PharmaHelper AI Tutor &amp; Prompt Data Handling
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-3">
                            Chat queries sent to PharmaHelper are transmitted via TLS 1.3 encryption directly to enterprise inference providers (Groq, Google Gemini, NVIDIA NIM) solely to synthesize academic explanations.
                        </p>
                        <ul className="list-disc pl-5 font-sans text-[13.5px] sm:text-[14px] text-[#475569] space-y-2 leading-[1.7]">
                            <li><strong>No Model Training:</strong> Your academic chat prompts are never used to train or fine-tune public foundation AI models.</li>
                            <li><strong>Local Sandbox Storage:</strong> All chat histories are stored strictly on your device inside the app sandbox.</li>
                            <li><strong>Instant Wipe:</strong> You can wipe your entire conversation log at any time using the &quot;Clear Chat&quot; feature in the app.</li>
                        </ul>
                    </section>

                    {/* Section 4 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Trash2 size={18} className="text-[#991B1B] shrink-0" aria-hidden="true" />
                            4. Google Play Data Retention &amp; Deletion Policy
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-3">
                            To request deletion of your account and associated data:
                        </p>
                        <div className="border-l-4 border-[#DC2626] bg-[#FEF2F2]/70 pl-4 pr-4 py-3.5 rounded-r-lg text-[13.5px] text-[#991B1B] font-sans space-y-2 leading-relaxed break-words">
                            <p><strong>On-Device Local Deletion:</strong> Clear chat messages directly via the trash icon in PharmaHelper, or wipe all app preferences and cached files through Android: <em>Settings &gt; Apps &gt; PharmaCode &gt; Storage &amp; Cache &gt; Clear Storage</em>.</p>
                            <p><strong>Cloud Account &amp; Server Data Deletion:</strong> If you created an optional synced account, you can request full permanent deletion inside the app Profile screen or by emailing <a href="mailto:pharmacode.connect@gmail.com" className="underline font-bold break-all">pharmacode.connect@gmail.com</a> with the subject <em>&quot;Data Deletion Request&quot;</em>. All account records and correspondence are permanently purged within 30 days.</p>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <FileText size={18} className="text-[#374151] shrink-0" aria-hidden="true" />
                            5. Children&apos;s Privacy &amp; Families Policy
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75]">
                            PharmaCode is designed for collegiate students enrolled in B.Pharm, D.Pharm, M.Pharm, and GPAT aspirants (ages 17+). We do not knowingly target or collect personal information from children under 13 years of age.
                        </p>
                    </section>

                    {/* Section 6 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Globe size={18} className="text-[#3B5BDB] shrink-0" aria-hidden="true" />
                            6. Advertising, Cookies &amp; Analytics (Google AdSense)
                        </h2>
                        <p className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-3">
                            To keep PharmaCode&apos;s B.Pharm syllabus, notes, and GPAT mock tests free for students, we may display advertisements served by <strong>Google AdSense</strong> and use privacy-conscious analytics (Google Analytics &amp; Vercel Analytics).
                        </p>
                        <ul className="list-disc pl-5 font-sans text-[13.5px] sm:text-[14px] text-[#475569] space-y-2 leading-[1.7]">
                            <li><strong>Amazon Associates:</strong> Some book and study supply links include our affiliate identifier. If you follow one, Amazon may use cookies and device information to attribute a qualifying purchase to PharmaCode. We may earn a commission at no extra cost to you. See the <a href="https://www.amazon.in/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ" target="_blank" rel="noopener noreferrer" className="underline">Amazon India Privacy Notice</a>.</li>
                            <li>When you visit a page that uses Google services, your browser may send Google the page URL, your IP address and browser or device identifiers. Google and other advertising partners may set or read cookies and use web beacons to deliver and measure ads, prevent fraud and understand site usage. Where permitted, ads may reflect visits to this and other websites. See <a className="underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses data from partner sites</a>.</li>
                            <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to PharmaCode and/or other sites on the Internet.</li>
                            <li>
                                Users may opt out of personalized advertising at any time by visiting{" "}
                                <a
                                    href="https://adssettings.google.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#2563EB] underline font-semibold"
                                >
                                    Google Ads Settings
                                </a>{" "}
                                or{" "}
                                <a
                                    href="https://www.aboutads.info/choices/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#2563EB] underline font-semibold"
                                >
                                    aboutads.info
                                </a>
                                .
                            </li>
                        </ul>
                    </section>

                    {/* Section 7 */}
                    <section className="py-6">
                        <h2 className="flex items-center gap-2.5 font-display text-[17px] sm:text-[19px] font-extrabold text-[#1A2B6B] mb-2.5 leading-snug">
                            <Mail size={18} className="text-[#92400E] shrink-0" aria-hidden="true" />
                            7. Developer Contact &amp; Grievance Officer
                        </h2>
                        <div className="font-sans text-[14px] text-[#475569] leading-[1.75] mb-5 space-y-1 break-words">
                            <p className="text-left">For any questions regarding this Privacy Policy or Google Play compliance, reach out directly:</p>
                            <p className="text-left"><strong>Developer:</strong> PharmaCode Team</p>
                            <p className="text-left"><strong>Email:</strong> <a href="mailto:pharmacode.connect@gmail.com" className="text-[#2563EB] hover:underline font-semibold break-all">pharmacode.connect@gmail.com</a></p>
                            <p className="text-left"><strong>Website:</strong> <a href="https://pharmacode.in" className="text-[#2563EB] hover:underline break-all">https://pharmacode.in</a></p>
                            <p className="text-left"><strong>Package ID:</strong> <code className="font-mono text-[12.5px] bg-[#EEF2FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">com.pharmacode.bpharm</code></p>
                        </div>
                        <CopyEmailBox email="pharmacode.connect@gmail.com" label="OFFICIAL DEVELOPER EMAIL" />
                    </section>
                </div>
            </article>
        </div>
    );
}
