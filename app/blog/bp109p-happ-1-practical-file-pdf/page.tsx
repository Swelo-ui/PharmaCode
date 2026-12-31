import type { Metadata } from "next";
import { PracticalManualPage } from "@/components/PracticalManualPage";
import { absUrl, buildSocialMetadata } from "@/lib/site";

const PAGE_PATH = "/blog/bp109p-happ-1-practical-file-pdf/";
const SEO_DESC =
    "Free download: 42-page BP109P HAPP-I Practical File PDF (B.Pharm Sem 1, PCI 2026). All 17 experiments: microscope, tissues, skeleton, RBC/WBC count, Neubauer grid, Hb, BT/CT, blood group, ESR, BP, ECG & 7 case files.";

export const metadata: Metadata = {
    title: "BP109P HAPP-I Practical File PDF Free Download (42 Pages)",
    description: SEO_DESC,
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP109P practical file pdf free download",
        "human anatomy and physiology practical file pdf B.Pharm 1st sem",
        "HAPP 1 practical manual pdf PCI NEP 2020",
        "improved neubauer chamber RBC WBC count formula",
        "bleeding time clotting time practical duke method",
        "sahli hemoglobin estimation practical",
        "ABO blood grouping slide method practical",
        "ESR westergren method practical pdf",
        "normal ECG P QRS T waves practical",
        "BP109P viva questions and answers",
    ],
    ...buildSocialMetadata({
        title: "BP109P HAPP-I Practical File PDF — Free Download (42 Pages)",
        description: SEO_DESC,
        path: PAGE_PATH,
        imagePath: "/images/bp109p-preview/bp109p-happ-1-practical-file-cover.webp",
        imageAlt: "BP109P Human Anatomy, Physiology and Pathophysiology I Practical File PDF Cover — PharmaCode",
        type: "article",
    }),
};

export default function Bp109pPage() {
    return (
        <PracticalManualPage
            code="BP109P"
            subjectTitle="Human Anatomy, Physiology and Pathophysiology I"
            h1="BP109P HAPP-I Practical File PDF — Free Download (42 Pages)"
            pagePath={PAGE_PATH}
            syllabusPath="/syllabus/semester-1/bp109p-human-anatomy-physiology-and-pathophysiology-i-practical/"
            apiPdfId="pdf-bp109p-practical"
            driveFileId="1FJHkuHeDrL7p47RpuHN-O4Rjmw_XtUrg"
            localPdfPath="https://cdn.pharmacode.in/pdfs/bp109p-happ-1-practical-file-pci-2026.pdf"
            fileSize="6.75 MB"
            pages={42}
            hours={45}
            experimentLabel="17 Official"
            heroSummary="Download the complete 42-page A4 handwritten-style Human Anatomy, Physiology and Pathophysiology I (Practical) — BP109P lab manual for B.Pharm Semester 1. Covers all 17 official PCI 2026 experiments with real OpenStax/Blausen/Wikimedia illustrations (microscope, muscles, skeleton, WBCs, ECG, heart, skin), exact Neubauer counting math, normal blood ranges, and all 7 clinical case files."
            quickAnswerHeading="What is inside the BP109P HAPP-I Practical File PDF?"
            quickAnswerBody="The BP109P HAPP-I Practical File PDF is a 42-page, print-ready A4 laboratory manual following the PCI B.Pharm 2026 NEP-2020 syllabus (1 credit, 45 hours, 50 marks). It includes microscopy, histology, axial/appendicular skeleton, hemocytometry, automated CBC, WBC/DLC, RBC count, BT/CT, Sahli Hb, ABO/Rh blood group, ESR, pulse/BP, ECG, heart & skin anatomy, and 7 clinical case files."
            tableHeading="Which experiments are included in BP109P HAPP-I Practical?"
            tableLead="All 17 official PCI experiments are presented in 2-page lab spreads—Aim, Principle, high-resolution diagram, and reference table on the left; steps, observations, precautions, and viva Q&As on the right."
            experiments={[
                { no: "1", name: "Study of Compound Microscope (100×/450×/1000×)", co: "CO1", pages: "6–7" },
                { no: "2", name: "Microscopic Study of Epithelial & Connective Tissue", co: "CO2", pages: "8–9" },
                { no: "3", name: "Microscopic Study of Muscular & Nervous Tissue", co: "CO2", pages: "10–11" },
                { no: "4", name: "Identification of Axial Skeleton Bones (80 Bones)", co: "CO2", pages: "12–13" },
                { no: "5", name: "Identification of Appendicular Skeleton Bones (126 Bones)", co: "CO2", pages: "14–15" },
                { no: "6", name: "Introduction to Hemocytometry (Improved Neubauer Grid)", co: "CO3", pages: "16–17" },
                { no: "7", name: "Total Blood Count (CBC) by Automated Cell Analyser", co: "CO3", pages: "18–19" },
                { no: "8", name: "Total WBC Count (TLC) & Differential Count (DLC)", co: "CO3", pages: "20–21" },
                { no: "9", name: "Total RBC Count — Hayem's Fluid & ×10,000 Formula", co: "CO3", pages: "22–23" },
                { no: "10", name: "Bleeding Time (Duke) & Clotting Time (Capillary)", co: "CO3", pages: "24–25" },
                { no: "11", name: "Hemoglobin Estimation (Sahli's Acid Haematin Method)", co: "CO3", pages: "26–27" },
                { no: "12", name: "ABO & Rh Blood Group Determination (Slide Method)", co: "CO3", pages: "28–29" },
                { no: "13", name: "Erythrocyte Sedimentation Rate (ESR — Westergren)", co: "CO3", pages: "30–31" },
                { no: "14", name: "Pulse Rate, Heart Rate & Blood Pressure (Korotkoff)", co: "CO2", pages: "32–33" },
                { no: "15", name: "Recording & Interpretation of Normal ECG (P-QRS-T)", co: "CO4", pages: "34–35" },
                { no: "16", name: "Cardiovascular System (Heart) & Integumentary System (Skin)", co: "CO2", pages: "36–37" },
                { no: "17", name: "Clinical Case Files (Anaemia, Thalassemia, Haemophilia, Leprosy, Gout, HTN, IHD)", co: "CO5", pages: "38–39" },
            ]}
            previews={[
                {
                    src: "/images/bp109p-preview/bp109p-happ-1-practical-file-cover.webp",
                    alt: "BP109P HAPP-I Practical File PDF cover page for B.Pharm Semester 1",
                    title: "Cover Page & Lab Manual Overview",
                    caption: "42-page full A4 handwritten-style manual aligned with PCI 2026 NEP-2020.",
                },
                {
                    src: "/images/bp109p-preview/bp109p-compound-microscope-parts-diagram-preview.webp",
                    alt: "Labeled compound microscope diagram and magnification table in BP109P practical PDF",
                    title: "Compound Microscope (Exp 1)",
                    caption: "High-res labeled microscope illustration (CC0) with 100×/450×/1000× table.",
                },
                {
                    src: "/images/bp109p-preview/bp109p-improved-neubauer-chamber-grid-formula-preview.webp",
                    alt: "Improved Neubauer hemocytometer chamber grid showing WBC and RBC squares in BP109P PDF",
                    title: "Neubauer Chamber & Math (Exp 6)",
                    caption: "Exact 3×3 mm grid, 0.1 mm depth, WBC (1:20) vs RBC (1:200) dilution formulas.",
                },
                {
                    src: "/images/bp109p-preview/bp109p-human-heart-skin-layers-anatomy-preview.webp",
                    alt: "Human heart anatomy and three-layer skin cross-section diagrams in BP109P practical PDF",
                    title: "Heart & Skin Anatomy (Exp 16)",
                    caption: "Real labeled CC diagrams of 4-chamber heart & epidermis/dermis/hypodermis.",
                },
            ]}
            faqs={[
                {
                    q: "Is the BP109P HAPP-I Practical File PDF free to download?",
                    a: "Yes. The full 42-page BP109P Human Anatomy, Physiology and Pathophysiology I (Practical) manual is 100% free to download directly on PharmaCode or preview on Google Drive without login.",
                },
                {
                    q: "What are the exact Neubauer WBC and RBC counting formulas?",
                    a: "For Total WBC Count (Turk's fluid, 1:20 dilution, 4 corner squares): TLC = N × 50 cells/mm³. For Total RBC Count (Hayem's fluid, 1:200 dilution, 5 center squares): RBC = N × 10,000 cells/mm³.",
                },
                {
                    q: "Why is Bleeding Time normal but Clotting Time prolonged in Haemophilia?",
                    a: "Bleeding Time (2–6 min) tests platelet function, which is normal in haemophilia. Clotting Time (3–8 min) tests coagulation factors VIII/IX, which are deficient in haemophilia.",
                },
                {
                    q: "How do you calculate heart rate from a regular ECG strip?",
                    a: "At standard paper speed (25 mm/s), one large box equals 0.20 seconds. Divide 300 by the number of large boxes between two consecutive R-waves (HR = 300 ÷ R–R big boxes).",
                },
            ]}
            references={[
                "Wilson, K.J.W., Anatomy and Physiology in Health and Illness, Churchill Livingstone.",
                "Guyton, A.C. and Hall, J.E., Textbook of Medical Physiology, Elsevier.",
                "Tortora, G.J. and Grabowski, S.R., Principles of Anatomy and Physiology, Wiley.",
                "Anatomical illustrations credited to OpenStax (CC BY 3.0/4.0), Blausen Medical (CC BY 3.0), and Wikimedia Commons (CC0/PD/CC BY-SA).",
            ]}
            seoDescription={SEO_DESC}
            keywords={[
                "BP109P HAPP 1 practical PDF",
                "human anatomy physiology practical file B.Pharm",
                "neubauer chamber RBC WBC formula",
                "sahli hemoglobin estimation",
                "ABO blood grouping slide method",
                "normal ECG P QRS T",
            ]}
            aboutTopics={[
                "BP109P Human Anatomy Physiology and Pathophysiology I",
                "Hematology Laboratory Practicals",
                "ECG and Blood Pressure",
                "PCI NEP 2020 B.Pharm Semester 1",
            ]}
            citations={["https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf"]}
        />
    );
}
