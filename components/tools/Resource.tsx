import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ExternalLink,
  FileText,
  FlaskConical,
  HelpCircle,
  Info,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumb } from "@/components/Breadcrumb";
import {
  breadcrumbSchema,
  webPageSpeakableSchema,
} from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";
import { catalog, entries } from "@/lib/tools/catalog";
import { guides, type GuidedTool } from "@/lib/tools/guides";

const DATE_PUBLISHED = "2026-12-24";


export function metadataFor(id: GuidedTool): Metadata {
  const [, path, , description] = catalog[id];
  const guide = guides[id];
  return {
    title: guide.seoTitle,
    description,
    keywords: guide.keywords,
    alternates: { canonical: absUrl(path) },
    ...buildSocialMetadata({
      title: `${guide.seoTitle} | PharmaCode`,
      description,
      path,
      imageAlt: `${guide.h1} — PharmaCode`,
    }),
  };
}

export function Resource({
  id,
  children,
}: {
  id: GuidedTool;
  children: React.ReactNode;
}) {
  const [name, path, , description] = catalog[id];
  const guide = guides[id];
  const DATE_MODIFIED = id === "hub" ? "2027-01-01" : "2026-12-28";
  const modifiedLabel = id === "hub" ? "1 January 2027" : "28 December 2026";
  const crumbs = [
    { name: "Home", href: "/" },
    ...(id === "hub" ? [] : [{ name: "Tools", href: "/tools/" }]),
    { name, href: path },
  ];
  const learning = ["dictionary", "viva", "hub"].includes(id);

  const appSchema = {
    "@context": "https://schema.org",
    "@type":
      id === "hub"
        ? "CollectionPage"
        : learning
          ? "LearningResource"
          : "WebApplication",
    name: guide.h1,
    url: absUrl(path),
    description,
    inLanguage: "en-IN",
    author: {
      "@type": "EducationalOrganization",
      "@id": absUrl("/#organization"),
      name: "PharmaCode",
      url: absUrl("/about/"),
    },
    datePublished: DATE_PUBLISHED,
    dateModified: DATE_MODIFIED,
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      category: "Free",
    },
    ...(learning
      ? {}
      : {
          applicationCategory: "EducationalApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript for live calculation.",
        }),
  };

  const relatedTools =
    id === "hub"
      ? []
      : entries
          .filter(([key]) => key !== "hub" && key !== id)
          .sort(([, a], [, b]) => {
            const currentCat = catalog[id][2];
            const aMatch = a[2] === currentCat ? 0 : 1;
            const bMatch = b[2] === currentCat ? 0 : 1;
            return aMatch - bMatch;
          })
          .slice(0, 4);

  const hubItemListSchema =
    id === "hub"
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Free Pharmacy Tools & Calculators — PharmaCode",
          description,
          numberOfItems: entries.length - 1,
          itemListElement: entries
            .slice(1)
            .map(([, [tName, tPath]], idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: tName,
              url: absUrl(tPath),
            })),
        }
      : null;

  const isWideApp = id === "hplc" || id === "titration";

  return (
    <article
      className={`mx-auto w-full px-3 sm:px-6 lg:px-8 py-4 sm:py-6 overflow-x-clip ${
        isWideApp ? "max-w-[1440px]" : "max-w-[1120px]"
      }`}
    >
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          webPageSpeakableSchema(
            path,
            ["h1", ".answer-block", ".faq-answer"],
            `${DATE_PUBLISHED}T00:00:00+05:30`,
            `${DATE_MODIFIED}T00:00:00+05:30`,
          ),
          appSchema,
          ...(hubItemListSchema ? [hubItemListSchema] : []),
        ]}
      />

      <Breadcrumb items={crumbs} />

      {/* ── Hero Banner (compact so tool starts above the fold like iLovePDF) ── */}
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A2B6B] via-[#243B8A] to-[#4C6EF5] p-5 sm:p-7 text-white shadow-card">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-16 left-1/3 h-40 w-40 rounded-full bg-[#7B9BF7]/20 blur-2xl"
        />
        <div className="relative z-10">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-white/95 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {guide.badge}
          </div>
          <h1 className="font-display text-[26px] sm:text-[36px] lg:text-[40px] font-black leading-[1.15] tracking-tight text-white">
            {guide.h1}
          </h1>
          <p className="mt-3 max-w-[740px] text-left font-sans text-[14px] sm:text-[16px] leading-relaxed text-[#E0E8FF]">
            {description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-semibold text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#86EFAC]" aria-hidden />
              100% Free · Browser-Based
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#93C5FD]" aria-hidden />
              Updated{" "}
              <time dateTime={DATE_MODIFIED}>{modifiedLabel}</time>
            </span>
          </div>
        </div>
      </header>

      {/* ── Interactive Tool Workbench (full-bleed for 3D HPLC app, card for calculators) ── */}
      {isWideApp ? (
        <div className="mt-5">{children}</div>
      ) : (
        <div className="mt-5 rounded-2xl sm:rounded-3xl border border-border-soft bg-white p-4 sm:p-6 lg:p-7 shadow-card">
          {children}
        </div>
      )}

      {/* ── SEO / AEO / GEO Reading Column ── */}
      <div className={isWideApp ? "mx-auto max-w-[1120px]" : ""}>

      {/* ── AEO / GEO Direct Answer Summary ──────────────── */}
      <section className="mt-8 rounded-2xl border border-border-soft bg-white p-5 sm:p-7 shadow-sm">
        <div className="mb-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-secondary">
          <Info className="h-3.5 w-3.5" aria-hidden />
          Quick Summary
        </div>
        <p className="answer-block text-left font-sans text-[15px] leading-relaxed text-[#334155]">
          {guide.summary}
        </p>
      </section>

      {/* ── How to Use + Reference Table (Responsive Split) ─ */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-2xl border border-border-soft bg-white p-5 sm:p-6 shadow-sm">
          <h2 className="font-display text-[20px] font-black text-primary leading-snug">
            {guide.stepsTitle}
          </h2>
          <ol className="mt-4 space-y-3">
            {guide.steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 font-sans text-[14px] leading-relaxed text-[#334155]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface font-mono text-[12px] font-bold text-secondary">
                  {i + 1}
                </span>
                <span className="text-justify hyphens-auto [text-justify:inter-word]">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="lg:col-span-6 rounded-2xl border border-border-soft bg-white p-5 sm:p-6 shadow-sm">
          <h2 className="font-display text-[20px] font-black text-primary leading-snug">
            {guide.tableTitle}
          </h2>
          {/* Mobile: zero-slider vertical cards (label on top, full-width value below) */}
          <div className="mt-4 space-y-2.5 sm:hidden">
            {guide.tableRows.map((row, rIdx) => (
              <div
                key={rIdx}
                className="rounded-xl border border-border-soft bg-surface/40 p-3.5 space-y-2.5"
              >
                {row.map((cell, cIdx) => (
                  <div
                    key={cIdx}
                    className="flex flex-col gap-0.5 min-w-0 text-[13.5px] leading-snug"
                  >
                    <span className="text-[10.5px] font-bold uppercase tracking-wider text-text-muted">
                      {guide.tableHeaders[cIdx]}
                    </span>
                    <span
                      className={`w-full min-w-0 text-left break-words ${
                        cIdx === 0
                          ? "font-display font-extrabold text-[14.5px] text-primary"
                          : "font-sans font-medium text-[#334155]"
                      }`}
                    >
                      {cell}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Desktop/Tablet: clean semantic HTML table (zero slider) */}
          <div className="mt-4 hidden sm:block rounded-xl border border-border-soft overflow-hidden">
            <table className="w-full table-fixed border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="bg-surface text-primary">
                  {guide.tableHeaders.map((h) => (
                    <th
                      key={h}
                      className="px-3.5 py-2.5 font-display font-extrabold border-b border-border-soft break-words"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {guide.tableRows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b last:border-b-0 border-border-soft/70 hover:bg-surface/50"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-3.5 py-2.5 text-[#334155] break-words ${
                          cIdx === 0
                            ? "font-semibold text-primary"
                            : "font-sans"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* ── Important Note / Limitations ─────────────────── */}
      <section className="mt-6 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5 sm:p-6">
        <h2 className="font-display text-[17px] font-black text-primary flex items-center gap-2">
          <FlaskConical className="h-5 w-5 text-secondary shrink-0" aria-hidden />
          {guide.noteTitle}
        </h2>
        <p className="mt-2 text-justify hyphens-auto [text-justify:inter-word] font-sans text-[14px] leading-relaxed text-[#1E3A8A]">
          {guide.noteBody}
        </p>
      </section>

      {/* ── Frequently Asked Questions (AEO + FAQPage Schema) */}
      <section className="mt-8 rounded-2xl border border-border-soft bg-white p-5 sm:p-7 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-secondary shrink-0" aria-hidden />
          <h2 className="font-display text-[22px] font-black text-primary">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="divide-y divide-border-soft">
          {guide.faqs.map((faq) => (
            <div key={faq.q} className="py-4 first:pt-1 last:pb-1">
              <h3 className="font-display text-[16px] sm:text-[17px] font-extrabold text-primary leading-snug">
                {faq.q}
              </h3>
              <p className="faq-answer mt-2 text-justify hyphens-auto [text-justify:inter-word] font-sans text-[14px] sm:text-[15px] leading-relaxed text-[#475569]">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Verified References & Editorial Attribution ──── */}
      <section className="mt-6 rounded-2xl border border-border-soft bg-white p-5 sm:p-6 shadow-sm">
        <h2 className="font-display text-[18px] font-black text-primary">
          Verified References &amp; Sources
        </h2>
        <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {guide.references.map(([title, url]) => (
            <li key={url}>
              <cite className="not-italic">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-border-soft bg-surface/60 px-3.5 py-2.5 text-[13px] font-semibold text-primary transition hover:border-secondary hover:bg-surface"
                >
                  <span className="truncate">{title}</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-secondary"
                    aria-hidden
                  />
                </a>
              </cite>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-left font-sans text-[12px] text-text-muted">
          Prepared &amp; reviewed by{" "}
          <Link
            href="/about/"
            className="font-semibold text-secondary hover:underline"
          >
            PharmaCode Academic Editorial Board
          </Link>{" "}
          · Published{" "}
          <time dateTime={DATE_PUBLISHED}>24 December 2026</time> · Last updated{" "}
          <time dateTime={DATE_MODIFIED}>{modifiedLabel}</time>. Educational
          study tool only — not medical advice.
        </p>
      </section>

      {/* ── Related Tools ────────────────────────────────── */}
      {relatedTools.length > 0 && (
        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-display text-[20px] font-black text-primary">
              Explore More Free Tools
            </h2>
            <Link
              href="/tools/"
              className="inline-flex min-h-[44px] items-center gap-1 text-[13px] font-bold text-secondary hover:underline"
            >
              All {entries.length - 1} tools
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {relatedTools.map(([key, [tName, tPath, tCat, tDesc]]) => (
              <Link
                key={key}
                href={tPath}
                className="group flex flex-col rounded-2xl border border-border-soft bg-white p-4 transition hover:-translate-y-0.5 hover:border-secondary hover:shadow-card"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                  {tCat}
                </span>
                <span className="mt-1 font-display text-[15px] font-extrabold text-primary group-hover:text-secondary transition">
                  {tName}
                </span>
                <span className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-text-muted">
                  {tDesc}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── Internal Study Links (Symmetric 2-col on Android) */}
      <nav
        aria-label="Related PharmaCode study resources"
        className="mt-8 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
      >
        {id !== "hub" && (
          <Link
            href="/tools/"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
          >
            All Tools
          </Link>
        )}
        {id === "exam" && (
          <Link
            href="/gpat-mock/"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-white transition hover:bg-secondary"
          >
            GPAT Mock CBT
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        )}
        {(id === "beer" || id === "spectro") && (
          <Link
            href="/blog/uv-visible-ir-spectroscopy-practical-manual/"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
          >
            <FileText className="h-4 w-4 text-secondary shrink-0" aria-hidden />
            UV-Vis Manual
          </Link>
        )}
        {id === "dilution" && (
          <Link
            href="/tools/serial-dilution-calculator/"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
          >
            Serial Dilution
            <ArrowRight className="h-4 w-4 text-secondary shrink-0" aria-hidden />
          </Link>
        )}
        {id === "serialDilution" && (
          <Link
            href="/tools/dilution-calculator/"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
          >
            C₁V₁ = C₂V₂ Dilution
            <ArrowRight className="h-4 w-4 text-secondary shrink-0" aria-hidden />
          </Link>
        )}
        {id === "titration" && (
          <>
            <Link
              href="/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
            >
              <FileText className="h-4 w-4 text-secondary shrink-0" aria-hidden />
              BP111P Manual PDF
            </Link>
            <Link
              href="/tools/molarity-calculator/"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
            >
              Molarity Calculator
              <ArrowRight className="h-4 w-4 text-secondary shrink-0" aria-hidden />
            </Link>
          </>
        )}
        {id === "hplc" && (
          <Link
            href="/tools/uv-vis-spectrophotometer-calculator/"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
          >
            UV-Vis Calculator
            <ArrowRight className="h-4 w-4 text-secondary shrink-0" aria-hidden />
          </Link>
        )}
        {(id === "sgpa" || id === "hub") && (
          <>
            <Link
              href="/tools/sgpa-calculator/rgpv/"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
            >
              RGPV SGPA
            </Link>
            <Link
              href="/tools/sgpa-calculator/aktu/"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
            >
              AKTU SGPA
            </Link>
          </>
        )}
        <Link
          href="/syllabus/"
          className={`inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface ${
            id === "hub" ? "col-span-1" : ""
          }`}
        >
          <BookOpen className="h-4 w-4 text-secondary shrink-0" aria-hidden />
          B.Pharm Syllabus
        </Link>
        <Link
          href="/notes/"
          className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-border-soft bg-white px-3.5 py-2 text-center text-[13px] font-bold leading-snug text-primary transition hover:border-secondary hover:bg-surface"
        >
          <FileText className="h-4 w-4 text-secondary shrink-0" aria-hidden />
          Free Notes PDF
        </Link>
      </nav>
      </div>
    </article>
  );
}
