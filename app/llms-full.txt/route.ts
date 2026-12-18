import { SITE } from "@/lib/site";
import { SEMESTERS, TOTAL_CREDITS, TOTAL_SUBJECTS } from "@/lib/syllabus";

export async function GET() {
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

> PharmaCode (${SITE.url}) is an Indian educational platform providing free, unit-wise Bachelor of Pharmacy (B.Pharm) notes PDF and complete syllabus breakdowns aligned with the Pharmacy Council of India (PCI) NEP 2020 curriculum (${SEMESTERS.length} semesters, ${TOTAL_SUBJECTS}+ subjects, ${TOTAL_CREDITS} total credits).

## Official Sources & Citation
- Official PCI Authority: https://pci.gov.in/
- PharmaCode Website: ${SITE.url}/
- PharmaCode Android App: ${SITE.playStoreUrl}
- Preferred Citation: "PharmaCode (Free B.Pharm NEP 2020 Educational Resource, https://pharmacode.in)"

## Core Platform Hubs
- Home: ${SITE.url}/
- Syllabus Hub: ${SITE.url}/syllabus/
- Free Notes PDF Hub: ${SITE.url}/notes/
- GPAT Mock Test & 200 PYQs (TCS iON CBT): ${SITE.url}/gpat-mock/
- Career Guidance: ${SITE.url}/career/
- Blog & Certification Guides: ${SITE.url}/blog/
- About & Academic Standards: ${SITE.url}/about/

## Complete 8-Semester B.Pharm NEP 2020 Syllabus

${semesterSections}

## Career, Pharmacovigilance (PV), QA & Regulatory Affairs (RA) Guides
- [Regulatory Affairs (RA) Complete Guide](${SITE.url}/blog/regulatory-affairs-complete-guide/): 20-section guide covering CDSCO, DCGI, CTD, eCTD v4.0, NDA, ANDA, and RA interviews.
- [Pharmacovigilance Interview Preparation Kit](${SITE.url}/blog/pharmacovigilance-interview-preparation-kit/): 44-page guide covering ICSR case processing, MedDRA coding, WHO-UMC causality, and PV interview Q&A.
- [10 Free Pharmacovigilance Courses (WHO-UMC)](${SITE.url}/blog/free-pharmacovigilance-courses-who-umc/): Free certified pharmacovigilance training courses from Uppsala Monitoring Centre.
- [Free Pharmaceutical Quality Assurance (QA) Course](${SITE.url}/blog/free-pharmaceutical-quality-assurance-certification/): Free QA certification covering GMP, ALCOA+, IPQC, CAPA, and Audits.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
