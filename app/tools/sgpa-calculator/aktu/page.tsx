import type { Metadata } from "next";
import Link from "next/link";
import { GradePage } from "@/components/tools/GradePage";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";

const PATH = "/tools/sgpa-calculator/aktu/";
const TITLE = "AKTU B.Pharm SGPA Calculator · 10-Point CBCS Scale";
const DESC =
  "Free AKTU B.Pharm SGPA calculator pre-set to the PCI 10-point CBCS letter-grade scale (O, A, B, C, D, E/P, F, AB). Instant credit-weighted SGPA.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "AKTU B.Pharm SGPA calculator",
    "AKTU pharmacy SGPA calculator",
    "AKTU 10 point grading scale B.Pharm",
    "AKTU CGPA percentage B.Pharm",
  ],
  alternates: { canonical: absUrl(PATH) },
  ...buildSocialMetadata({
    title: `${TITLE} | PharmaCode`,
    description: DESC,
    path: PATH,
    imageAlt: "AKTU B.Pharm SGPA Calculator — PharmaCode",
  }),
};

const FAQS = [
  {
    q: "What grading scale does AKTU B.Pharm follow?",
    a: "AKTU B.Pharm follows the PCI 10-point CBCS scale: O = 10, A = 9, B = 8, C = 7, D = 6, F/AB = 0. An E/P (5 points) option is also included for older schemes; check your own marksheet legend.",
  },
  {
    q: "How do I combine multiple AKTU semester SGPAs into CGPA?",
    a: "Open the B.Pharm CGPA Calculator linked below and enter each semester's SGPA along with that semester's total credits.",
  },
];

export default function Page() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools/" },
    { name: "SGPA Calculator", href: "/tools/sgpa-calculator/" },
    { name: "AKTU", href: PATH },
  ];
  return (
    <article className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 lg:px-8 py-5 sm:py-7 overflow-x-clip">
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          webPageSpeakableSchema(PATH, ["h1", ".answer-block", ".faq-answer"]),
          faqSchema(FAQS),
        ]}
      />
      <Breadcrumb items={crumbs} />
      <header className="rounded-3xl bg-gradient-to-br from-[#1A2B6B] via-[#243B8A] to-[#4C6EF5] p-5 sm:p-7 text-white shadow-card">
        <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider">
          AKTU · PCI 10-POINT CBCS
        </span>
        <h1 className="mt-2 font-display text-[26px] sm:text-[36px] font-black leading-tight">
          AKTU B.Pharm SGPA Calculator
        </h1>
        <p className="mt-2 max-w-[720px] text-left font-sans text-[14px] sm:text-[15px] text-[#E0E8FF]">
          Pre-set to the AKTU B.Pharm 10-point CBCS scale (including E/P for older schemes). Runs directly in your browser.
        </p>
      </header>
      <div className="mt-6 rounded-3xl border border-border-soft bg-white p-4 sm:p-6 lg:p-7 shadow-card">
        <GradePage defaultPreset="aktu" />
      </div>
      <section className="mt-6 rounded-2xl border border-border-soft bg-white p-5 sm:p-6 shadow-sm">
        <p className="answer-block text-left text-[15px] leading-relaxed text-[#334155]">
          Work out your AKTU B.Pharm SGPA by matching each subject credit and letter grade from your official marksheet. Always verify pass grades and conversion rules against your admission batch ordinance published by AKTU.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-[13px] font-bold">
          <Link href="/tools/sgpa-calculator/rgpv/" className="text-secondary hover:underline">
            Switch to RGPV SGPA Calculator →
          </Link>
          <Link href="/tools/cgpa-calculator/" className="text-secondary hover:underline">
            Combine into CGPA →
          </Link>
        </div>
      </section>
      <section className="mt-6 rounded-2xl border border-border-soft bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <h2 className="font-display text-[20px] font-black text-primary">FAQs</h2>
        {FAQS.map((f) => (
          <div key={f.q}>
            <h3 className="font-display text-[16px] font-extrabold text-primary">{f.q}</h3>
            <p className="faq-answer mt-1 text-left text-[14px] text-[#475569]">{f.a}</p>
          </div>
        ))}
      </section>
    </article>
  );
}
