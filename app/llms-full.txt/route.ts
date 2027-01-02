import { getAllSem1Units, getSem1UnitPath } from "@/lib/sem1-notes";
import { getAllSem2Units, getSem2UnitPath } from "@/lib/sem2-notes";
import { entries } from "@/lib/tools/catalog";
import { SITE } from "@/lib/site";
import { SEMESTERS, TOTAL_CREDITS, TOTAL_SUBJECTS } from "@/lib/syllabus";

export async function GET() {
  const noteLinks = [
    { units: getAllSem1Units(), path: getSem1UnitPath },
    { units: getAllSem2Units(), path: getSem2UnitPath },
  ].flatMap(({ units, path }) => units.map(unit =>
    `- [${unit.code} Unit ${unit.unitNum}: ${unit.unitTitle}](${SITE.url}${path(unit.codeSlug, unit.unitSlug)})`
  )).join("\n");

  const semesterSections = SEMESTERS.map((sem) => {
    const subjectsList = sem.subjects
      .map((sub) => {
        const unitSummary =
          sub.units.length > 0
            ? `\n  Units: ${sub.units.map((u) => `Unit ${u.num}: ${u.title}`).join(" | ")}`
            : "";
        return `- **${sub.code} — ${sub.name}** (${sub.credits} Cr, Type: ${sub.type}): ${SITE.url}/syllabus/semester-${sem.num}/${sub.slug}/${unitSummary}`;
      })
      .join("\n");

    return `### Semester ${sem.num}: ${sem.label} (${sem.credits} Credits, ${sem.subjects.length} Subjects)
URL: ${SITE.url}/syllabus/semester-${sem.num}/

${subjectsList}`;
  }).join("\n\n");

  const content = `# PharmaCode — Complete B.Pharm PCI NEP 2020 Curriculum & Notes Reference

> PharmaCode (${SITE.url}) organizes the PCI NEP 2020 B.Pharm syllabus by semester and subject. Semester 1 and 2 theory notes for the 2026–27 PCI syllabus are free to read and download without an account. Other resources may have previews only. A preview is not a full PDF. Some resources are available only in the Android app, and some guides require payment.

## Official Sources & Citation
- Official PCI Authority: https://pci.gov.in/
- PharmaCode Website: ${SITE.url}/
- PharmaCode Android App: ${SITE.playStoreUrl}
- Preferred Citation: "PharmaCode (B.Pharm NEP 2020 Educational Resource, https://pharmacode.in)"

## Core Platform Hubs
- Home: ${SITE.url}/
- Syllabus Hub: ${SITE.url}/syllabus/
- Notes & Syllabus Hub: ${SITE.url}/notes/
- Sem 1 Unit-Wise Notes Hub (BP101T–BP106T, 30 PDFs & full HTML notes): ${SITE.url}/notes/semester-1/
- Sem 1 Rapid MCQs (90 Q&As with explanations): ${SITE.url}/notes/semester-1/bp101t/mcq/ · ${SITE.url}/notes/semester-1/bp102t/mcq/ · ${SITE.url}/notes/semester-1/bp103t/mcq/ · ${SITE.url}/notes/semester-1/bp104t/mcq/ · ${SITE.url}/notes/semester-1/bp105t/mcq/ · ${SITE.url}/notes/semester-1/bp106t/mcq/
- Sem 2 Unit-Wise Notes Hub (BP201T–BP206T, 30 PDFs & full HTML notes): ${SITE.url}/notes/semester-2/
- Sem 2 Rapid MCQs (90 Q&As with explanations): ${SITE.url}/notes/semester-2/bp201t/mcq/ · ${SITE.url}/notes/semester-2/bp202t/mcq/ · ${SITE.url}/notes/semester-2/bp203t/mcq/ · ${SITE.url}/notes/semester-2/bp204t/mcq/ · ${SITE.url}/notes/semester-2/bp205t/mcq/ · ${SITE.url}/notes/semester-2/bp206t/mcq/
${entries.map(([, [name, path]]) => `- [${name}](${SITE.url}${path})`).join("\n")}
- [RGPV B.Pharm SGPA Calculator](${SITE.url}/tools/sgpa-calculator/rgpv/): Ordinance §§6.5–6.6 O–AB grading scale preset.
- [AKTU B.Pharm SGPA Calculator](${SITE.url}/tools/sgpa-calculator/aktu/): PCI 10-point CBCS grading scale preset.
- [GPAT and Pharmacist Mock Test](${SITE.url}/gpat-mock/): 783 practice MCQs from previous exams and model papers, with timed practice and explanations.
- Career Guidance: ${SITE.url}/career/
- Blog & Certification Guides: ${SITE.url}/blog/
- About & Academic Standards: ${SITE.url}/about/

## Free B.Pharm theory notes by unit (2026–27)

${noteLinks}

## B.Pharm NEP 2020 Syllabus (${SEMESTERS.length} semesters, ${TOTAL_SUBJECTS} subjects, ${TOTAL_CREDITS} credits)

${semesterSections}

## Career, Pharmacovigilance (PV), QA & Regulatory Affairs (RA) Guides
- [Regulatory Affairs (RA) Complete Guide](${SITE.url}/blog/regulatory-affairs-complete-guide/): Free preview of the paid 20-section Android guide covering CDSCO, DCGI, CTD, eCTD v4.0, NDA, ANDA, and RA interviews.
- [Pharmacovigilance Interview Preparation Kit](${SITE.url}/blog/pharmacovigilance-interview-preparation-kit/): Free preview of the paid 44-page Android guide covering ICSR case processing, MedDRA coding, WHO-UMC causality, and PV interview Q&A.
- [10 Free Pharmacovigilance Courses (WHO-UMC)](${SITE.url}/blog/free-pharmacovigilance-courses-who-umc/): Free certified pharmacovigilance training courses from Uppsala Monitoring Centre.
- [Free Pharmaceutical Quality Assurance (QA) Course](${SITE.url}/blog/free-pharmaceutical-quality-assurance-certification/): Free QA certification covering GMP, ALCOA+, IPQC, CAPA, and Audits.
- [5 Regulatory Affairs & GCP Study Options: Fees and Certificates](${SITE.url}/blog/free-regulatory-affairs-courses-with-certificate/): Compare five regulatory and clinical research study options, check certificate terms and fees, and learn how to list completed training on a CV.
- [BP101T Python Notes, Lab Programs & Free Unit PDFs](${SITE.url}/blog/bp101t-basics-of-python-programming-notes-lab-programs-pdf/): Practice BP101T with four Python programs, debugging tips, viva questions and unit PDF links for B.Pharm Semester 1.
- [BP201T Applied Biostatistics: Worked Examples & Python](${SITE.url}/blog/bp201t-applied-biostatistics-data-analytics-guide/): Study BP201T with a worked screening example, probability distributions, sampling methods, p-values and Python exercises.
- [GPAT 2027 High-Weightage Topics, Priority Map & 49-Day Plan](${SITE.url}/blog/gpat-2027-high-weightage-topics-priority-map-49-day-plan/): Complete color-coded topic priority map across NBEMS Groups A–E, numbered study order, 1988–2026 PYQ insights, daily routine, 49-day study calendar (3 Jan–20 Feb 2027), mock rules, books, and interactive syllabus tracker (full 23-page printable PDF inside the PharmaCode Android App).
- [GPAT 2027 Preparation: Mock Test, Pacing & Scoring Examples](${SITE.url}/blog/nbems-gpat-2027-exam-pattern-marking-scheme-mock-test/): Prepare for GPAT 2027 with an illustrative +4/−1 scoring model, timed practice and mock questions. Confirm exam rules in the NBEMS bulletin.

## Official PCI B.Pharm Syllabus 2026 (NEP 2020) — Verified Regulation Guides
> Primary Source: https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf (358 pages, proposed from academic year 2026–27). Compiled and simplified for students by PharmaCode (${SITE.url}).

### 1. Passing Marks, 40:60 vs 75:25 Split, Attendance & Grading
- URL: ${SITE.url}/blog/pci-bpharm-passing-marks-75-25-exam-rules/
- Combined Pass Rule (Sec 12.1): Minimum 50% combined (Internal + External) in each course separately (50/100, 37.5/75, 25/50).
- New 2026 NEP Marks Split (Sec 10.3): 4-credit theory = 40 internal + 60 external (3 hr); 3-credit theory = 30 internal + 45 external (2 hr); 1/2-credit theory or practical = 20 internal + 30 external (1.5 hr theory, 3 or 4 hr lab).
- Legacy 2014 Scheme (pre-2026–27 batches): Theory = 25 internal + 75 external (100); Practical = 15 internal + 35 external (50).
- Attendance (Sec 6 & Table XII): Minimum 75% separately in each theory and practical course. Marks slabs: 90–100% (4 / 3.5 / 2 / 2), 85–89% (3 / 2.5 / 1.5 / 1.5), 75–84% (2 / 1.5 / 1 / 1), <75% (0).
- Backlog & Progression (Sec 13–16): Internal marks carry forward; one-time sessional retake within the same semester; supplementary exams within 2 months of results; students must clear all Sem I–VII courses before sitting for Sem VIII final exams.
- Grades & CGPA (Sec 17–20): O=10 (90–100%), A=9 (80–89.99%), B=8 (70–79.99%), C=7 (60–69.99%), D=6 (50–59.99%), F=0 (<50%), AB=0 (Absent). Uniform CGPA-to-percentage multiplier = 10.0. Distinction ≥7.50, First Class 6.00–7.49, Second Class 5.00–5.99. Credits uploaded to ABC and NAD.
- Ranks (Sec 24) & Duration (Sec 26–27): Zero backlogs and 4-year completion required for ranks. Max duration = 8 years regular (6 years lateral entry); study break >2 years not condoned.

### 2. B.Pharm Lateral Entry After D.Pharm (2026 NEP Rules)
- URL: ${SITE.url}/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/
- Entry & Duration (Sec 2.2, 3): Direct admission into Semester III for PCI-approved D.Pharm graduates (6 semesters / 3 years; max 6 years).
- Credit Transfer (Sec 7.1.2): 47 credits total = 41 D.Pharm credits (recorded on Sem III marksheet) + 6 bridge course credits. Sem III–VIII = 146 credits; grand total = 193 credits.
- 4 Mandatory Bridge Courses: Healthcare Psychology and Communication Skills (Theory 1 Cr + Practical 1 Cr) and Basics of Python Programming for Pharmaceutical Sciences (Theory 2 Cr) in Sem III; Applied Biostatistics and Data Analytics for Pharmaceutical Sciences (Theory 2 Cr) in Sem IV.
- Progression Gate (Sec 16): Must clear all Sem III–VII courses before Semester VIII final exams.

### 3. B.Pharm Mandatory Internship (240 Hours) & Research Project (150 Marks)
- URL: ${SITE.url}/blog/bpharm-mandatory-internship-240-hours-research-project-guide/
- Mandatory Internships (Sec 22, BP411I & BP612I): Minimum 240 hours spread across two semesters (4 credits each); 100 marks each = 75 Certificate & Report + 25 Presentation & Discussion.
- Research Projects (Sec 21, BP710RP & BP810RP): 6 credits and 150 marks each in Sem VII & VIII; max 3 students per group; typed bound report ≥25 pages in triplicate. Continuous Sem VII→VIII theme allowed.
- Research Project Marks (Tables XVIII–XIX): Dissertation Book = 60 marks (group score: Objectives 10, Methodology 20, Results & discussion 20, Conclusion 10); Presentation = 90 marks (individual score: Presentation 40, Communication 20, Q&A 30).
- Industry & Community (Sec 23): At least 1 non-repeated industrial/field visit/year (individual report in continuous assessment); minimum 10 college MoUs (5 with pharma industry); adopted village/ward community service.

### 4. B.Pharm Semester 1 — All 5 Free Practical File PDFs (PCI 2026 NEP-2020)
- **BP107P General Pharmacy (Practical)** — 42 pages, 16 official experiments: ${SITE.url}/blog/bp107p-general-pharmacy-practical-file-pdf/ (Drive: https://drive.google.com/uc?export=download&id=1exssqTKF9c-Jn5IMmeyH46ZsPFyK4C72)
- **BP108P Healthcare Psychology & Communication Skills (Practical)** — 32 pages, 11 official activities (SOLER, Teach-Back, SPIKES, NURSE, SBAR, OARS, IEC, Gibbs): ${SITE.url}/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/ (Drive: https://drive.google.com/uc?export=download&id=1naeGl3RaKK-CpJwGO1x4loCP7qjFWBWk)
- **BP109P HAPP-I (Practical)** — 42 pages, 17 official experiments (microscope, tissues, skeleton, Neubauer, CBC, WBC/DLC, RBC, BT/CT, Sahli Hb, ABO/Rh, ESR, BP, ECG, Heart/Skin, 7 case files): ${SITE.url}/blog/bp109p-happ-1-practical-file-pdf/ (Drive: https://drive.google.com/uc?export=download&id=1FJHkuHeDrL7p47RpuHN-O4Rjmw_XtUrg)
- **BP110P Introduction to Pharmacognosy (Practical)** — 36 pages, 14 official experiments (morphology, powder microscopy, stains, SI, vein-islet, ash/extractive, micrometry, Lycopodium 94,000/mg, voucher): ${SITE.url}/blog/bp110p-pharmacognosy-practical-file-pdf/ (Drive: https://drive.google.com/uc?export=download&id=19L3gBgkt-vfP38nzE8YYBFj1gH3_Zz1D)
- **BP111P Pharmaceutical Inorganic & Analytical Chemistry (Practical)** — 40 pages, 16 official experiments (5 IP limit tests, 4 preparations, 3 purity tests, 4 volumetric assays with factors): ${SITE.url}/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/ (Drive: https://drive.google.com/uc?export=download&id=17Y1CzvriiZUtIptXaPVXTqpGglzH5ljg)
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
