// ============================================================
//  PharmaCode — app/sitemap.ts
//  Native Next.js App Router Sitemap (NO external packages)
//  Route: GET /sitemap.xml   →  application/xml (guaranteed)
//  Replace the old next-sitemap static approach entirely.
// ============================================================

import { entries } from "@/lib/tools/catalog";
import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SEMESTERS } from "@/lib/syllabus";
import { getSubjectPreview } from "@/lib/sem2-previews";
import { getAllSem1Units, getSem1UnitPath } from "@/lib/sem1-notes";
import { getAllSem1McqSets, getSem1McqPath } from "@/lib/sem1-mcqs";
import { getAllSem2Units, getSem2UnitPath } from "@/lib/sem2-notes";
import { getAllSem2McqSets, getSem2McqPath } from "@/lib/sem2-mcqs";

const BASE_URL = SITE.url;

const buildDate = new Date("2026-12-16");

// ─── 1. STATIC / CORE PAGES ──────────────────────────────────
const staticRoutes: MetadataRoute.Sitemap = [
  ...entries.map(([id, [, path]]) => ({
    url: BASE_URL + path,
    lastModified: new Date("2026-12-28"),
    changeFrequency: "weekly" as const,
    priority: id === "hub" ? 0.95 : 0.9,
  })),
  {
    url: `${BASE_URL}/tools/sgpa-calculator/rgpv/`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/tools/sgpa-calculator/aktu/`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: 1.0,
  },
  {
    url: `${BASE_URL}/syllabus/`,
    lastModified: buildDate,
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/notes/`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/gpat-mock/`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/about/`,
    lastModified: buildDate,
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    url: `${BASE_URL}/contact/`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    url: `${BASE_URL}/career/`,
    lastModified: buildDate,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/contribute/`,
    lastModified: buildDate,
    changeFrequency: "yearly",
    priority: 0.5,
  },
  {
    url: `${BASE_URL}/privacy-policy/`,
    lastModified: buildDate,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    url: `${BASE_URL}/terms/`,
    lastModified: buildDate,
    changeFrequency: "yearly",
    priority: 0.4,
  },
  {
    url: `${BASE_URL}/blog/regulatory-affairs-complete-guide/`,
    lastModified: new Date("2026-09-01"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/pharmacovigilance-interview-preparation-kit/`,
    lastModified: new Date("2026-08-10"),
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/blog/free-pharmacovigilance-courses-who-umc/`,
    lastModified: new Date("2026-08-12"),
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/blog/free-pharmaceutical-quality-assurance-certification/`,
    lastModified: new Date("2026-08-15"),
    changeFrequency: "monthly",
    priority: 0.85,
  },
  {
    url: `${BASE_URL}/blog/uv-visible-ir-spectroscopy-practical-manual/`,
    lastModified: new Date("2026-12-16"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/gpat-pharmacology-quick-revision-notes/`,
    lastModified: new Date("2026-12-16"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/qa-qms-mastery-kit/`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/clinical-data-management-guide/`,
    lastModified: new Date("2026-12-16"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/pharma-interview-preparation-kit/`,
    lastModified: new Date("2026-12-16"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/cro-operations-manual/`,
    lastModified: new Date("2026-12-16"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/free-clinical-research-courses-with-certificate/`,
    lastModified: new Date("2026-12-17"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/gpat-2027-syllabus-subject-wise-weightage-books/`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/bpharm-1st-semester-nep-2020-notes-study-plan/`,
    lastModified: new Date("2026-12-17"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/bp107p-general-pharmacy-practical-file-pdf/`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/bp109p-happ-1-practical-file-pdf/`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/bp110p-pharmacognosy-practical-file-pdf/`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    url: `${BASE_URL}/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/bpharm-mandatory-internship-240-hours-research-project-guide/`,
    lastModified: new Date("2026-12-22"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/pci-bpharm-passing-marks-75-25-exam-rules/`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/pharmacist-license-registration-india-state-pharmacy-council/`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/blog/bpharm-jobs-fresher-salary-india-2026/`,
    lastModified: new Date("2026-12-17"),
    changeFrequency: "weekly",
    priority: 0.9,
  },
];

// ─── 2. SEMESTER LANDING PAGES ───────────────────────────────
const semesterRoutes: MetadataRoute.Sitemap = SEMESTERS.map((sem) => ({
  url: `${BASE_URL}/syllabus/semester-${sem.num}/`,
  lastModified: buildDate,
  changeFrequency: "monthly" as const,
  priority: 0.85,
}));

// ─── 3. SUBJECT PAGES (Dynamic from SEMESTERS) ───────────────
const subjectRoutes: MetadataRoute.Sitemap = SEMESTERS.flatMap((sem) =>
  sem.subjects
    .filter((s) => s.type === "T" || s.units.length > 0)
    .map((sub) => {
      const preview = getSubjectPreview(sem.num, sub.code);
      return {
        url: `${BASE_URL}/syllabus/semester-${sem.num}/${sub.slug}/`,
        lastModified: preview ? new Date(sem.num === 2 ? "2026-12-22" : "2026-12-18") : buildDate,
        changeFrequency: "monthly" as const,
        priority: 0.80,
      };
    })
);

// ─── 4. DIRECT PRACTICAL PDFs (for Google PDF Badge & SERP) ──
const pdfRoutes: MetadataRoute.Sitemap = [
  {
    url: `${BASE_URL}/pdfs/bp107p-general-pharmacy-practical-file-pci-2026.pdf`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/pdfs/bp108p-healthcare-psychology-communication-practical-file-pci-2026.pdf`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/pdfs/bp109p-happ-1-practical-file-pci-2026.pdf`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/pdfs/bp110p-pharmacognosy-practical-file-pci-2026.pdf`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: `${BASE_URL}/pdfs/bp111p-inorganic-analytical-chemistry-practical-file-pci-2026.pdf`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: "monthly",
    priority: 0.9,
  },
];

// ─── 4b. SEM 1 UNIT NOTES & PDFs (30 Pages + 30 PDFs) ─────────
const sem1Units = getAllSem1Units();
const sem1NoteRoutes: MetadataRoute.Sitemap = [
  {
    url: `${BASE_URL}/notes/semester-1/`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  ...sem1Units.map((u) => ({
    url: `${BASE_URL}${getSem1UnitPath(u.codeSlug, u.unitSlug)}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  })),
  ...sem1Units.map((u) => ({
    url: `${BASE_URL}${u.pdfPath}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  })),
  ...getAllSem1McqSets().map((s) => ({
    url: `${BASE_URL}${getSem1McqPath(s.codeSlug)}`,
    lastModified: new Date("2026-12-30"),
    changeFrequency: "weekly" as const,
    priority: 0.92,
  })),
];

// ─── 4c. SEM 2 UNIT NOTES & PDFs (30 Pages + 30 PDFs) ─────────
const sem2Units = getAllSem2Units();
const sem2NoteRoutes: MetadataRoute.Sitemap = [
  {
    url: `${BASE_URL}/notes/semester-2/`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "weekly",
    priority: 0.95,
  },
  ...sem2Units.map((u) => ({
    url: `${BASE_URL}${getSem2UnitPath(u.codeSlug, u.unitSlug)}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  })),
  ...sem2Units.map((u) => ({
    url: `${BASE_URL}${u.pdfPath}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  })),
  ...getAllSem2McqSets().map((s) => ({
    url: `${BASE_URL}${getSem2McqPath(s.codeSlug)}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "weekly" as const,
    priority: 0.92,
  })),
];

// ─── 5. EXPORT: merge all routes ─────────────────────────────
export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...semesterRoutes, ...subjectRoutes, ...pdfRoutes, ...sem1NoteRoutes, ...sem2NoteRoutes];
}
