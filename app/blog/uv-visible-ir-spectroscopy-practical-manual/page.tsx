import type { Metadata } from "next";
import Link from "next/link";
import { ArticleFormula } from "@/components/ArticleFormula";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, articleSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata, playStoreUrl } from "@/lib/site";
import { ProtectedDemoGrid, type DemoPageItem } from "@/components/ProtectedDemoGrid";
import { PlayStoreBanner } from "@/components/PlayStoreBanner";
import { RecommendedBooks } from "@/components/RecommendedBooks";
import { getBooksByCategories } from "@/lib/affiliate-books";
import {
    BookOpen,
    Calculator,
    CheckCircle2,
    FileText,
    FlaskConical,
    Layers,
    ShieldCheck,
    Sparkles,
    Waves,
    ArrowRight,
} from "lucide-react";

const PAGE_PATH = "/blog/uv-visible-ir-spectroscopy-practical-manual/";

export const metadata: Metadata = {
    title: "UV-Visible-IR Spectroscopy: A Practical Training Manual (51 Pages)",
    description:
        "Complete 51-page UV-Visible-IR Spectroscopy Practical Training Manual for B.Pharm BP701T & GPAT. Covers EMR, Beer-Lambert Law numericals, Woodward-Fieser Rules, IR group frequencies, instrumentation & Page-50 revision sheet.",
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "UV Visible IR spectroscopy manual PDF",
        "BP701T instrumental methods of analysis notes",
        "Beer Lambert law numericals GPAT",
        "Woodward Fieser rules dienes enones",
        "IR spectroscopy group frequencies table",
        "PharmaCode spectroscopy manual",
        "B.Pharm semester 7 spectroscopy notes",
    ],
    ...buildSocialMetadata({
        title: "UV-Visible-IR Spectroscopy: A Practical Training Manual — PharmaCode",
        description:
            "51-page practical manual covering Beer-Lambert Law, Woodward-Fieser Rules & IR Group Frequencies with solved GPAT numericals.",
        path: PAGE_PATH,
        imagePath: "/images/uv-preview/page_01.png",
        imageAlt: "PharmaCode UV-Visible-IR Spectroscopy Practical Training Manual",
        type: "article",
    }),
};

const DEMO_PAGES: DemoPageItem[] = [
    {
        num: "01",
        title: "Official Manual Cover",
        url: "/images/uv-preview/page_01.png",
        subtitle: "2026 Edition · 51-Page Practical Training Manual",
    },
    {
        num: "05",
        title: "Ch 1: Introduction to Spectroscopy",
        url: "/images/uv-preview/page_05.png",
        subtitle: "Chapter 1 Opening — EMR, Wave Mechanics & Units",
    },
    {
        num: "12",
        title: "Ch 2: Visible Spectroscopy (Colorimetry)",
        url: "/images/uv-preview/page_12.png",
        subtitle: "Chapter 2 Opening — Beer-Lambert Law & Colorimetry",
    },
    {
        num: "36",
        title: "Ch 4: Infrared (IR) Spectroscopy",
        url: "/images/uv-preview/page_36.png",
        subtitle: "Chapter 4 Opening — Vibrational Modes & Group Frequencies",
    },
];

const CHAPTERS = [
    {
        ch: "Chapter 01 (pp. 4–11)",
        title: "Introduction to Spectroscopy & EMR",
        desc: "Wave mechanics, Planck equation (E = hν = hc/λ = hcν̃), Kayser (cm⁻¹) & Fresnel (10¹² Hz) units, dispersion and EM spectrum.",
        icon: Waves,
        color: "#4338CA",
    },
    {
        ch: "Chapter 02 (pp. 12–21)",
        title: "Visible Spectroscopy & Colorimetry",
        desc: "400–800 nm range, Beer-Lambert Law (A = εcl = A¹%·l·c), solved GPAT/GATE numericals, two-component assay, and complementary filters.",
        icon: Calculator,
        color: "#2563EB",
    },
    {
        ch: "Chapter 03 (pp. 22–35)",
        title: "UV Spectroscopy & Woodward-Fieser Rules",
        desc: "Electronic transitions (σ→σ*, n→σ*, π→π*, n→π*), K/R/B/E bands, spectral shifts, diene & enone base values, D₂/Xe lamps and quartz cuvettes.",
        icon: FlaskConical,
        color: "#7C3AED",
    },
    {
        ch: "Chapter 04 (pp. 36–49)",
        title: "Infrared (IR) Spectroscopy & Instrumentation",
        desc: "4000–650 cm⁻¹ regions, dipole moment rule, Hooke's law, degrees of freedom (3n−5 / 3n−6), Fermi resonance, KBr pellet (1:100) & detectors.",
        icon: Layers,
        color: "#0D9488",
    },
    {
        ch: "Page 50",
        title: "One-Page Quick Revision Sheet",
        desc: "All key formulas, lamp wavelengths, cuvette materials, Woodward-Fieser base values, and IR group frequencies on one high-yield page.",
        icon: Sparkles,
        color: "#D97706",
    },
];

export default function UvSpectroscopyManualPage() {
    const breadcrumbs = [
        { name: "Home", href: "/" },
        { name: "Blog", href: "/blog/" },
        { name: "UV-Visible-IR Spectroscopy Manual", href: PAGE_PATH },
    ];

    return (
        <div className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <JsonLd data={breadcrumbSchema(breadcrumbs)} />
            <JsonLd
                data={articleSchema({
                    title: "UV-Visible-IR Spectroscopy: A Practical Training Manual (2026 Edition)",
                    description:
                        "51-page practical manual covering EMR, Beer-Lambert Law numericals, Woodward-Fieser Rules, and IR Group Frequencies for B.Pharm BP701T & GPAT.",
                    url: PAGE_PATH,
                    datePublished: "2026-12-16",
                    dateModified: "2026-12-16",
                    imageUrl: "/images/uv-preview/page_01.png",
                })}
            />

            <Breadcrumb items={breadcrumbs} />

            {/* ── HERO ── */}
            <header className="mt-5 mb-8 rounded-[22px] bg-gradient-to-br from-[#1E1B4B] via-[#3730A3] to-[#4F46E5] p-6 sm:p-10 text-white shadow-xl">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider">
                        BP701T · GPAT &amp; QC Analytical Kit
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F59E0B] text-[#1E1B4B] text-[11px] font-black uppercase tracking-wider">
                        51 Pages · ₹89 on Android App
                    </span>
                </div>
                <h1 className="font-display text-[26px] sm:text-[38px] font-black leading-tight mb-3">
                    UV-Visible-IR Spectroscopy: A Practical Training Manual (2026 Edition)
                </h1>
                <p className="font-sans text-[14px] sm:text-[16px] text-white/90 max-w-[780px] leading-relaxed mb-5">
                    Built for B.Pharm Semester 7 (Instrumental Methods of Analysis — BP701T), GPAT aspirants, and Analytical QC freshers. Includes solved Beer-Lambert assay numericals, Woodward-Fieser λmax rules, IR group frequency tables, and a dedicated Page-50 Quick Revision Sheet.
                </p>
                <div className="flex flex-wrap items-center gap-3 text-[12px] text-white/80 font-sans">
                    <span>Published: Dec 16, 2026</span>
                    <span>•</span>
                    <span>Updated: Dec 16, 2026</span>
                    <span>•</span>
                    <span>Reviewed by PharmaCode Editorial &amp; Academic Team</span>
                </div>
            </header>

            {/* ── BUY KIT PROMO BANNER ── */}
            <section
                id="get-guide"
                className="mb-10 rounded-[18px] border-2 border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] via-white to-[#F5F3FF] p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            >
                <div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#4338CA] mb-1">
                        <ShieldCheck size={14} /> Instant Lifetime Access on PharmaCode App
                    </div>
                    <h2 className="font-display text-[20px] sm:text-[24px] font-black text-[#1A2B6B] mb-1">
                        Unlock the Complete 51-Page Manual for just ₹89
                    </h2>
                    <p className="font-sans text-[13px] sm:text-[14px] text-[#4B5563]">
                        Includes offline smart PDF reader access, all 4 chapters, solved GPAT numericals &amp; Page-50 cheat sheet (also included in the ₹499 VIP Pass).
                    </p>
                </div>
                <a
                    href={playStoreUrl("uv-visible-ir-spectroscopy-practical-manual")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#4338CA] text-white font-display font-extrabold text-[14px] shadow-md hover:bg-[#3730A3] transition-colors"
                >
                    Buy Kit · ₹89 on App <ArrowRight size={16} />
                </a>
            </section>

            {/* ── AEO DIRECT ANSWER 1 ── */}
            <section className="mb-10">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    What does the UV-Visible-IR Spectroscopy Practical Manual cover?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed bg-[#F8FAFF] border-l-4 border-[#4338CA] p-4 rounded-r-xl">
                    This 51-page manual covers electromagnetic radiation fundamentals, Beer-Lambert Law assay calculations, UV electronic transitions, Woodward-Fieser λmax rules for conjugated dienes and enones, and Infrared (4000–650 cm⁻¹) group frequency interpretation, instrumentation, and sample handling aligned with PCI B.Pharm BP701T and GPAT syllabi.
                </p>
            </section>

            {/* ── SAMPLE PAGES PREVIEW ── */}
            <section id="demo-preview" className="mb-12">
                <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                        <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B]">
                            Inside the Manual · Sample Preview Pages
                        </h2>
                        <p className="font-sans text-[13px] text-[#64748B]">
                            Verified pages directly from the 51-page 2026 edition PDF
                        </p>
                    </div>
                </div>
                <ProtectedDemoGrid pages={DEMO_PAGES} targetHref="#get-guide" />
            </section>

            {/* ── 4 CHAPTERS + REVISION SHEET ── */}
            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-5">
                    Complete Chapter-by-Chapter Breakdown
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {CHAPTERS.map((item) => (
                        <div
                            key={item.ch}
                            className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 shadow-2xs"
                        >
                            <div className="flex items-center gap-2.5 mb-2">
                                <div
                                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                                    style={{ background: `${item.color}15`, color: item.color }}
                                >
                                    <item.icon size={18} />
                                </div>
                                <span
                                    className="text-[11px] font-extrabold uppercase tracking-wider"
                                    style={{ color: item.color }}
                                >
                                    {item.ch}
                                </span>
                            </div>
                            <h3 className="font-display text-[17px] font-bold text-[#1A2B6B] mb-1.5">
                                {item.title}
                            </h3>
                            <p className="font-sans text-[13px] text-[#475569] leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <ArticleFormula kind="molarity" />
            <ArticleFormula kind="dilution" />
            <ArticleFormula kind="beer" />

            {/* ── WOODWARD-FIESER & BEER-LAMBERT REFERENCE TABLE ── */}
            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    How do Woodward-Fieser base values work for UV λmax calculation?
                </h2>
                <p className="answer-block font-sans text-[15px] text-[#334155] leading-relaxed mb-5">
                    Woodward-Fieser rules predict the UV absorption maximum (λmax) of conjugated dienes and α,β-unsaturated carbonyl compounds by starting from a parent chromophore base value and adding fixed wavelength increments for alkyl substituents, exocyclic double bonds, and conjugated double-bond extensions.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                    <table className="w-full text-left border-collapse text-[13px] sm:text-[14px]">
                        <thead>
                            <tr className="bg-[#EEF2FF] text-[#1A2B6B] font-display font-extrabold">
                                <th className="p-3.5 border-b border-[#E2E8F0]">Parent Chromophore</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Base λmax (nm)</th>
                                <th className="p-3.5 border-b border-[#E2E8F0]">Key Increment Example</th>
                            </tr>
                        </thead>
                        <tbody className="font-sans text-[#334155] divide-y divide-[#F1F5F9]">
                            <tr>
                                <td className="p-3.5 font-semibold">Acyclic / Heteroannular Diene</td>
                                <td className="p-3.5 font-mono font-bold text-[#4338CA]">217 / 215 nm</td>
                                <td className="p-3.5">+30 nm per double bond extending conjugation</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Homoannular Conjugated Diene</td>
                                <td className="p-3.5 font-mono font-bold text-[#4338CA]">253 nm</td>
                                <td className="p-3.5">+5 nm per alkyl substituent / ring residue</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">Acyclic or 6-Membered Enone</td>
                                <td className="p-3.5 font-mono font-bold text-[#4338CA]">215 nm</td>
                                <td className="p-3.5">+10 nm (α), +12 nm (β), +18 nm (γ/δ) alkyl</td>
                            </tr>
                            <tr>
                                <td className="p-3.5 font-semibold">5-Membered Cyclic Enone</td>
                                <td className="p-3.5 font-mono font-bold text-[#4338CA]">202 nm</td>
                                <td className="p-3.5">+5 nm exocyclic double bond; +39 nm homoannular</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            {/* ── KEY INSTRUMENTATION SUMMARY ── */}
            <section className="mb-12">
                <h2 className="font-display text-[22px] sm:text-[26px] font-black text-[#1A2B6B] mb-3">
                    Which light sources, cuvettes, and detectors are used in UV-Vis and IR?
                </h2>
                <ul className="space-y-2.5 font-sans text-[14px] text-[#334155]">
                    {[
                        "UV Light Sources: Deuterium (D₂) discharge lamp (160–375 nm), Hydrogen lamp, and Xenon arc lamp.",
                        "Visible Light Source: Tungsten-filament halogen lamp (350–2500 nm).",
                        "Cuvettes: Quartz/fused silica for UV (<350 nm); borosilicate glass or optical plastic only for Visible (>350 nm).",
                        "IR Light Sources: Nernst glower (Zr/Y/Th oxides), Globar (silicon carbide rod), Nichrome wire, and Hg arc.",
                        "IR Optics & Sampling: NaCl, KBr, or CsI cells (never glass/quartz); KBr pellet (1:100 sample:KBr) or Nujol mull.",
                        "Detectors: Photomultiplier Tube (PMT) & Photodiode Array for UV-Vis; Thermocouple, Bolometer, Golay cell & DTGS for IR.",
                    ].map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                            <CheckCircle2 size={17} className="text-[#10B981] shrink-0 mt-0.5" />
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <RecommendedBooks
                books={getBooksByCategories(["spectroscopy"])}
                title="Recommended Spectroscopy Books & Lab Calculator"
                subtitle="Standard references for UV-Vis/IR numericals, instrumental analysis & GPAT preparation."
            />

            {/* ── REFERENCES ── */}
            <section className="mb-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-[15px] font-bold text-[#1A2B6B] mb-2 flex items-center gap-2">
                    <BookOpen size={16} /> Authoritative Academic References
                </h3>
                <ul className="space-y-1.5 text-[12.5px] font-sans text-[#475569]">
                    <li>
                        <cite className="not-italic font-semibold">Pharmacy Council of India (PCI):</cite>{" "}
                        <a href="https://www.pci.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[#4338CA] hover:underline">
                            pci.nic.in — B.Pharm BP701T Instrumental Methods of Analysis Syllabus
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">USP General Chapter &lt;857&gt; &amp; &lt;854&gt;:</cite>{" "}
                        <a href="https://www.usp.org/" target="_blank" rel="noopener noreferrer" className="text-[#4338CA] hover:underline">
                            usp.org — Ultraviolet-Visible &amp; Mid-Infrared Spectroscopy Standards
                        </a>
                    </li>
                    <li>
                        <cite className="not-italic font-semibold">ICH Q2(R2) Validation:</cite>{" "}
                        <a href="https://www.ich.org/" target="_blank" rel="noopener noreferrer" className="text-[#4338CA] hover:underline">
                            ich.org — Analytical Procedure Validation Guidelines
                        </a>
                    </li>
                </ul>
            </section>

            <PlayStoreBanner campaign="uv-visible-ir-spectroscopy-practical-manual_banner" />
        </div>
    );
}
