import type { Metadata } from "next";
import { PracticalManualPage } from "@/components/PracticalManualPage";
import { absUrl, buildSocialMetadata } from "@/lib/site";

const PAGE_PATH = "/blog/bp110p-pharmacognosy-practical-file-pdf/";
const SEO_DESC =
    "Free download: 36-page BP110P Pharmacognosy Practical File PDF (B.Pharm Sem 1, PCI 2026 NEP-2020). All 14 experiments, powder microscopy, stomatal index, ash values & viva sheet.";

export const metadata: Metadata = {
    title: "BP110P Pharmacognosy Practical File PDF Free (36 Pages)",
    description: SEO_DESC,
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP110P pharmacognosy practical file pdf",
        "B.Pharm 1st semester pharmacognosy practical manual pdf",
        "pharmacognosy practical file pdf free download",
        "stomatal index formula pharmacognosy practical",
        "lycopodium spore method 94000 practical",
        "ash value and extractive value practical pharmacognosy",
        "tulsi ashwagandha powder microscopy practical",
        "BP110P viva questions and answers",
    ],
    ...buildSocialMetadata({
        title: "BP110P Pharmacognosy Practical File PDF — Free Download (36 Pages)",
        description: SEO_DESC,
        path: PAGE_PATH,
        imagePath: "/images/bp110p-preview/bp110p-pharmacognosy-practical-file-cover.webp",
        imageAlt: "BP110P Pharmacognosy Practical File PDF Cover — PharmaCode",
        type: "article",
    }),
};

export default function Bp110pPage() {
    return (
        <PracticalManualPage
            code="BP110P"
            subjectTitle="Introduction to Pharmacognosy"
            h1="BP110P Pharmacognosy Practical File PDF — Free Download"
            pagePath={PAGE_PATH}
            syllabusPath="/syllabus/semester-1/bp110p-introduction-to-pharmacognosy-practical/"
            apiPdfId="pdf-bp110p-practical"
            driveFileId="19L3gBgkt-vfP38nzE8YYBFj1gH3_Zz1D"
            localPdfPath="https://cdn.pharmacode.in/pdfs/bp110p-pharmacognosy-practical-file-pci-2026.pdf"
            fileSize="6.35 MB"
            pages={36}
            hours={45}
            experimentLabel="14 Official"
            heroSummary="Download the complete 36-page A4 handwritten-style Introduction to Pharmacognosy (Practical) — BP110P lab manual for B.Pharm Semester 1. Covers all 14 official PCI 2026 experiments: crude drug powder microscopy, stomatal index, vein-islet number, ash & extractive values, eyepiece micrometry, Lycopodium spore purity, and herbarium voucher guide."
            quickAnswerHeading="What is inside the BP110P Pharmacognosy Practical File PDF?"
            quickAnswerBody="The BP110P Pharmacognosy Practical File PDF is a 36-page, print-ready A4 laboratory manual aligned with the PCI B.Pharm 2026 NEP-2020 syllabus (1 credit, 45 hours, 50 marks). It includes all 14 prescribed experiments, diagnostic stain tables (Phloroglucinol, Ruthenium Red, Iodine, Sudan III), exact leaf-constant formulas, and a one-page viva cheat sheet."
            tableHeading="Which experiments are included in BP110P Pharmacognosy Practical?"
            tableLead="All 14 official PCI experiments are mapped to Course Outcomes CO1 through CO5 in clean 2-page lab spreads—theory, stain flow diagram, and diagnostic table on the left; steps, observations, precautions, and viva Q&As on the right."
            experiments={[
                { no: "1", name: "Morphological Study of Medicinal Plants (Unit V)", co: "CO1", pages: "6–7" },
                { no: "2", name: "Organoleptic & Powder Microscopy: Tulsi & Ashwagandha", co: "CO2", pages: "8–9" },
                { no: "3", name: "Organoleptic & Powder Microscopy: Amla & Arjuna", co: "CO2", pages: "10–11" },
                { no: "4", name: "Organoleptic & Powder Microscopy: Turmeric & Psyllium Husk", co: "CO2", pages: "12–13" },
                { no: "5", name: "Organoleptic & Powder Microscopy: Brahmi & Fenugreek", co: "CO2", pages: "14–15" },
                { no: "6", name: "Determination of Moisture Content (LOD Method)", co: "CO4", pages: "16–17" },
                { no: "7", name: "Determination of Swelling Index & Foaming Index", co: "CO4", pages: "18–19" },
                { no: "8", name: "Stomatal Number & Stomatal Index of Leaf", co: "CO3", pages: "20–21" },
                { no: "9", name: "Vein-Islet & Vein-Termination Number of Leaf", co: "CO3", pages: "22–23" },
                { no: "10", name: "Total Ash, Acid-Insoluble Ash & Extractive Values", co: "CO4", pages: "24–25" },
                { no: "11", name: "Determination of Foreign Organic Matter", co: "CO4", pages: "26–27" },
                { no: "12", name: "Eyepiece Micrometry: Ca-Oxalate Crystals & Phloem Fibres", co: "CO3", pages: "28–29" },
                { no: "13", name: "% Purity Using Lycopodium Spore Method (94,000/mg)", co: "CO3", pages: "30–31" },
                { no: "14", name: "Herbarium Voucher Specimen & Medicinal Garden Visit", co: "CO5", pages: "32–33" },
            ]}
            previews={[
                {
                    src: "/images/bp110p-preview/bp110p-pharmacognosy-practical-file-cover.webp",
                    alt: "BP110P Pharmacognosy Practical File PDF cover page for B.Pharm Semester 1",
                    title: "Cover Page & Lab Manual Overview",
                    caption: "36-page full A4 handwritten-style manual aligned with PCI 2026 NEP-2020.",
                },
                {
                    src: "/images/bp110p-preview/bp110p-morphology-leaf-tissue-cross-section-diagram.webp",
                    alt: "BP110P leaf tissue cross-section anatomy diagram showing cuticle, palisade, spongy mesophyll, and stomata",
                    title: "Morphology & Leaf Anatomy (Exp 1)",
                    caption: "Labeled leaf cross-section (CC BY-SA 3.0) with macroscopic order, organ table & clove nail-press test.",
                },
                {
                    src: "/images/bp110p-preview/bp110p-tulsi-ashwagandha-powder-microscopy-preview.webp",
                    alt: "Authentic Tulsi Ocimum tenuiflorum and Ashwagandha Withania somnifera botanical photos for BP110P powder microscopy",
                    title: "Tulsi & Ashwagandha Microscopy (Exp 2)",
                    caption: "Real botanical references paired with chloral hydrate clearing, phloroglucinol + HCl, and iodine stains.",
                },
                {
                    src: "/images/bp110p-preview/bp110p-turmeric-curcuma-longa-botanical-plate-preview.webp",
                    alt: "Curcuma longa turmeric botanical plate from Kohlers Medizinal-Pflanzen in BP110P pharmacognosy practical PDF",
                    title: "Turmeric Botanical Plate & Stains (Exp 4)",
                    caption: "Public-domain Köhler botanical illustration with curcumin, metanil yellow & ruthenium red diagnostic table.",
                },
                {
                    src: "/images/bp110p-preview/bp110p-stomatal-number-stomatal-index-formula-preview.webp",
                    alt: "Four diagnostic stomata types paracytic diacytic anisocytic anomocytic with stomatal index formula in BP110P PDF",
                    title: "Stomatal Index & 4 Stomata Types (Exp 8)",
                    caption: "Crisp diagram of Paracytic, Diacytic, Anisocytic & Anomocytic stomata plus SI = [S/(E+S)]×100 worked example.",
                },
                {
                    src: "/images/bp110p-preview/bp110p-eyepiece-micrometry-calibration-diagram-preview.webp",
                    alt: "Stage and eyepiece micrometer calibration diagram for measuring Ca-oxalate crystals and phloem fibres in BP110P",
                    title: "Eyepiece Micrometry Calibration (Exp 12)",
                    caption: "Visual guide superimposing stage (10 µm/div) and eyepiece scales with worked calibration factor math.",
                },
            ]}
            faqs={[
                {
                    q: "Is the BP110P Pharmacognosy Practical File PDF free to download?",
                    a: "Yes. The full 36-page BP110P Introduction to Pharmacognosy (Practical) PDF is 100% free to download directly from PharmaCode or preview on Google Drive without login or payment.",
                },
                {
                    q: "What is the Stomatal Index formula used in BP110P?",
                    a: "Stomatal Index (SI) = [S ÷ (E + S)] × 100, where S is the number of stomata and E is the number of epidermal cells in a calibrated 1 mm² leaf field.",
                },
                {
                    q: "Why is 94,000 used in the Lycopodium spore method?",
                    a: "Lycopodium clavatum spores are uniform in size and weight: 1 mg of pure Lycopodium powder consistently contains 94,000 spores, making quantitative purity ratios reliable.",
                },
                {
                    q: "Which stains are essential for BP110P powder microscopy?",
                    a: "Phloroglucinol + Conc. HCl turns lignified cells pink/red, dilute iodine turns starch blue-black, ruthenium red stains mucilage pink, and Sudan III/IV stains fixed oils orange-red.",
                },
            ]}
            references={[
                "Evans, W.C., Trease and Evans Pharmacognosy, 16th ed., W.B. Saunders & Co.",
                "Tyler, V.E., Brady, L.R., and Robbers, J.E., Pharmacognosy, 9th ed., Lea & Febiger.",
                "Wallis, T.E., Textbook of Pharmacognosy, J. & A. Churchill Ltd.",
            ]}
            seoDescription={SEO_DESC}
            keywords={[
                "BP110P pharmacognosy practical PDF",
                "B.Pharm 1st sem pharmacognosy practical file",
                "stomatal index formula",
                "lycopodium spore method",
                "PCI NEP 2020 BP110P",
            ]}
            aboutTopics={[
                "BP110P Introduction to Pharmacognosy Practical",
                "Crude Drug Powder Microscopy",
                "Quantitative Leaf Microscopy",
                "PCI NEP 2020 B.Pharm Semester 1",
            ]}
            citations={["https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf"]}
        />
    );
}
