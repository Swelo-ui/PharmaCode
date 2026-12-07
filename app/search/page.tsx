import Link from "next/link";
import type { Metadata } from "next";
import { Search, BookOpen, FileText, ArrowRight } from "lucide-react";
import { SEMESTERS } from "@/lib/syllabus";
import { absUrl } from "@/lib/site";
import { Breadcrumb } from "@/components/Breadcrumb";

export const metadata: Metadata = {
    title: "Search B.Pharm Syllabus, Subjects & Notes",
    description:
        "Search across all 8 semesters of B.Pharm PCI NEP 2020 subjects, course codes (BP101T–BP810RP), unit topics, and career guides on PharmaCode.",
    alternates: { canonical: absUrl("/search/") },
    robots: { index: false, follow: true },
};

const GUIDES = [
    {
        title: "Regulatory Affairs (RA) Complete Guide",
        description: "20-section guide covering CDSCO, DCGI, CTD, eCTD, NDA, ANDA, and RA interviews.",
        href: "/blog/regulatory-affairs-complete-guide/",
        tag: "Career Guide",
    },
    {
        title: "Pharmacovigilance Interview Preparation Kit",
        description: "ICSR processing, MedDRA coding, WHO-UMC causality scale, and 15+ interview Q&A.",
        href: "/blog/pharmacovigilance-interview-preparation-kit/",
        tag: "PV Kit",
    },
    {
        title: "10 Free Pharmacovigilance Courses (WHO-UMC)",
        description: "Free online Pharmacovigilance & Drug Safety courses with verified certificates.",
        href: "/blog/free-pharmacovigilance-courses-who-umc/",
        tag: "Free Courses",
    },
    {
        title: "Free Pharmaceutical Quality Assurance (QA) Course",
        description: "Master GMP, ALCOA+, IPQC, CAPA, and Audits with free certification.",
        href: "/blog/free-pharmaceutical-quality-assurance-certification/",
        tag: "Free Certification",
    },
];

export default function SearchPage({
    searchParams,
}: {
    searchParams?: { q?: string };
}) {
    const rawQuery = (searchParams?.q || "").trim();
    const query = rawQuery.toLowerCase();

    const matchedSubjects = query
        ? SEMESTERS.flatMap((sem) =>
              sem.subjects
                  .filter((sub) => {
                      const inCode = sub.code.toLowerCase().includes(query);
                      const inName = sub.name.toLowerCase().includes(query);
                      const inUnits = sub.units.some(
                          (u) =>
                              u.title.toLowerCase().includes(query) ||
                              u.topics.some((t) => t.toLowerCase().includes(query))
                      );
                      return inCode || inName || inUnits;
                  })
                  .map((sub) => ({ sem, sub }))
          )
        : [];

    const matchedGuides = query
        ? GUIDES.filter(
              (g) =>
                  g.title.toLowerCase().includes(query) ||
                  g.description.toLowerCase().includes(query) ||
                  g.tag.toLowerCase().includes(query)
          )
        : GUIDES;

    return (
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
            <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Search", href: "/search/" }]} />

            <header className="mt-4 mb-8">
                <h1 className="font-display text-[26px] sm:text-[34px] font-black text-primary tracking-tight mb-2">
                    Search B.Pharm Syllabus &amp; Notes
                </h1>
                <p className="font-sans text-[14px] text-[#6B7FA3]">
                    Search by subject name, course code (e.g. <code className="font-mono text-primary">BP101T</code>,{" "}
                    <code className="font-mono text-primary">BP604T</code>), unit topic, or career guide.
                </p>

                <form action="/search/" method="get" className="mt-5 flex flex-col sm:flex-row gap-2.5">
                    <label htmlFor="site-search-input" className="sr-only">
                        Search PharmaCode
                    </label>
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7FA3] pointer-events-none"
                        />
                        <input
                            id="site-search-input"
                            type="search"
                            name="q"
                            defaultValue={rawQuery}
                            placeholder="Try: Python, Pharmacology, BP101T, Pharmacovigilance..."
                            className="w-full min-h-[44px] rounded-[12px] border border-[#DDE8FF] bg-white pl-10 pr-4 py-2.5 font-sans text-[14px] text-primary placeholder:text-[#6B7FA3]/70 focus:border-[#4C6EF5] focus:outline-none focus:ring-2 focus:ring-[#4C6EF5]/20"
                        />
                    </div>
                    <button
                        type="submit"
                        className="min-h-[44px] rounded-[12px] bg-[#1A2B6B] px-6 py-2.5 font-display text-[14px] font-extrabold text-white transition-colors hover:bg-[#4C6EF5]"
                    >
                        Search
                    </button>
                </form>
            </header>

            {query ? (
                <div className="space-y-8">
                    <section>
                        <h2 className="font-display text-[18px] font-extrabold text-primary mb-3 flex items-center gap-2">
                            <BookOpen size={18} className="text-[#4C6EF5]" />
                            Syllabus Subjects ({matchedSubjects.length})
                        </h2>
                        {matchedSubjects.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {matchedSubjects.map(({ sem, sub }) => (
                                    <Link
                                        key={`${sem.num}-${sub.code}`}
                                        href={`/syllabus/semester-${sem.num}/${sub.slug}/`}
                                        className="rounded-[14px] border border-[#DDE8FF] bg-white p-4 transition-all hover:border-[#4C6EF5] hover:shadow-sm"
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-1.5">
                                            <span className="font-mono text-[12px] font-bold text-[#4C6EF5] bg-[#EEF2FF] px-2.5 py-0.5 rounded-full">
                                                {sub.code}
                                            </span>
                                            <span className="font-sans text-[12px] font-semibold text-[#6B7FA3]">
                                                Semester {sem.num} · {sub.credits} Cr
                                            </span>
                                        </div>
                                        <div className="font-display text-[15px] font-extrabold text-primary leading-snug">
                                            {sub.name}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <p className="rounded-[14px] border border-[#DDE8FF] bg-white p-5 font-sans text-[14px] text-[#6B7FA3]">
                                No subjects matched &ldquo;{rawQuery}&rdquo;. Try browsing all{" "}
                                <Link href="/syllabus/" className="font-bold text-[#4C6EF5] underline">
                                    8 Semesters
                                </Link>{" "}
                                or{" "}
                                <Link href="/notes/" className="font-bold text-[#4C6EF5] underline">
                                    Free Notes PDF Hub
                                </Link>
                                .
                            </p>
                        )}
                    </section>

                    {matchedGuides.length > 0 && (
                        <section>
                            <h2 className="font-display text-[18px] font-extrabold text-primary mb-3 flex items-center gap-2">
                                <FileText size={18} className="text-[#4C6EF5]" />
                                Career &amp; Certification Guides ({matchedGuides.length})
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {matchedGuides.map((g) => (
                                    <Link
                                        key={g.href}
                                        href={g.href}
                                        className="rounded-[14px] border border-[#DDE8FF] bg-white p-4 transition-all hover:border-[#4C6EF5]"
                                    >
                                        <span className="inline-block font-sans text-[11px] font-bold uppercase tracking-wider text-[#4C6EF5] mb-1">
                                            {g.tag}
                                        </span>
                                        <div className="font-display text-[15px] font-extrabold text-primary mb-1">
                                            {g.title}
                                        </div>
                                        <p className="font-sans text-[13px] text-[#6B7FA3]">{g.description}</p>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            ) : (
                <section>
                    <h2 className="font-display text-[18px] font-extrabold text-primary mb-3">
                        Popular B.Pharm Semesters &amp; Guides
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                        {SEMESTERS.map((sem) => (
                            <Link
                                key={sem.num}
                                href={`/syllabus/semester-${sem.num}/`}
                                className="rounded-[14px] border border-[#DDE8FF] bg-white p-4 text-center transition-all hover:border-[#4C6EF5]"
                            >
                                <div className="font-display text-[15px] font-extrabold text-primary">
                                    Semester {sem.num}
                                </div>
                                <div className="font-sans text-[12px] text-[#6B7FA3] mt-0.5">
                                    {sem.subjects.length} Subjects · {sem.credits} Cr
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {GUIDES.map((g) => (
                            <Link
                                key={g.href}
                                href={g.href}
                                className="flex items-center justify-between gap-3 rounded-[14px] border border-[#DDE8FF] bg-white p-4 transition-all hover:border-[#4C6EF5]"
                            >
                                <div>
                                    <div className="font-display text-[15px] font-extrabold text-primary">{g.title}</div>
                                    <p className="font-sans text-[12px] text-[#6B7FA3] mt-0.5">{g.description}</p>
                                </div>
                                <ArrowRight size={16} className="shrink-0 text-[#4C6EF5]" />
                            </Link>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
