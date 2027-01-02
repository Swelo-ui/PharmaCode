import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, playStoreUrl } from "@/lib/site";
import { ProtectedDemoGrid, type DemoPageItem } from "@/components/ProtectedDemoGrid";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import {
    Activity,
    BookOpen,
    Brain,
    CheckCircle2,
    HeartPulse,
    Pill,
    ShieldAlert,
    Sparkles,
    Star,
    ArrowRight,
} from "lucide-react";

const PAGE_PATH = "/blog/gpat-pharmacology-quick-revision-notes/";

export const metadata: Metadata = {
    title: "GPAT Pharmacology Quick Revision Notes (30 Pages, 10 Units, 25 MCQs)",
    description:
        "Complete 30-page GPAT Pharmacology Quick Revision Notes (2026 Edition): 10 high-yield units, memory mnemonics, Drug of Choice & Antidote master tables, PK formulas, and 25 solved GPAT MCQs. Unlock free via 1 in-app review.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "GPAT pharmacology quick revision notes",
        "GPAT 2027 pharmacology PDF",
        "pharmacology mnemonics GPAT",
        "drug of choice table GPAT",
        "poisoning antidotes GPAT",
        "PharmaCode GPAT pharmacology kit",
        "B.Pharm pharmacology revision notes",
    ],
    ...buildSocialMetadata({
        title: "GPAT Pharmacology Quick Revision Notes (2026 Edition) — PharmaCode",
        description:
            "30-page GPAT Pharmacology rapid revision with 10 high-yield units, DOC & Antidote tables, and 25 solved MCQs. Unlock free via in-app review.",
        path: PAGE_PATH,
        imagePath: "/images/gpat-preview/page_01.png",
        imageAlt: "PharmaCode GPAT Pharmacology Quick Revision Notes",
        type: "article",
    }),
};

const DEMO_PAGES: DemoPageItem[] = [
    {
        num: "01",
        title: "Official Cover — GPAT 2027",
        url: "/images/gpat-preview/page_01.png",
        subtitle: "30-Page High-Yield Pharmacology Rapid Revision",
    },
    {
        num: "02",
        title: "Unit 1: PK & First-Pass Mnemonic",
        url: "/images/gpat-preview/page_02.png",
        subtitle: "ADME, Ion Trapping, VP SINGH & CYP450 Inducers",
    },
    {
        num: "22",
        title: "Unit 8: Master DOC & Antidotes",
        url: "/images/gpat-preview/page_22.png",
        subtitle: "Instant lookup for Drug of Choice, Antidotes & Teratogens",
    },
    {
        num: "27",
        title: "Unit 10: 25 Solved GPAT MCQs",
        url: "/images/gpat-preview/page_27.png",
        subtitle: "Exam-grade pharmacology MCQs with one-line reasoning",
    },
];

const UNITS = [
    { num: "Unit 01", title: "General Pharmacology (PK & PD)", desc: "ADME, ion trapping, first-pass 'VP SINGH', CYP inducers/inhibitors, receptor response times & Type A–D ADRs." },
    { num: "Unit 02", title: "Autonomic Nervous System (ANS)", desc: "DUMBELS, Physostigmine vs Neostigmine, Atropine, Propranolol 'ABCDE', BEAST water-soluble β-blockers." },
    { num: "Unit 03", title: "Autacoids & Respiratory", desc: "Histamine H₁–H₃, triptans, COX-1/2 NSAIDs, Paracetamol NAPQI + N-acetylcysteine, Gout & Asthma." },
    { num: "Unit 04", title: "Endocrine Pharmacology", desc: "Antithyroid 'PCM', Insulin 51 aa, OHA (SU, Metformin, DPP-4, SGLT-2), Corticosteroids & SERMs." },
    { num: "Unit 05", title: "CNS & Muscle Relaxants", desc: "NMJ blockers, Guedel stages, N₂O diffusion hypoxia, Halothane MH, BZDs, Antiepileptics 'BD Hisab', Opioids." },
    { num: "Unit 06", title: "CVS, Diuretics, Blood & GIT", desc: "ACEi prodrugs 'Captain Lassi', Digitalis, Vaughan Williams Class I–IV, Nephron diuretics & H. pylori 'COMT'." },
    { num: "Unit 07", title: "Chemotherapy & Anticancer", desc: "β-lactams, Cotrimoxazole 1:5/1:20, Anti-TB 'PERIS', Doxorubicin/Dexrazoxane & Cyclophosphamide/Mesna." },
    { num: "Unit 08", title: "Master Tables (DOC, Antidotes, Teratogens)", desc: "Drug of Choice, Poisoning Antidotes, ADRs 'DISCO', Teratogens (Lithium = Ebstein's anomaly) & mAbs." },
    { num: "Unit 09", title: "PK Formulas & 13 MCQ Trap Alerts", desc: "Vd, Cl, t½, loading/maintenance dose, injection angles & common GPAT exam traps." },
    { num: "Unit 10", title: "25 Solved GPAT Practice MCQs", desc: "Exam-standard pharmacology MCQs with crisp explanations for final self-testing." },
];

export default function GpatPharmacologyKitPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "GPAT Pharmacology Quick Revision Notes", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "GPAT Pharmacology Quick Revision Notes (2026 Edition) — 10 Units & 25 MCQs",
                    description:
                        "30-page GPAT Pharmacology rapid revision notes covering 10 high-yield units, mnemonics, DOC & Antidote master tables, and 25 solved MCQs.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-16",
                    dateModified: "2026-12-29",
                    imageUrl: "/images/gpat-preview/page_01.png",
                })}
            />

            <Breadcrumb items={breadcrumbs} />

            {/* ── HERO ── */}
            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#064E3B] via-[#0F766E] to-[#10B981] p-6 sm:p-10 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider">
                        GPAT 2027 · Pharmacology Rapid Revision
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FCD34D] text-[#064E3B] text-[11px] font-black uppercase tracking-wider">
                        30 Pages · Free via 1 In-App Review
                    </span>
                </div>
                <h1 className="font-display text-[26px] sm:text-[38px] font-black leading-tight mb-3">
                    GPAT Pharmacology Quick Revision Notes (2026 Edition)
                </h1>
                <p className="font-sans text-[14px] sm:text-[16px] text-white/90 max-w-[780px] leading-relaxed mb-5">
                    A crisp 30-page pharmacology revision handbook engineered for GPAT, NIPER-JEE, and B.Pharm university exams. Covers all 10 pharmacology units with high-yield mnemonics, Drug-of-Choice &amp; Antidote master tables, PK formulas, 13 MCQ trap alerts, and 25 solved GPAT MCQs.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-[12px] text-white/80 font-sans">
                    <span>Published: Dec 16, 2026</span>
                    <span>•</span>
                    <span>Updated: Dec 29, 2026</span>
                    <span>•</span>
                    <span>Reviewed by PharmaCode Editorial &amp; Academic Team</span>
                </div>
            </header>

            {/* ── UNLOCK FREE CTA BANNER ── */}
            <section
                id="get-guide"
                className="mb-10 rounded-[18px] border-2 border-[#99F6E4] bg-gradient-to-r from-[#F0FDFA] via-white to-[#ECFDF5] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
                <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#0F766E] mb-1">
                        <Star size={14} /> 100% Free Community Unlock
                    </div>
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B] mb-1">
                        Unlock the 30-Page GPAT Pharmacology Kit Free in App
                    </h2>
                    <p className="font-sans text-[13px] sm:text-[14px] text-[#4B5563]">
                        Open the PharmaCode Android app, submit one quick honest review in the In-App Feedback section, and get instant lifetime access to all 30 pages!
                    </p>
                </div>
                <a
                    href={playStoreUrl("gpat-pharmacology-quick-revision-notes")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0F766E] text-white font-display font-extrabold text-[14px] shadow-md hover:bg-[#115E59] transition-colors"
                >
                    Unlock Free on App <ArrowRight size={16} />
                </a>
            </section>

            {/* ── AEO DIRECT ANSWER 1 ── */}
            <section className="mb-10">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    What is inside the GPAT Pharmacology Quick Revision Kit?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F0FDFA] border-l-4 border-[#0F766E] p-4 rounded-r-xl">
                    This 30-page revision kit condenses General Pharmacology, ANS, Autacoids, Endocrine, CNS, CVS, Diuretics, and Chemotherapy into 10 structured units, alongside Master Tables for Drugs of Choice, Antidotes, Teratogens, Pharmacokinetic formulas, 13 common MCQ trap alerts, and 25 solved GPAT practice questions.
                </p>
            </section>

            {/* ── SAMPLE PAGES PREVIEW ── */}
            <section id="demo-preview" className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-1">
                    Inside the PDF · Verified Sample Pages
                </h2>
                <p className="font-sans text-[13px] text-[#64748B] mb-4">
                    Real pages extracted from the 30-page 2026 GPAT Pharmacology manual
                </p>
                <ProtectedDemoGrid pages={DEMO_PAGES} targetHref="#get-guide" />
            </section>

            {/* ── 10-UNIT SYLLABUS ── */}
            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-5">
                    10-Unit High-Yield Revision Roadmap
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {UNITS.map((unit) => (
                        <div
                            key={unit.num}
                            className="rounded-[14px] border border-[#E2E8F0] bg-white p-4 shadow-2xs"
                        >
                            <span className="text-[11px] font-black uppercase tracking-wider text-[#0F766E]">
                                {unit.num}
                            </span>
                            <h3 className="font-display text-[16px] font-bold text-[#1A2B6B] mt-0.5 mb-1">
                                {unit.title}
                            </h3>
                            <p className="font-sans text-[13px] text-[#475569] leading-relaxed">
                                {unit.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── HIGH-YIELD ANTIDOTE & DOC MASTER TABLE ── */}
            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    How should I revise antidote mechanisms for GPAT?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed mb-5">
                    For each example, identify the toxic agent, its effect and how the antidote changes that effect. This table is for exam revision, not a treatment guide. In suspected poisoning, seek emergency medical help immediately. Clinical decisions depend on the exposure and require professional assessment.
                    {" "}<cite><a className="underline" href="https://www.merckmanuals.com/professional/multimedia/table/common-specific-antidotes" target="_blank" rel="noopener noreferrer">Merck Manual Professional: Common Specific Antidotes</a></cite>
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#F0FDFA] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Toxic Agent / Overdose</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Specific Antidote</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Key Mechanism / Exam Note</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            <tr>
                                <td className="p-3.5 font-semibold">Paracetamol (NAPQI)</td>
                                <td className="p-3.5 font-bold text-[#0F766E]">N-Acetylcysteine (NAC)</td>
                                <td className="p-3.5">Replenishes hepatic glutathione (GSH)</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Organophosphates (OP)</td>
                                <td className="p-3.5 font-bold text-[#0F766E]">Atropine + Pralidoxime (2-PAM)</td>
                                <td className="p-3.5">2-PAM reactivates AChE before aging</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Atropine / Belladonna</td>
                                <td className="p-3.5 font-bold text-[#0F766E]">Physostigmine</td>
                                <td className="p-3.5">Crosses the blood–brain barrier. Use is limited to selected cases under specialist supervision.</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Opioids</td>
                                <td className="p-3.5 font-bold text-[#0F766E]">Naloxone</td>
                                <td className="p-3.5">Antagonizes opioid receptors</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* ── REFERENCES ── */}
            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Authoritative Academic References
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                        <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#0F766E] hover:underline">
                            pci.nic.in — B.Pharm Pharmacology I, II &amp; III Syllabus
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">WHO Essential Medicines &amp; Toxicology:</cite>{" "}
                        <a href="https://www.who.int/" target="_blank" rel="noopener noreferrer" className="text-[#0F766E] hover:underline">
                            who.int — International Pharmacopoeia &amp; Poisoning Guidelines
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">CDSCO India:</cite>{" "}
                        <a href="https://cdsco.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#0F766E] hover:underline">
                            cdsco.gov.in — National Regulatory Drug Safety Standards
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner campaign="gpat-pharmacology-quick-revision-notes_banner" />
        </div>
    );
}
