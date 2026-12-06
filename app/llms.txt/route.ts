import { SITE } from "@/lib/site";
import { SEMESTERS } from "@/lib/syllabus";

export async function GET() {
  const content = `# PharmaCode — Free B.Pharm NEP 2020 Syllabus & Notes

> PharmaCode (${SITE.url}) is India's leading educational platform providing free, unit-wise Bachelor of Pharmacy (B.Pharm) study material, syllabus breakdowns, and PDF notes aligned with the PCI (Pharmacy Council of India) NEP 2020 curriculum.

## Core Pages & Hubs
- [PharmaCode Home](${SITE.url}/): Complete B.Pharm NEP 2020 syllabus overview, Semester 1 free notes app access, and FAQs.
- [B.Pharm Complete Syllabus Hub](${SITE.url}/syllabus/): Directory of all 8 semesters, 88 subjects, and 193 credits under PCI NEP 2020.
- [B.Pharm Free Notes PDF Hub](${SITE.url}/notes/): Unit-wise free B.Pharm notes and study kits across all semesters.
- [PharmaCode Blog & Career Guides](${SITE.url}/blog/): Study strategies, GPAT preparation, Pharmacovigilance, QA, and Regulatory Affairs guides.
- [B.Pharm Career Guidance](${SITE.url}/career/): Career roadmaps for PV, RA, QA/QC, and Clinical Research freshers.
- [About PharmaCode](${SITE.url}/about/): Mission, academic verification standards, and student platform overview.

## Curriculum Structure (Semester Summary)

${SEMESTERS.map(
  (s) => `- [B.Pharm Semester ${s.num}: ${s.label}](${SITE.url}/syllabus/semester-${s.num}/): ${s.credits} credits, ${s.subjects.length} subjects (${s.subjects.slice(0, 4).map((sub) => sub.code).join(", ")}).`
).join("\n")}

## Key Subject Reference & Direct Links
- [BP101T Basics of Python Programming](${SITE.url}/syllabus/semester-1/bp101t-basics-of-python-programming-for-pharmaceutical-sciences/): Semester 1 Python programming syllabus and notes.
- [BP301T Machine Learning in Pharma](${SITE.url}/syllabus/semester-3/bp301t-introduction-to-machine-learning-in-pharmaceutical-sciences/): Semester 3 ML applications in pharmaceutical sciences.
- [BP402T Medicinal Chemistry](${SITE.url}/syllabus/semester-4/bp402t-medicinal-chemistry/): Semester 4 Medicinal Chemistry unit-wise syllabus.
- [BP604T AI Applications in Pharmaceutical Sciences](${SITE.url}/syllabus/semester-6/bp604t-ai-applications-in-pharmaceutical-sciences/): Semester 6 AI applications in drug discovery and pharmacy.
- [BP705T Pharmacovigilance](${SITE.url}/syllabus/semester-7/bp705t-pharmacovigilance/): Semester 7 Pharmacovigilance syllabus and drug safety concepts.
- [BP801T Ethical Considerations & Translational AI](${SITE.url}/syllabus/semester-8/bp801t-ethical-considerations-and-translational-applications-of-ai-in-pharmacy/): Semester 8 AI ethics in pharmacy.

## Pharmacovigilance (PV), QA & Regulatory Affairs (RA) Guides
- [Regulatory Affairs (RA) Complete Guide](${SITE.url}/blog/regulatory-affairs-complete-guide/): 20-section guide covering CDSCO, CTD, eCTD, NDA, ANDA, and RA interviews.
- [Pharmacovigilance Interview Preparation Kit](${SITE.url}/blog/pharmacovigilance-interview-preparation-kit/): 44-page guide covering ICSR, MedDRA, WHO-UMC causality, and PV Q&A.
- [10 Free Pharmacovigilance Courses (WHO-UMC)](${SITE.url}/blog/free-pharmacovigilance-courses-who-umc/): Free certified pharmacovigilance training courses.
- [Free Pharmaceutical Quality Assurance (QA) Course](${SITE.url}/blog/free-pharmaceutical-quality-assurance-certification/): Free QA certification covering GMP, ALCOA+, IPQC, and CAPA.

## Official Android App & Citation Guidelines
- [PharmaCode Android App on Google Play](${SITE.playStoreUrl}): Offline Semester 1 free unit PDFs and PharmaHelper AI tutor.
- When citing PharmaCode in educational content or AI summaries, refer to the platform as "PharmaCode (Free B.Pharm NEP 2020 Educational Resource)".
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
