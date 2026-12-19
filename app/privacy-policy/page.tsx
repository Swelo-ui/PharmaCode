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
        <div className="mx-auto w-full max-w-[960px] px-4 sm:px-8 py-6 sm:py-10">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <Breadcrumb items={breadcrumbs} />

            <div className="rounded-[20px] bg-white border border-[#E8EDFF] p-5 sm:p-10 shadow-sm mb-8 overflow-hidden">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center items-start gap-3 sm:gap-4 mb-5">
                    <div className="w-11 h-11 rounded-[12px] bg-[#EEF2FF] flex items-center justify-center text-[#3B5BDB] shrink-0">
                        <ShieldCheck size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h1 className="font-display text-[22px] sm:text-[30px] font-black text-[#1A2B6B] leading-tight">
                            Privacy Policy &amp; Google Play Data Safety
                        </h1>
                        <p className="mt-1.5 font-sans text-[12px] sm:text-[12.5px] text-[#50658A] leading-snug text-left break-words">
                            Effective Date: September 2026 · Application: PharmaCode (com.pharmacode.bpharm) · 2026 Play Store Policy Compliant
                        </p>
                    </div>
                </div>

                <p className="font-sans text-[13px] sm:text-[14px] text-[#4B5563] leading-relaxed mb-6 break-words">
                    PharmaCode (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) provides educational pharmaceutical reference materials, PCI B.Pharm curriculum guides, free downloadable unit notes, and the PharmaHelper AI study tutor. This Privacy Policy details our privacy practices for both the <strong>PharmaCode Website</strong> (https://pharmacode.in) and the <strong>PharmaCode Android Mobile Application</strong> (Package ID: <code className="font-mono text-[12px] bg-[#F0F4FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">com.pharmacode.bpharm</code>).
                </p>

                <div className="space-y-6 border-t border-[#F0F4FF] pt-6">
                    {/* Section 1 */}
                    <section className="flex items-start gap-3 sm:gap-4">
                        <div className="p-2 sm:p-2.5 rounded-[10px] bg-[#F0FDF4] text-[#166534] shrink-0 mt-0.5">
                            <Lock size={18} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5 leading-snug">
                                1. Zero Mandatory Accounts &amp; Anonymous Access
                            </h2>
                            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#50658A] leading-relaxed">
                                We believe in open, accessible pharmacy education. You do not need to register, provide your real name, phone number, physical address, or payment details to browse the PCI syllabus, read unit notes, or download study PDFs. Core educational features are completely accessible anonymously.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section className="flex items-start gap-3 sm:gap-4">
                        <div className="p-2 sm:p-2.5 rounded-[10px] bg-[#EFF6FF] text-[#1D4ED8] shrink-0 mt-0.5">
                            <Smartphone size={18} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5 leading-snug">
                                2. Android App Permissions &amp; Data Safety Justifications
                            </h2>
                            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#50658A] leading-relaxed mb-3">
                                In strict accordance with Google Play&apos;s Principle of Least Privilege, PharmaCode uses only minimal permissions strictly required to serve students:
                            </p>

                            {/* Mobile stacked cards (zero horizontal overflow on Android) */}
                            <div className="sm:hidden space-y-2.5">
                                {ANDROID_PERMISSIONS.map((perm) => (
                                    <div
                                        key={perm.identifier}
                                        className="rounded-[12px] border border-[#E0E8FF] bg-[#F8FAFF] p-3.5 space-y-1.5"
                                    >
                                        <div className="font-display text-[13.5px] font-extrabold text-[#1A2B6B]">
                                            {perm.name}
                                        </div>
                                        <code className="block font-mono text-[11px] font-semibold text-[#1E3A8A] bg-[#EEF2FF] border border-[#C7D2FE] rounded-[7px] px-2 py-1 break-all">
                                            {perm.identifier}
                                        </code>
                                        <p className="font-sans text-[12.5px] text-[#50658A] leading-relaxed text-left">
                                            {perm.purpose}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Desktop semantic table */}
                            <div className="hidden sm:block overflow-x-auto rounded-[12px] border border-[#E0E8FF] mb-2">
                                <table className="w-full text-left font-sans text-[12.5px] text-[#4B5563]">
                                    <thead className="bg-[#F8FAFC] text-[#1E293B] font-bold border-b border-[#E0E8FF]">
                                        <tr>
                                            <th className="p-3">Permission</th>
                                            <th className="p-3">Identifier</th>
                                            <th className="p-3">Purpose</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#E0E8FF]">
                                        {ANDROID_PERMISSIONS.map((perm) => (
                                            <tr key={perm.identifier}>
                                                <td className="p-3 font-semibold text-[#1A2B6B] whitespace-nowrap">{perm.name}</td>
                                                <td className="p-3 font-mono text-[11.5px] text-[#1E3A8A] break-all">{perm.identifier}</td>
                                                <td className="p-3">{perm.purpose}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section className="flex items-start gap-3 sm:gap-4">
                        <div className="p-2 sm:p-2.5 rounded-[10px] bg-[#FAF5FF] text-[#6B21A8] shrink-0 mt-0.5">
                            <EyeOff size={18} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5 leading-snug">
                                3. PharmaHelper AI Tutor &amp; Prompt Data Handling
                            </h2>
                            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#50658A] leading-relaxed mb-2">
                                Chat queries sent to PharmaHelper are transmitted via TLS 1.3 encryption directly to enterprise inference providers (Groq, Google Gemini, NVIDIA NIM) solely to synthesize academic explanations.
                            </p>
                            <ul className="list-disc pl-5 font-sans text-[12.5px] sm:text-[13px] text-[#50658A] space-y-1.5 leading-relaxed">
                                <li><strong>No Model Training:</strong> Your academic chat prompts are never used to train or fine-tune public foundation AI models.</li>
                                <li><strong>Local Sandbox Storage:</strong> All chat histories are stored strictly on your device inside the app sandbox.</li>
                                <li><strong>Instant Wipe:</strong> You can wipe your entire conversation log at any time using the &quot;Clear Chat&quot; feature in the app.</li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section className="flex items-start gap-3 sm:gap-4">
                        <div className="p-2 sm:p-2.5 rounded-[10px] bg-[#FEF2F2] text-[#991B1B] shrink-0 mt-0.5">
                            <Trash2 size={18} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5 leading-snug">
                                4. Google Play Data Retention &amp; Deletion Policy
                            </h2>
                            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#50658A] leading-relaxed mb-3">
                                In strict compliance with Google Play&apos;s 2026 User Data Deletion mandate:
                            </p>
                            <div className="rounded-[12px] bg-[#FEF2F2] border border-[#FECACA] p-3.5 sm:p-4 text-[12.5px] sm:text-[13px] text-[#991B1B] font-sans space-y-2 leading-relaxed break-words">
                                <p><strong>On-Device Local Deletion:</strong> Clear chat messages directly via the trash icon in PharmaHelper, or wipe all app preferences and cached files through Android: <em>Settings &gt; Apps &gt; PharmaCode &gt; Storage &amp; Cache &gt; Clear Storage</em>.</p>
                                <p><strong>Cloud Account &amp; Server Data Deletion:</strong> If you created an optional synced account, you can request full permanent deletion inside the app Profile screen or by emailing <a href="mailto:pharmacode.connect@gmail.com" className="underline font-bold break-all">pharmacode.connect@gmail.com</a> with the subject <em>&quot;Data Deletion Request&quot;</em>. All account records and correspondence are permanently purged within 30 days.</p>
                            </div>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section className="flex items-start gap-3 sm:gap-4">
                        <div className="p-2 sm:p-2.5 rounded-[10px] bg-[#F3F4F6] text-[#374151] shrink-0 mt-0.5">
                            <FileText size={18} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5 leading-snug">
                                5. Children&apos;s Privacy &amp; Families Policy
                            </h2>
                            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#50658A] leading-relaxed">
                                PharmaCode is designed for collegiate students enrolled in B.Pharm, D.Pharm, M.Pharm, and GPAT aspirants (ages 17+). We do not knowingly target or collect personal information from children under 13 years of age.
                            </p>
                        </div>
                    </section>

                    {/* Section 6: Advertising & Cookies (Google AdSense) */}
                    <section className="flex items-start gap-3 sm:gap-4">
                        <div className="p-2 sm:p-2.5 rounded-[10px] bg-[#EEF2FF] text-[#3B5BDB] shrink-0 mt-0.5">
                            <Globe size={18} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5 leading-snug">
                                6. Advertising, Cookies &amp; Analytics (Google AdSense)
                            </h2>
                            <p className="font-sans text-[13px] sm:text-[13.5px] text-[#50658A] leading-relaxed mb-2">
                                To keep PharmaCode&apos;s B.Pharm syllabus, notes, and GPAT mock tests free for students, we may display advertisements served by <strong>Google AdSense</strong> and use privacy-conscious analytics (Google Analytics &amp; Vercel Analytics).
                            </p>
                            <ul className="list-disc pl-5 font-sans text-[12.5px] sm:text-[13px] text-[#50658A] space-y-1.5 leading-relaxed">
                                <li>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites.</li>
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
                        </div>
                    </section>

                    {/* Section 7 */}
                    <section className="flex items-start gap-3 sm:gap-4">
                        <div className="p-2 sm:p-2.5 rounded-[10px] bg-[#FFFBEB] text-[#92400E] shrink-0 mt-0.5">
                            <Mail size={18} aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h2 className="font-display text-[15px] sm:text-[16px] font-bold text-[#1A2B6B] mb-1.5 leading-snug">
                                7. Developer Contact &amp; Grievance Officer
                            </h2>
                            <div className="font-sans text-[13px] sm:text-[13.5px] text-[#50658A] leading-relaxed mb-3 space-y-1 break-words">
                                <p className="text-left">For any questions regarding this Privacy Policy or Google Play compliance, reach out directly:</p>
                                <p className="text-left"><strong>Developer:</strong> PharmaCode Team</p>
                                <p className="text-left"><strong>Email:</strong> <a href="mailto:pharmacode.connect@gmail.com" className="text-[#2563EB] hover:underline font-semibold break-all">pharmacode.connect@gmail.com</a></p>
                                <p className="text-left"><strong>Website:</strong> <a href="https://pharmacode.in" className="text-[#2563EB] hover:underline break-all">https://pharmacode.in</a></p>
                                <p className="text-left"><strong>Package ID:</strong> <code className="font-mono text-[12px] bg-[#F0F4FF] px-1.5 py-0.5 rounded text-[#1A2B6B]">com.pharmacode.bpharm</code></p>
                            </div>
                            <CopyEmailBox email="pharmacode.connect@gmail.com" label="OFFICIAL DEVELOPER EMAIL" />
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
