import { SITE } from "@/lib/site";
import { SEMESTERS } from "@/lib/syllabus";
import { getSubjectPreview } from "@/lib/sem2-previews";
import unitPreviewsManifest from "@/lib/sem1-unit-previews.json";
import sem2UnitPreviewsManifest from "@/lib/sem2-unit-previews.json";

function escapeXml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

interface StaticImageEntry {
    pagePath: string;
    images: { src: string; title: string; caption: string }[];
}

// Unique, high-value blog & kit preview images mapped to their single canonical URL
// (No renamed files, no repeated UI assets like logo.png, favicon.*, og-image.png, or qr-payment.jpeg)
const BLOG_IMAGE_ENTRIES: StaticImageEntry[] = [
    {
        pagePath: "/about/",
        images: [
            {
                src: "/images/himanshu-sharma-founder.jpg",
                title: "Himanshu Sharma — Founder of PharmaCode",
                caption: "Himanshu Sharma, B.Pharm graduate (RGPV University) and Registered Pharmacist (MP State Pharmacy Council), founder of PharmaCode",
            },
        ],
    },
    {
        pagePath: "/blog/clinical-data-management-guide/",
        images: [
            {
                src: "/images/cdm-preview/cdm-01.webp",
                title: "Clinical Data Management (CDM) Manual — Cover & Overview",
                caption: "Free B.Pharm & Pharma career guide preview: Clinical Data Management (CDM) DMP, eCRF, and CDISC basics",
            },
            {
                src: "/images/cdm-preview/cdm-02.webp",
                title: "Clinical Data Management — DMP & eCRF Workflow",
                caption: "Clinical Data Management (CDM) study manual preview covering Data Management Plan and eCRF design",
            },
            {
                src: "/images/cdm-preview/cdm-03.webp",
                title: "Clinical Data Management — CDISC SDTM & ADaM Standards",
                caption: "CDM guide preview explaining CDASH, SDTM, ADaM standards and clinical trial data pipelines",
            },
            {
                src: "/images/cdm-preview/cdm-04.webp",
                title: "Clinical Data Management — Query Management & Database Lock",
                caption: "CDM manual preview covering MedDRA coding, edit checks, and clinical database lock checklist",
            },
        ],
    },
    {
        pagePath: "/blog/cro-operations-manual/",
        images: [
            {
                src: "/images/cro-preview/cro-01.webp",
                title: "CRO Operations Manual — Clinical Research & ICH-GCP Guide",
                caption: "Free 15-chapter Clinical Research Organization (CRO) Operations Manual preview for pharmacy freshers",
            },
            {
                src: "/images/cro-preview/cro-02.webp",
                title: "CRO Operations — Clinical Trial Monitoring & CRA Roles",
                caption: "CRO Operations Manual preview covering site initiation, monitoring visits, and CRA/CRC responsibilities",
            },
            {
                src: "/images/cro-preview/cro-03.webp",
                title: "CRO Operations — Essential Documents & TMF Management",
                caption: "Clinical research guide preview covering Trial Master File (TMF), Investigator Site File, and ICH-GCP compliance",
            },
            {
                src: "/images/cro-preview/cro-04.webp",
                title: "CRO Operations — Interview Q&A for CRA & CRC Freshers",
                caption: "CRO Operations Manual preview with clinical research interview questions and answers",
            },
        ],
    },
    {
        pagePath: "/blog/free-pharmaceutical-quality-assurance-certification/",
        images: [
            {
                src: "/blog/free-qa-course/pharma-lesson-masterclass.png",
                title: "Free Pharmaceutical Quality Assurance (QA) Masterclass",
                caption: "Free Pharmaceutical Quality Assurance certification course overview covering GMP, ALCOA+, IPQC and CAPA",
            },
            {
                src: "/blog/free-qa-course/pharma-lesson-sample-certificate.jpg",
                title: "Pharmaceutical Quality Assurance Free Certificate Sample",
                caption: "Sample completion certificate for the free Pharmaceutical Quality Assurance (QA) certification course",
            },
        ],
    },
    {
        pagePath: "/blog/free-pharmacovigilance-courses-who-umc/",
        images: [
            {
                src: "/blog/free-pv-courses/who-umc-free-pv-courses.jpeg",
                title: "10 Free Pharmacovigilance Courses by WHO-UMC",
                caption: "Visual guide to 10 free certified Pharmacovigilance (PV) courses offered by WHO Uppsala Monitoring Centre",
            },
        ],
    },
    {
        pagePath: "/blog/gpat-2027-high-weightage-topics-priority-map-49-day-plan/",
        images: [
            {
                src: "/images/gpat-priority-preview/gpat-2027-priority-map-49-day-plan-cover.webp",
                title: "GPAT 2027 Priority Map and 49-Day Plan — Cover Page",
                caption: "Free 23-page PharmaCode GPAT 2027 exam strategy guide cover showing 125 MCQs, 500 marks, 3 hours, and +4/-1 marking scheme",
            },
            {
                src: "/images/gpat-priority-preview/gpat-2027-weightage-snapshot-nbems-blueprint.webp",
                title: "GPAT 2027 Overall Weightage Snapshot — NBEMS Blueprint",
                caption: "NBEMS GPAT Groups A to E question and marks distribution chart with priority tag legend",
            },
            {
                src: "/images/gpat-priority-preview/gpat-2027-group-a-pharmaceutics-priority-topics.webp",
                title: "GPAT 2027 Group A Pharmaceutics Priority Topics & PYQ Insights",
                caption: "Color-coded Group A Pharmaceutics and Allied Subjects priority map (38 Qs, 152 marks) with study-order chips 1 to 15",
            },
            {
                src: "/images/gpat-priority-preview/gpat-2027-group-b-pharmaceutical-chemistry-priority-topics.webp",
                title: "GPAT 2027 Group B Pharmaceutical Chemistry Priority Topics",
                caption: "Color-coded Group B Pharmaceutical Chemistry priority map (38 Qs, 152 marks) covering Organic, Med Chem, Analysis and Enzymes",
            },
            {
                src: "/images/gpat-priority-preview/gpat-2027-49-day-study-calendar-phase-1.webp",
                title: "GPAT 2027 49-Day Study Calendar (3 Jan – 20 Feb 2027)",
                caption: "Day-by-day GPAT 2027 study calendar showing daily Block 1, Block 2, PYQ targets, and mock test dates",
            },
            {
                src: "/images/gpat-priority-preview/gpat-2027-printable-syllabus-revision-tracker.webp",
                title: "GPAT 2027 Printable Syllabus Revision Tracker",
                caption: "Printable GPAT 2027 syllabus tracker with priority labels, planned dates, revisions, PYQs, and confidence circles",
            },
        ],
    },
    {
        pagePath: "/blog/gpat-pharmacology-quick-revision-notes/",
        images: [
            {
                src: "/images/gpat-preview/page_01.png",
                title: "GPAT Pharmacology Quick Revision Notes — Cover",
                caption: "30-page GPAT Pharmacology quick revision notes PDF preview for B.Pharm exam preparation",
            },
            {
                src: "/images/gpat-preview/page_02.png",
                title: "GPAT Pharmacology Revision — Table of Contents & Units",
                caption: "GPAT Pharmacology notes preview showing 10 high-weightage units, DOC tables, and antidote summaries",
            },
            {
                src: "/images/gpat-preview/page_22.png",
                title: "GPAT Pharmacology — Drug of Choice & Antidotes Table",
                caption: "GPAT Pharmacology revision sheet preview covering high-yield drugs of choice and clinical antidotes",
            },
            {
                src: "/images/gpat-preview/page_27.png",
                title: "GPAT Pharmacology — Solved Practice MCQs",
                caption: "GPAT Pharmacology notes preview with solved multiple-choice questions and explanations",
            },
        ],
    },
    {
        pagePath: "/blog/pharmacovigilance-interview-preparation-kit/",
        images: [
            {
                src: "/blog/pv-kit/demo-01.png",
                title: "Pharmacovigilance Interview Preparation Kit — Page 1",
                caption: "Pharmacovigilance (PV) Interview Preparation Kit preview covering ICSR case processing and MedDRA",
            },
            {
                src: "/blog/pv-kit/demo-02.png",
                title: "Pharmacovigilance Interview Kit — Drug Safety Basics",
                caption: "PV interview guide preview explaining ADR definitions, seriousness criteria, and reporting timelines",
            },
            {
                src: "/blog/pv-kit/demo-03.png",
                title: "Pharmacovigilance Interview Kit — ICSR Case Processing",
                caption: "PV preparation kit preview showing end-to-end ICSR triage, data entry, and quality review workflow",
            },
            {
                src: "/blog/pv-kit/demo-04.png",
                title: "Pharmacovigilance Interview Kit — MedDRA Hierarchy & Coding",
                caption: "PV interview notes preview covering MedDRA SOC, HLGT, HLT, PT, and LLT hierarchy",
            },
            {
                src: "/blog/pv-kit/demo-05.png",
                title: "Pharmacovigilance Interview Kit — WHO-UMC Causality Assessment",
                caption: "PV interview kit preview detailing WHO-UMC and Naranjo causality assessment scales",
            },
            {
                src: "/blog/pv-kit/demo-06.png",
                title: "Pharmacovigilance Interview Kit — Signal Detection & Aggregate Reports",
                caption: "PV preparation guide preview covering PSUR, PBRER, DSUR, and signal management",
            },
            {
                src: "/blog/pv-kit/demo-07.png",
                title: "Pharmacovigilance Interview Kit — Fresher Interview Q&A",
                caption: "Pharmacovigilance fresher interview questions and model answers preview",
            },
            {
                src: "/blog/pv-kit/demo-08.png",
                title: "Pharmacovigilance Interview Kit — Regulatory Guidelines Summary",
                caption: "PV guide preview covering ICH E2A-E2F, Schedule Y, and GVP modules",
            },
        ],
    },
    {
        pagePath: "/blog/pharma-interview-preparation-kit/",
        images: [
            {
                src: "/images/interview-preview/preview-01.webp",
                title: "Pharma Interview Complete Preparation Kit — Cover",
                caption: "Pharma QA, QC, Production and HR interview preparation handbook preview with 200+ Q&As",
            },
            {
                src: "/images/interview-preview/preview-02.webp",
                title: "Pharma Interview Kit — QA & QC Technical Questions",
                caption: "Pharma interview guide preview covering Quality Assurance and Quality Control interview Q&A",
            },
            {
                src: "/images/interview-preview/preview-03.webp",
                title: "Pharma Interview Kit — Production & GMP Concepts",
                caption: "Pharma fresher interview kit preview with GMP, tablet defects, and sterile manufacturing basics",
            },
            {
                src: "/images/interview-preview/preview-04.webp",
                title: "Pharma Interview Kit — Full Forms & HR Prep",
                caption: "Pharma interview preparation guide preview covering essential pharma full forms and HR answers",
            },
        ],
    },
    {
        pagePath: "/blog/qa-qms-mastery-kit/",
        images: [
            {
                src: "/images/qa-preview/qa-01.webp",
                title: "Pharma QA & QMS Mastery Kit — Cover",
                caption: "55-page Pharmaceutical Quality Assurance (QA), IPQA & QMS Mastery Kit preview",
            },
            {
                src: "/images/qa-preview/qa-02.webp",
                title: "Pharma QA & QMS Kit — Deviations & CAPA Workflow",
                caption: "QA & QMS guide preview explaining deviation handling, root cause analysis, and CAPA lifecycle",
            },
            {
                src: "/images/qa-preview/qa-03.webp",
                title: "Pharma QA & QMS Kit — OOS, OOT & ALCOA+ Data Integrity",
                caption: "Quality Assurance mastery kit preview covering OOS/OOT investigations and ALCOA+ principles",
            },
            {
                src: "/images/qa-preview/qa-04.webp",
                title: "Pharma QA & QMS Kit — Revised Schedule M & Interview Q&A",
                caption: "QA & QMS handbook preview covering Revised Schedule M compliance and 30 interview Q&As",
            },
        ],
    },
    {
        pagePath: "/blog/uv-visible-ir-spectroscopy-practical-manual/",
        images: [
            {
                src: "/images/uv-preview/page_01.png",
                title: "UV-Visible & IR Spectroscopy Practical Manual — Cover",
                caption: "BP701T & GPAT UV-Visible and IR Spectroscopy practical manual PDF preview",
            },
            {
                src: "/images/uv-preview/page_05.png",
                title: "UV-Visible Spectroscopy — Beer-Lambert Law & Deviations",
                caption: "Spectroscopy manual preview covering Beer-Lambert law derivation, instrumentation, and deviations",
            },
            {
                src: "/images/uv-preview/page_12.png",
                title: "UV-Visible Spectroscopy — Woodward-Fieser Rules Table",
                caption: "Spectroscopy study notes preview explaining Woodward-Fieser rules for lambda max calculation",
            },
            {
                src: "/images/uv-preview/page_36.png",
                title: "IR Spectroscopy — Characteristic Group Frequencies Chart",
                caption: "IR Spectroscopy manual preview with functional group absorption frequencies table",
            },
        ],
    },
    {
        pagePath: "/blog/bp107p-general-pharmacy-practical-file-pdf/",
        images: [
            {
                src: "/images/bp107p-preview/bp107p-general-pharmacy-practical-file-cover.webp",
                title: "BP107P General Pharmacy Practical File PDF — Cover Page",
                caption: "Free 42-page A4 BP107P General Pharmacy Practical File PDF for B.Pharm Semester 1 (PCI 2026 NEP-2020)",
            },
            {
                src: "/images/bp107p-preview/bp107p-general-pharmacy-practical-index-16-experiments.webp",
                title: "BP107P General Pharmacy Practical — Master Index of 16 Experiments",
                caption: "Complete index of all 16 official PCI experiments in BP107P General Pharmacy Practical File PDF",
            },
            {
                src: "/images/bp107p-preview/bp107p-lab-apparatus-dispensing-label-sieve-rules.webp",
                title: "BP107P Lab Apparatus, Dispensing Labels & Sieve Table",
                caption: "Essential pharmacy lab apparatus sketches, 6-part dispensing label anatomy, sieve grades and safety rules",
            },
            {
                src: "/images/bp107p-preview/bp107p-ammonium-acetate-solution-ip-experiment-preview.webp",
                title: "BP107P Experiment 2 — Strong Solution of Ammonium Acetate IP",
                caption: "Sample 2-page lab spread preview from BP107P General Pharmacy Practical File showing theory, formula and procedure",
            },
        ],
    },
    {
        pagePath: "/blog/bp108p-healthcare-psychology-communication-practical-file-pdf/",
        images: [
            { src: "/images/bp108p-preview/bp108p-healthcare-psychology-communication-practical-cover.webp", title: "BP108P Healthcare Psychology & Communication Practical PDF — Cover", caption: "Free 32-page A4 BP108P practical file for B.Pharm Semester 1 (PCI 2026 NEP-2020)" },
            { src: "/images/bp108p-preview/bp108p-soler-active-listening-posture-diagram.webp", title: "BP108P SOLER Active Listening Posture Diagram", caption: "SOLER active listening body language and communication loop diagram for pharmacy students" },
            { src: "/images/bp108p-preview/bp108p-spikes-breaking-bad-news-protocol-preview.webp", title: "BP108P SPIKES Protocol — Breaking Bad News", caption: "6-step SPIKES staircase protocol for empathetic clinical communication" },
            { src: "/images/bp108p-preview/bp108p-sbar-clinical-handover-communication-preview.webp", title: "BP108P SBAR Clinical Handover Diagram", caption: "SBAR structured clinical handover and LASA medication error prevention guide" },
        ],
    },
    {
        pagePath: "/blog/bp109p-happ-1-practical-file-pdf/",
        images: [
            { src: "/images/bp109p-preview/bp109p-happ-1-practical-file-cover.webp", title: "BP109P HAPP-I Practical File PDF — Cover", caption: "Free 42-page A4 BP109P Human Anatomy Physiology and Pathophysiology I practical manual" },
            { src: "/images/bp109p-preview/bp109p-compound-microscope-parts-diagram-preview.webp", title: "BP109P Compound Microscope Labeled Diagram", caption: "Labeled compound microscope parts and magnification table for B.Pharm Semester 1" },
            { src: "/images/bp109p-preview/bp109p-improved-neubauer-chamber-grid-formula-preview.webp", title: "BP109P Improved Neubauer Chamber Grid & Formula", caption: "3x3 mm Neubauer counting grid showing 4 WBC squares, 5 RBC squares and dilution formulas" },
            { src: "/images/bp109p-preview/bp109p-human-heart-skin-layers-anatomy-preview.webp", title: "BP109P Human Heart & Skin Layers Anatomy", caption: "4-chamber human heart and 3-layer skin cross-section diagrams for HAPP-I practical" },
        ],
    },
    {
        pagePath: "/blog/bp110p-pharmacognosy-practical-file-pdf/",
        images: [
            { src: "/images/bp110p-preview/bp110p-pharmacognosy-practical-file-cover.webp", title: "BP110P Pharmacognosy Practical File PDF — Cover", caption: "Free 36-page A4 BP110P Introduction to Pharmacognosy practical manual (PCI 2026)" },
            { src: "/images/bp110p-preview/bp110p-morphology-leaf-tissue-cross-section-diagram.webp", title: "BP110P Leaf Tissue Cross-Section Anatomy Diagram", caption: "Labeled leaf cross-section showing cuticle, palisade, spongy mesophyll, guard cells and stomata for BP110P Exp 1" },
            { src: "/images/bp110p-preview/bp110p-tulsi-ashwagandha-powder-microscopy-preview.webp", title: "BP110P Tulsi & Ashwagandha Powder Microscopy", caption: "Authentic Tulsi (Ocimum tenuiflorum) and Ashwagandha (Withania somnifera) botanical references with diagnostic stains" },
            { src: "/images/bp110p-preview/bp110p-turmeric-curcuma-longa-botanical-plate-preview.webp", title: "BP110P Turmeric (Curcuma longa) Botanical Plate", caption: "Public-domain Köhler botanical illustration of Curcuma longa paired with curcumin and ruthenium red reactions" },
            { src: "/images/bp110p-preview/bp110p-stomatal-number-stomatal-index-formula-preview.webp", title: "BP110P Stomatal Number & 4 Stomata Types Diagram", caption: "Quantitative leaf microscopy spread with Paracytic, Diacytic, Anisocytic, Anomocytic stomata and SI = [S/(E+S)]x100" },
            { src: "/images/bp110p-preview/bp110p-eyepiece-micrometry-calibration-diagram-preview.webp", title: "BP110P Eyepiece Micrometry Calibration Diagram", caption: "Stage vs eyepiece micrometer calibration guide with worked factor calculation for Ca-oxalate crystals and phloem fibres" },
            { src: "/images/bp110p-preview/bp110p-pharmacognosy-practical-index-14-experiments.webp", title: "BP110P Master Index — 14 Official Experiments", caption: "Complete index of all 14 official PCI experiments in BP110P Pharmacognosy practical" },
            { src: "/images/bp110p-preview/bp110p-pharmacognosy-viva-cheat-sheet-stains-preview.webp", title: "BP110P One-Page Viva Cheat Sheet & Stains", caption: "Quick revision sheet for pharmacognosy stains, leaf constants and botanical sources" },
        ],
    },
    {
        pagePath: "/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/",
        images: [
            { src: "/images/bp111p-preview/bp111p-inorganic-analytical-chemistry-practical-cover.webp", title: "BP111P Inorganic & Analytical Chemistry Practical PDF — Cover", caption: "Free 40-page A4 BP111P Pharmaceutical Inorganic and Analytical Chemistry practical manual" },
            { src: "/images/bp111p-preview/bp111p-limit-test-for-chloride-ip-procedure-preview.webp", title: "BP111P Limit Test for Chloride (IP) — Nessler Cylinders", caption: "IP limit test for chloride reaction, Nessler cylinder workflow and pass/fail rule" },
            { src: "/images/bp111p-preview/bp111p-limit-test-for-lead-dithizone-separatory-funnel.webp", title: "BP111P Limit Test for Lead (IP) — Dithizone Extraction", caption: "Separatory funnel dithizone chloroform extraction diagram with KCN masking and pH 9.5 buffer table" },
            { src: "/images/bp111p-preview/bp111p-limit-test-for-arsenic-gutzeit-apparatus-diagram.webp", title: "BP111P Limit Test for Arsenic (IP) — Gutzeit Apparatus", caption: "Complete Gutzeit apparatus gas path from Zn + HCl bottle through Pb-acetate wool to HgCl2 test paper" },
            { src: "/images/bp111p-preview/bp111p-assay-ammonium-chloride-formol-titration-setup.webp", title: "BP111P Assay of Ammonium Chloride — Formol Titration Setup", caption: "Burette-stand titration diagram for ammonium chloride assay with 0.005349 g/mL equivalence factor" },
            { src: "/images/bp111p-preview/bp111p-inorganic-chemistry-practical-index-16-experiments.webp", title: "BP111P Master Index — 16 Official Experiments", caption: "Index of limit tests, inorganic preparations, purity tests and volumetric assays" },
            { src: "/images/bp111p-preview/bp111p-inorganic-chemistry-viva-cheat-sheet-preview.webp", title: "BP111P One-Page Viva Cheat Sheet", caption: "All 5 IP limit tests, equivalence factors, indicators and common salt synonyms" },
        ],
    },
];

export async function GET() {
    const baseUrl = SITE.url;

    const notesUrlEntries = SEMESTERS.filter((s) => s.num === 1 || s.num === 2)
        .flatMap((sem) =>
            sem.subjects
                .map((sub) => ({ sem, sub, preview: getSubjectPreview(sem.num, sub.code) }))
                .filter((entry): entry is { sem: typeof sem; sub: typeof sem.subjects[number]; preview: NonNullable<ReturnType<typeof getSubjectPreview>> } => Boolean(entry.preview))
        )
        .map(({ sem, sub, preview }) => {
            const pageUrl = `${baseUrl}/syllabus/semester-${sem.num}/${sub.slug}/`;
            const imagesXml = preview.pages
                .map((p) => {
                    const imgLoc = `${baseUrl}${p.imageUrl}`;
                    const imgTitle = `Free B.Pharm Sem ${sem.num} Notes: ${sub.name} (${sub.code}) — ${p.topic}`;
                    const imgCaption = `B.Pharm Semester ${sem.num} ${sub.name} (${sub.code}) study notes illustration: ${p.topic} (PCI NEP 2020 new syllabus)`;
                    return [
                        "    <image:image>",
                        `      <image:loc>${escapeXml(imgLoc)}</image:loc>`,
                        `      <image:title>${escapeXml(imgTitle)}</image:title>`,
                        `      <image:caption>${escapeXml(imgCaption)}</image:caption>`,
                        "    </image:image>",
                    ].join("\n");
                })
                .join("\n");

            return [
                "  <url>",
                `    <loc>${escapeXml(pageUrl)}</loc>`,
                imagesXml,
                "  </url>",
            ].join("\n");
        });

    const blogUrlEntries = BLOG_IMAGE_ENTRIES.map((entry) => {
        const pageUrl = `${baseUrl}${entry.pagePath}`;
        const imagesXml = entry.images
            .map((img) => {
                const imgLoc = `${baseUrl}${img.src}`;
                return [
                    "    <image:image>",
                    `      <image:loc>${escapeXml(imgLoc)}</image:loc>`,
                    `      <image:title>${escapeXml(img.title)}</image:title>`,
                    `      <image:caption>${escapeXml(img.caption)}</image:caption>`,
                    "    </image:image>",
                ].join("\n");
            })
            .join("\n");

        return [
            "  <url>",
            `    <loc>${escapeXml(pageUrl)}</loc>`,
            imagesXml,
            "  </url>",
        ].join("\n");
    });

    const sem1UnitImageEntries = Object.entries(
        unitPreviewsManifest as Record<
            string,
            { src: string; title: string; caption: string }[]
        >
    ).map(([unitKey, imgs]) => {
        const pageUrl = `${baseUrl}/notes/semester-1/${unitKey}/`;
        const imagesXml = imgs
            .map((img) => {
                const imgLoc = `${baseUrl}${img.src}`;
                return [
                    "    <image:image>",
                    `      <image:loc>${escapeXml(imgLoc)}</image:loc>`,
                    `      <image:title>${escapeXml(img.title)}</image:title>`,
                    `      <image:caption>${escapeXml(img.caption)}</image:caption>`,
                    "    </image:image>",
                ].join("\n");
            })
            .join("\n");

        return [
            "  <url>",
            `    <loc>${escapeXml(pageUrl)}</loc>`,
            imagesXml,
            "  </url>",
        ].join("\n");
    });

    const sem2UnitImageEntries = Object.entries(
        sem2UnitPreviewsManifest as Record<
            string,
            { src: string; title: string; caption: string }[]
        >
    ).map(([unitKey, imgs]) => {
        const pageUrl = `${baseUrl}/notes/semester-2/${unitKey}/`;
        const imagesXml = imgs
            .map((img) => {
                const imgLoc = `${baseUrl}${img.src}`;
                return [
                    "    <image:image>",
                    `      <image:loc>${escapeXml(imgLoc)}</image:loc>`,
                    `      <image:title>${escapeXml(img.title)}</image:title>`,
                    `      <image:caption>${escapeXml(img.caption)}</image:caption>`,
                    "    </image:image>",
                ].join("\n");
            })
            .join("\n");

        return [
            "  <url>",
            `    <loc>${escapeXml(pageUrl)}</loc>`,
            imagesXml,
            "  </url>",
        ].join("\n");
    });

    const urlEntries = [...notesUrlEntries, ...sem1UnitImageEntries, ...sem2UnitImageEntries, ...blogUrlEntries].join("\n");

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries}
</urlset>`;

    return new Response(xml, {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600, s-maxage=86400",
        },
    });
}
