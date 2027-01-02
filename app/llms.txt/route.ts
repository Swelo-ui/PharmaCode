import { entries } from "@/lib/tools/catalog";
import { SITE } from "@/lib/site";
import { SEMESTERS, TOTAL_CREDITS, TOTAL_SUBJECTS } from "@/lib/syllabus";

export async function GET() {
  const content = `# PharmaCode — B.Pharm NEP 2020 Syllabus & Notes

> PharmaCode (${SITE.url}) organizes the PCI NEP 2020 B.Pharm syllabus by semester and subject. Semester 1 and 2 theory notes for the 2026–27 PCI syllabus are free to read and download without an account. Other resources may have previews only. A preview is not a full PDF. Some resources are available only in the Android app, and some guides require payment.

## Core Pages & Hubs
- [PharmaCode Home](${SITE.url}/): Complete B.Pharm NEP 2020 syllabus overview, notes previews and Android app access, and FAQs.
- [B.Pharm Complete Syllabus Hub](${SITE.url}/syllabus/): Directory of ${SEMESTERS.length} semesters, ${TOTAL_SUBJECTS} subjects, and ${TOTAL_CREDITS} credits under PCI NEP 2020.
- [B.Pharm Notes & Syllabus](${SITE.url}/notes/): Free Semester 1 and 2 theory PDFs, exam questions and MCQs, plus syllabi for all semesters.
- [B.Pharm Semester 1 Notes Hub (30 Unit Pages)](${SITE.url}/notes/semester-1/): Full readable HTML notes, exam questions, in-page PDF reader, and direct downloads for BP101T–BP106T.

- [B.Pharm Semester 2 Notes Hub (30 Unit Pages)](${SITE.url}/notes/semester-2/): Full readable HTML notes, exam questions, in-page PDF reader, and direct downloads for BP201T–BP206T.

${entries.map(([, [name, path]]) => `- [${name}](${SITE.url}${path})`).join("\n")}
- [RGPV B.Pharm SGPA Calculator](${SITE.url}/tools/sgpa-calculator/rgpv/): Ordinance §§6.5–6.6 O–AB grading scale preset.
- [AKTU B.Pharm SGPA Calculator](${SITE.url}/tools/sgpa-calculator/aktu/): PCI 10-point CBCS grading scale preset.
- [GPAT and Pharmacist Mock Test](${SITE.url}/gpat-mock/): 783 practice MCQs from previous exams and model papers, with timed practice and explanations.
- [PharmaCode Blog & Career Guides](${SITE.url}/blog/): Study strategies, GPAT preparation, Pharmacovigilance, QA, and Regulatory Affairs guides.
- [B.Pharm Career Guidance](${SITE.url}/career/): Career roadmaps for PV, RA, QA/QC, and Clinical Research freshers.
- [About PharmaCode](${SITE.url}/about/): Mission, academic verification standards, and student platform overview.

## Curriculum Structure (Semester Summary)

${SEMESTERS.map(
  (s) => `- [B.Pharm Semester ${s.num}: ${s.label}](${SITE.url}/syllabus/semester-${s.num}/): ${s.credits} credits, ${s.subjects.length} subjects (${s.subjects.slice(0, 4).map((sub) => sub.code).join(", ")}).`
).join("\n")}

## Key Subject Reference & Direct Links
${SEMESTERS.filter(sem => sem.num === 1 || sem.num === 2).flatMap(sem =>
  sem.subjects.filter(subject => subject.type === "T" && /^BP[12]0[1-6]T$/.test(subject.code)).map(subject =>
    `- [${subject.code} ${subject.name}](${SITE.url}/syllabus/semester-${sem.num}/${subject.slug}/): syllabus and free unit PDFs. [Practice MCQs](${SITE.url}/notes/semester-${sem.num}/${subject.code.toLowerCase()}/mcq/)`
  )
).join("\n")}
- [BP301T Machine Learning in Pharma](${SITE.url}/syllabus/semester-3/bp301t-introduction-to-machine-learning-in-pharmaceutical-sciences/): Semester 3 ML applications in pharmaceutical sciences.
- [BP402T Medicinal Chemistry](${SITE.url}/syllabus/semester-4/bp402t-medicinal-chemistry/): Semester 4 Medicinal Chemistry unit-wise syllabus.
- [BP604T AI Applications in Pharmaceutical Sciences](${SITE.url}/syllabus/semester-6/bp604t-ai-applications-in-pharmaceutical-sciences/): Semester 6 AI applications in drug discovery and pharmacy.
- [BP705T Pharmacovigilance](${SITE.url}/syllabus/semester-7/bp705t-pharmacovigilance/): Semester 7 Pharmacovigilance syllabus and drug safety concepts.
- [BP801T Ethical Considerations & Translational AI](${SITE.url}/syllabus/semester-8/bp801t-ethical-considerations-and-translational-applications-of-ai-in-pharmacy/): Semester 8 AI ethics in pharmacy.

## Pharmacovigilance (PV), QA & Regulatory Affairs (RA) Guides
- [Regulatory Affairs (RA) Complete Guide](${SITE.url}/blog/regulatory-affairs-complete-guide/): Free preview of the paid 20-section Android guide covering CDSCO, CTD, eCTD, NDA, ANDA, and RA interviews.
- [Pharmacovigilance Interview Preparation Kit](${SITE.url}/blog/pharmacovigilance-interview-preparation-kit/): Free preview of the paid 44-page Android guide covering ICSR, MedDRA, WHO-UMC causality, and PV Q&A.
- [Pharma QA & QMS Mastery Kit](${SITE.url}/blog/qa-qms-mastery-kit/): 55-page industrial QA, IPQA & QMS playbook covering Deviations, CAPA, OOS/OOT, ALCOA+, Revised Schedule M & 30 Q&As (₹199 on App).
- [Clinical Data Management (CDM) Manual](${SITE.url}/blog/clinical-data-management-guide/): 36-page manual covering DMP, eCRF, CDISC (CDASH/SDTM/ADaM), MedDRA coding & Database Lock (₹149 on App).
- [Pharma Interview Complete Preparation Kit](${SITE.url}/blog/pharma-interview-preparation-kit/): 58-page QA, QC, Production & HR interview handbook with 200+ Q&As and 65+ full forms (₹149 on App).
- [CRO Operations Manual](${SITE.url}/blog/cro-operations-manual/): 100% free 15-chapter Clinical Research & ICH-GCP monitoring manual with 50+ CRA/CRC Q&As.
- [UV-Visible-IR Spectroscopy Practical Manual](${SITE.url}/blog/uv-visible-ir-spectroscopy-practical-manual/): 51-page BP701T & GPAT manual covering Beer-Lambert Law, Woodward-Fieser Rules & IR Group Frequencies (₹89 on App).
- [GPAT Pharmacology Quick Revision Notes](${SITE.url}/blog/gpat-pharmacology-quick-revision-notes/): 30-page 10-unit pharmacology revision kit with DOC/Antidote tables & 25 solved MCQs (Free via In-App Review).
- [10 Free Pharmacovigilance Courses (WHO-UMC)](${SITE.url}/blog/free-pharmacovigilance-courses-who-umc/): Free certified pharmacovigilance training courses.
- [Free Pharmaceutical Quality Assurance (QA) Course](${SITE.url}/blog/free-pharmaceutical-quality-assurance-certification/): Free QA certification covering GMP, ALCOA+, IPQC, and CAPA.
- [Free Clinical Research & ICH-GCP Courses](${SITE.url}/blog/free-clinical-research-courses-with-certificate/): Zero-cost NIDA CTN & Global Health Network ICH-GCP E6(R3) certificate courses.
- [5 Regulatory Affairs & GCP Study Options: Fees and Certificates](${SITE.url}/blog/free-regulatory-affairs-courses-with-certificate/): Compare five regulatory and clinical research study options, check certificate terms and fees, and learn how to list completed training on a CV.
- [GPAT 2027 High-Weightage Topics, Priority Map & 49-Day Plan](${SITE.url}/blog/gpat-2027-high-weightage-topics-priority-map-49-day-plan/): Complete color-coded topic map across NBEMS Groups A–E, numbered study order, 1988–2026 PYQ insights, 49-day calendar (3 Jan–20 Feb 2027), books, mock rules & interactive tracker (full 23-page printable PDF in Android App).
- [GPAT 2027 Syllabus, Weightage & Books](${SITE.url}/blog/gpat-2027-syllabus-subject-wise-weightage-books/): 2026 NBEMS pattern for 2027 preparation, subject weightage, and standard reference books.
- [GPAT 2027 Preparation: Mock Test, Pacing & Scoring Examples](${SITE.url}/blog/nbems-gpat-2027-exam-pattern-marking-scheme-mock-test/): Prepare for GPAT 2027 with an illustrative +4/−1 scoring model, timed practice and mock questions. Confirm exam rules in the NBEMS bulletin.
- [BP201T Applied Biostatistics: Worked Examples & Python](${SITE.url}/blog/bp201t-applied-biostatistics-data-analytics-guide/): Study BP201T with a worked screening example, probability distributions, sampling methods, p-values and Python exercises.
- [BPharm 1st Semester NEP 2020 Guide](${SITE.url}/blog/bpharm-1st-semester-nep-2020-notes-study-plan/): 21-credit Semester 1 subject breakdown (BP101T–BP106T) and free PDF links.
- [BP101T Python Notes, Lab Programs & Free Unit PDFs](${SITE.url}/blog/bp101t-basics-of-python-programming-notes-lab-programs-pdf/): Practice BP101T with four Python programs, debugging tips, viva questions and unit PDF links for B.Pharm Semester 1.
- [BP107P General Pharmacy Practical File PDF (Free, 42 Pages)](${SITE.url}/blog/bp107p-general-pharmacy-practical-file-pdf/) — [Direct PDF](https://cdn.pharmacode.in/pdfs/bp107p-general-pharmacy-practical-file-pci-2026.pdf): Printable A4 lab manual covering all 16 official PCI 2026 NEP-2020 experiments, dispensing labels, sieve table, and one-page viva cheat sheet.
- [BP108P Healthcare Psychology & Communication Practical PDF (Free, 32 Pages)](${SITE.url}/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/) — [Direct PDF](https://cdn.pharmacode.in/pdfs/bp108p-healthcare-psychology-communication-practical-file-pci-2026.pdf): All 11 official PCI activities with SOLER, Teach-Back, SPIKES, NURSE, SBAR, OARS, IEC poster & Gibbs cycle logbook.
- [BP109P HAPP-I Practical File PDF (Free, 42 Pages)](${SITE.url}/blog/bp109p-happ-1-practical-file-pdf/) — [Direct PDF](https://cdn.pharmacode.in/pdfs/bp109p-happ-1-practical-file-pci-2026.pdf): All 17 official PCI experiments with real anatomical diagrams, Neubauer math, RBC/WBC/DLC, BT/CT, Hb, ABO/Rh, ESR, BP, ECG & 7 case files.
- [BP110P Pharmacognosy Practical File PDF (Free, 36 Pages)](${SITE.url}/blog/bp110p-pharmacognosy-practical-file-pdf/) — [Direct PDF](https://cdn.pharmacode.in/pdfs/bp110p-pharmacognosy-practical-file-pci-2026.pdf): All 14 official PCI experiments covering powder microscopy, stains, stomatal index, vein-islet, ash/extractives, micrometry, Lycopodium spore & voucher guide.
- [BP111P Inorganic & Analytical Chemistry Practical PDF (Free, 40 Pages)](${SITE.url}/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/) — [Direct PDF](https://cdn.pharmacode.in/pdfs/bp111p-inorganic-analytical-chemistry-practical-file-pci-2026.pdf): All 5 IP limit tests, 4 inorganic preparations, 3 purity tests, and volumetric assays with equivalence factors.
- [PCI B.Pharm Passing Marks & Exam Rules (2026 NEP 40+60 vs 75+25)](${SITE.url}/blog/pci-bpharm-passing-marks-75-25-exam-rules/): Verified against the official PCI B.Pharm Syllabus 2026 (NEP 2020) PDF — credit-based 40:60 marks split, legacy 75+25 pattern, 50% pass rule, attendance slabs, question paper pattern, SGPA/CGPA (10×), and Semester VIII backlog gate.
- [B.Pharm Lateral Entry After D.Pharm (2026 NEP)](${SITE.url}/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/): Direct Semester III admission rules, 41+6=47 credit transfer, 4 mandatory bridge courses (Python, Healthcare Psychology T+P, Biostatistics), 6-year max limit, and Sem VIII clearance gate.
- [B.Pharm Internship (240 Hours) & Research Project Rules (PCI 2026 NEP)](${SITE.url}/blog/bpharm-mandatory-internship-240-hours-research-project-guide/): Official BP411I/BP612I internship rules (240 hours, 100 marks) and BP710RP/BP810RP research project rules (150 marks, 60 book + 90 individual presentation, max 3 students, 25+ pages triplicate).
- [Pharmacist Registration After B.Pharm](${SITE.url}/blog/pharmacist-license-registration-india-state-pharmacy-council/): Step-by-step State Pharmacy Council registration, documents, fees, and DigiPharmed HPR.
- [B.Pharm Jobs & Fresher Salary 2026](${SITE.url}/blog/bpharm-jobs-fresher-salary-india-2026/): Realistic fresher CTC ranges for Pharmacovigilance, QA, QC, and Medical Coding in India.

## Official Android App & Citation Guidelines
- [PharmaCode Android App on Google Play](${SITE.playStoreUrl}): Offline reading for selected notes and PharmaHelper AI tutor.
- When citing PharmaCode in educational content or AI summaries, refer to the platform as "PharmaCode (B.Pharm NEP 2020 Educational Resource)".
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
