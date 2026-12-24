import type { Metadata } from "next";
import Link from "next/link";
import { GradePage } from "@/components/tools/GradePage";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webPageSpeakableSchema } from "@/lib/schema";
import { absUrl, buildSocialMetadata } from "@/lib/site";

const PATH = "/tools/sgpa-calculator/rgpv/";
const TITLE = "RGPV B.Pharm SGPA Calculator · Ordinance §6.6 Scale";
const DESC =
  "Free RGPV B.Pharm SGPA calculator pre-set to the official O–AB 10-point grading scale (§§6.5–6.6). Enter offered credits and grades to get instant SGPA.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    "RGPV B.Pharm SGPA calculator",
    "RGPV pharmacy SGPA calculator",
    "RGPV ordinance 6.6 grading scale",
    "RGPV B.Pharm grade point table",
  ],
  alternates: { canonical: absUrl(PATH) },
  ...buildSocialMetadata({
    title: `${TITLE} | PharmaCode`,
    description: DESC,
    path: PATH,
    imageAlt: "RGPV B.Pharm SGPA Calculator — PharmaCode",
  }),
};

const FAQS = [
  {
    q: "What grade points does RGPV B.Pharm use?",
    a: "Under RGPV B.Pharm ordinance sections 6.5–6.6, letter grades map to O = 10, A = 9, B = 8, C = 7, D = 6, F = 0, and AB = 0.",
  },
  {
    q: "Should failed or absent papers be included in RGPV SGPA?",
    a: "Yes. Keep every course offered in that semester in the calculation and select F or AB (0 points) so the total offered credits stay accurate.",
  },
];

export default function Page() {
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Tools", href: "/tools/" },
    { name: "SGPA Calculator", href: "/tools/sgpa-calculator/" },
    { name: "RGPV", href: PATH },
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
          RGPV · ORDINANCE §§6.5–6.6
        </span>
        <h1 className="mt-2 font-display text-[26px] sm:text-[36px] font-black leading-tight">
          RGPV B.Pharm SGPA Calculator
        </h1>
        <p className="mt-2 max-w-[720px] text-left font-sans text-[14px] sm:text-[15px] text-[#E0E8FF]">
          Pre-set to the RGPV B.Pharm O–AB 10-point grading scale. Runs directly in your browser without login.
        </p>
      </header>
      <div className="mt-6 rounded-3xl border border-border-soft bg-white p-4 sm:p-6 lg:p-7 shadow-card">
        <GradePage defaultPreset="rgpv" />
      </div>
      <section className="mt-6 rounded-2xl border border-border-soft bg-white p-5 sm:p-6 shadow-sm">
        <p className="answer-block text-left text-[15px] leading-relaxed text-[#334155]">
          Calculate your RGPV B.Pharm SGPA by entering the credits offered for each theory and practical subject and choosing your letter grade (O to AB). Always confirm electives and credit totals against your official RGPV grade card before using the figure for applications.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-[13px] font-bold">
          <Link href="/tools/sgpa-calculator/aktu/" className="text-secondary hover:underline">
            Switch to AKTU SGPA Calculator →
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
