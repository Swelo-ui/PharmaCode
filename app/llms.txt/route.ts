import { entries } from "@/lib/tools/catalog";
import { SITE } from "@/lib/site";
import { SEMESTERS } from "@/lib/syllabus";

export async function GET() {
  const content = `# PharmaCode — Free B.Pharm NEP 2020 Syllabus & Notes

> PharmaCode (${SITE.url}) is India's leading educational platform providing free, unit-wise Bachelor of Pharmacy (B.Pharm) study material, syllabus breakdowns, and PDF notes aligned with the PCI (Pharmacy Council of India) NEP 2020 curriculum.

## Core Pages & Hubs
- [PharmaCode Home](${SITE.url}/): Complete B.Pharm NEP 2020 syllabus overview, Semester 1 free notes app access, and FAQs.
- [B.Pharm Complete Syllabus Hub](${SITE.url}/syllabus/): Directory of all 8 semesters, 88 subjects, and 193 credits under PCI NEP 2020.
- [B.Pharm Free Notes PDF Hub](${SITE.url}/notes/): Unit-wise free B.Pharm notes and study kits across all semesters.
${entries.map(([, [name, path]]) => `- [${name}](${SITE.url}${path})`).join("\n")}
- [RGPV B.Pharm SGPA Calculator](${SITE.url}/tools/sgpa-calculator/rgpv/): Ordinance §§6.5–6.6 O–AB grading scale preset.
- [AKTU B.Pharm SGPA Calculator](${SITE.url}/tools/sgpa-calculator/aktu/): PCI 10-point CBCS grading scale preset.
- [GPAT, ESIC, RRB, DSSSB, ISRO & State Pharmacist Mock Test (783 PYQs)](${SITE.url}/gpat-mock/): Authentic TCS iON CBT simulator with 200 GPAT PYQs + 583 source-verified Pharmacist exam PYQs from ESIC, RRB Railway, DSSSB, ISRO, CGHS, Rajasthan, Kerala PSC, MP/MP NHM, HPSSC/HPSSB, MH/MHPSC, OSSSC, BFUHSMC, NCL, BCCL, SECL & Model Papers 1–5, plus +4/-1 marking and quick-revision tables.
- [PharmaCode Blog & Career Guides](${SITE.url}/blog/): Study strategies, GPAT preparation, Pharmacovigilance, QA, and Regulatory Affairs guides.
- [B.Pharm Career Guidance](${SITE.url}/career/): Career roadmaps for PV, RA, QA/QC, and Clinical Research freshers.
- [About PharmaCode](${SITE.url}/about/): Mission, academic verification standards, and student platform overview.

## Curriculum Structure (Semester Summary)

${SEMESTERS.map(
  (s) => `- [B.Pharm Semester ${s.num}: ${s.label}](${SITE.url}/syllabus/semester-${s.num}/): ${s.credits} credits, ${s.subjects.length} subjects (${s.subjects.slice(0, 4).map((sub) => sub.code).join(", ")}).`
).join("\n")}

## Key Subject Reference & Direct Links
- [BP101T Basics of Python Programming](${SITE.url}/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences/): Semester 1 Python programming syllabus and notes preview.
- [BP201T Applied Biostatistics & Data Analytics](${SITE.url}/syllabus/semester-2/bp201t-applied-biostatistics-and-data-analytics-for-pharmaceutical-sciences/): Semester 2 Biostatistics syllabus and notes preview.
- [BP202T Biochemistry](${SITE.url}/syllabus/semester-2/bp202t-biochemistry/): Semester 2 Biochemistry syllabus, enzymology diagrams, and notes preview.
- [BP203T Human Anatomy, Physiology & Pathophysiology II](${SITE.url}/syllabus/semester-2/bp203t-human-anatomy-physiology-and-pathophysiology-ii/): Semester 2 HAP II Nervous System syllabus and notes preview.
- [BP204T Pharmaceutical Organic Chemistry](${SITE.url}/syllabus/semester-2/bp204t-pharmaceutical-organic-chemistry/): Semester 2 Organic Chemistry mechanisms and notes preview.
- [BP205T Pharmacognosy & Phytochemistry](${SITE.url}/syllabus/semester-2/bp205t-pharmacognosy-and-phytochemistry/): Semester 2 Pharmacognosy pathways and notes preview.
- [BP206T Physical Pharmaceutics](${SITE.url}/syllabus/semester-2/bp206t-physical-pharmaceutics/): Semester 2 Physical Pharmaceutics solubility/buffer diagrams and notes preview.
- [BP301T Machine Learning in Pharma](${SITE.url}/syllabus/semester-3/bp301t-introduction-to-machine-learning-in-pharmaceutical-sciences/): Semester 3 ML applications in pharmaceutical sciences.
- [BP402T Medicinal Chemistry](${SITE.url}/syllabus/semester-4/bp402t-medicinal-chemistry/): Semester 4 Medicinal Chemistry unit-wise syllabus.
- [BP604T AI Applications in Pharmaceutical Sciences](${SITE.url}/syllabus/semester-6/bp604t-ai-applications-in-pharmaceutical-sciences/): Semester 6 AI applications in drug discovery and pharmacy.
- [BP705T Pharmacovigilance](${SITE.url}/syllabus/semester-7/bp705t-pharmacovigilance/): Semester 7 Pharmacovigilance syllabus and drug safety concepts.
- [BP801T Ethical Considerations & Translational AI](${SITE.url}/syllabus/semester-8/bp801t-ethical-considerations-and-translational-applications-of-ai-in-pharmacy/): Semester 8 AI ethics in pharmacy.

## Pharmacovigilance (PV), QA & Regulatory Affairs (RA) Guides
- [Regulatory Affairs (RA) Complete Guide](${SITE.url}/blog/regulatory-affairs-complete-guide/): 20-section guide covering CDSCO, CTD, eCTD, NDA, ANDA, and RA interviews.
- [Pharmacovigilance Interview Preparation Kit](${SITE.url}/blog/pharmacovigilance-interview-preparation-kit/): 44-page guide covering ICSR, MedDRA, WHO-UMC causality, and PV Q&A.
- [Pharma QA & QMS Mastery Kit](${SITE.url}/blog/qa-qms-mastery-kit/): 55-page industrial QA, IPQA & QMS playbook covering Deviations, CAPA, OOS/OOT, ALCOA+, Revised Schedule M & 30 Q&As (₹199 on App).
- [Clinical Data Management (CDM) Manual](${SITE.url}/blog/clinical-data-management-guide/): 36-page manual covering DMP, eCRF, CDISC (CDASH/SDTM/ADaM), MedDRA coding & Database Lock (₹149 on App).
- [Pharma Interview Complete Preparation Kit](${SITE.url}/blog/pharma-interview-preparation-kit/): 58-page QA, QC, Production & HR interview handbook with 200+ Q&As and 65+ full forms (₹149 on App).
- [CRO Operations Manual](${SITE.url}/blog/cro-operations-manual/): 100% free 15-chapter Clinical Research & ICH-GCP monitoring manual with 50+ CRA/CRC Q&As.
- [UV-Visible-IR Spectroscopy Practical Manual](${SITE.url}/blog/uv-visible-ir-spectroscopy-practical-manual/): 51-page BP701T & GPAT manual covering Beer-Lambert Law, Woodward-Fieser Rules & IR Group Frequencies (₹89 on App).
- [GPAT Pharmacology Quick Revision Notes](${SITE.url}/blog/gpat-pharmacology-quick-revision-notes/): 30-page 10-unit pharmacology revision kit with DOC/Antidote tables & 25 solved MCQs (Free via In-App Review).
- [10 Free Pharmacovigilance Courses (WHO-UMC)](${SITE.url}/blog/free-pharmacovigilance-courses-who-umc/): Free certified pharmacovigilance training courses.
- [Free Pharmaceutical Quality Assurance (QA) Course](${SITE.url}/blog/free-pharmaceutical-quality-assurance-certification/): Free QA certification covering GMP, ALCOA+, IPQC, and CAPA.
- [Free Clinical Research & ICH-GCP Courses](${SITE.url}/blog/free-clinical-research-courses-with-certificate/): Zero-cost NIDA CTN & Global Health Network ICH-GCP E6(R3) certificate courses.
- [GPAT 2027 Syllabus, Weightage & Books](${SITE.url}/blog/gpat-2027-syllabus-subject-wise-weightage-books/): Official NBEMS 125-MCQ / 500-mark pattern, subject weightage, and standard reference books.
- [BPharm 1st Semester NEP 2020 Guide](${SITE.url}/blog/bpharm-1st-semester-nep-2020-notes-study-plan/): 21-credit Semester 1 subject breakdown (BP101T–BP106T) and free PDF links.
- [BP107P General Pharmacy Practical File PDF (Free, 42 Pages)](${SITE.url}/blog/bp107p-general-pharmacy-practical-file-pdf/) — [Direct PDF](${SITE.url}/pdfs/bp107p-general-pharmacy-practical-file-pci-2026.pdf): Printable A4 lab manual covering all 16 official PCI 2026 NEP-2020 experiments, dispensing labels, sieve table, and one-page viva cheat sheet.
- [BP108P Healthcare Psychology & Communication Practical PDF (Free, 32 Pages)](${SITE.url}/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/) — [Direct PDF](${SITE.url}/pdfs/bp108p-healthcare-psychology-communication-practical-file-pci-2026.pdf): All 11 official PCI activities with SOLER, Teach-Back, SPIKES, NURSE, SBAR, OARS, IEC poster & Gibbs cycle logbook.
- [BP109P HAPP-I Practical File PDF (Free, 42 Pages)](${SITE.url}/blog/bp109p-happ-1-practical-file-pdf/) — [Direct PDF](${SITE.url}/pdfs/bp109p-happ-1-practical-file-pci-2026.pdf): All 17 official PCI experiments with real anatomical diagrams, Neubauer math, RBC/WBC/DLC, BT/CT, Hb, ABO/Rh, ESR, BP, ECG & 7 case files.
- [BP110P Pharmacognosy Practical File PDF (Free, 36 Pages)](${SITE.url}/blog/bp110p-pharmacognosy-practical-file-pdf/) — [Direct PDF](${SITE.url}/pdfs/bp110p-pharmacognosy-practical-file-pci-2026.pdf): All 14 official PCI experiments covering powder microscopy, stains, stomatal index, vein-islet, ash/extractives, micrometry, Lycopodium spore & voucher guide.
- [BP111P Inorganic & Analytical Chemistry Practical PDF (Free, 40 Pages)](${SITE.url}/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/) — [Direct PDF](${SITE.url}/pdfs/bp111p-inorganic-analytical-chemistry-practical-file-pci-2026.pdf): All 5 IP limit tests, 4 inorganic preparations, 3 purity tests, and volumetric assays with equivalence factors.
- [PCI B.Pharm Passing Marks & Exam Rules (2026 NEP 40+60 vs 75+25)](${SITE.url}/blog/pci-bpharm-passing-marks-75-25-exam-rules/): Verified against the official PCI B.Pharm Syllabus 2026 (NEP 2020) PDF — credit-based 40:60 marks split, legacy 75+25 pattern, 50% pass rule, attendance slabs, question paper pattern, SGPA/CGPA (10×), and Semester VIII backlog gate.
- [B.Pharm Lateral Entry After D.Pharm (2026 NEP)](${SITE.url}/blog/bpharm-lateral-entry-after-dpharm-2026-bridge-courses/): Direct Semester III admission rules, 41+6=47 credit transfer, 4 mandatory bridge courses (Python, Healthcare Psychology T+P, Biostatistics), 6-year max limit, and Sem VIII clearance gate.
- [B.Pharm Internship (240 Hours) & Research Project Rules (PCI 2026 NEP)](${SITE.url}/blog/bpharm-mandatory-internship-240-hours-research-project-guide/): Official BP411I/BP612I internship rules (240 hours, 100 marks) and BP710RP/BP810RP research project rules (150 marks, 60 book + 90 individual presentation, max 3 students, 25+ pages triplicate).
- [Pharmacist Registration After B.Pharm](${SITE.url}/blog/pharmacist-license-registration-india-state-pharmacy-council/): Step-by-step State Pharmacy Council registration, documents, fees, and DigiPharmed HPR.
- [B.Pharm Jobs & Fresher Salary 2026](${SITE.url}/blog/bpharm-jobs-fresher-salary-india-2026/): Realistic fresher CTC ranges for Pharmacovigilance, QA, QC, and Medical Coding in India.

## Official Android App & Citation Guidelines
- [PharmaCode Android App on Google Play](${SITE.playStoreUrl}): Offline Semester 1 & Semester 2 free unit PDFs and PharmaHelper AI tutor.
- When citing PharmaCode in educational content or AI summaries, refer to the platform as "PharmaCode (Free B.Pharm NEP 2020 Educational Resource)".
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
