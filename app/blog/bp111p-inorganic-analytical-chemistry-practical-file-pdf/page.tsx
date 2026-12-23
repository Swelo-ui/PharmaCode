import type { Metadata } from "next";
import { PracticalManualPage } from "@/components/PracticalManualPage";
import { absUrl, buildSocialMetadata } from "@/lib/site";

const PAGE_PATH = "/blog/bp111p-inorganic-analytical-chemistry-practical-file-pdf/";
const SEO_DESC =
    "Free download: 40-page BP111P Pharmaceutical Inorganic & Analytical Chemistry Practical File PDF (B.Pharm Sem 1, PCI 2026). All 5 limit tests, preparations, purity tests & volumetric assays.";

export const metadata: Metadata = {
    title: "BP111P Inorganic & Analytical Chemistry Practical PDF Free",
    description: SEO_DESC,
    alternates: { canonical: absUrl(PAGE_PATH) },
    keywords: [
        "BP111P practical file pdf free download",
        "inorganic chemistry practical file B.Pharm 1st sem pdf",
        "limit test for chloride sulphate iron lead arsenic IP pdf",
        "potash alum ferrous sulphate preparation practical",
        "swelling power of bentonite IP practical",
        "assay of ammonium chloride ferrous sulphate copper sulphate",
        "calcium gluconate EDTA assay complexometry",
        "BP111P viva questions and answers",
    ],
    ...buildSocialMetadata({
        title: "BP111P Inorganic & Analytical Chemistry Practical File PDF — Free (40 Pages)",
        description: SEO_DESC,
        path: PAGE_PATH,
        imagePath: "/images/bp111p-preview/bp111p-inorganic-analytical-chemistry-practical-cover.webp",
        imageAlt: "BP111P Pharmaceutical Inorganic and Analytical Chemistry Practical File PDF Cover — PharmaCode",
        type: "article",
    }),
};

export default function Bp111pPage() {
    return (
        <PracticalManualPage
            code="BP111P"
            subjectTitle="Pharmaceutical Inorganic and Analytical Chemistry"
            h1="BP111P Inorganic & Analytical Chemistry Practical File PDF — Free Download"
            pagePath={PAGE_PATH}
            syllabusPath="/syllabus/semester-1/bp111p-pharmaceutical-inorganic-and-analytical-chemistry-practical/"
            apiPdfId="pdf-bp111p-practical"
            driveFileId="17Y1CzvriiZUtIptXaPVXTqpGglzH5ljg"
            fileSize="4.27 MB"
            pages={40}
            hours={45}
            experimentLabel="16 Official"
            heroSummary="Download the complete 40-page A4 handwritten-style Pharmaceutical Inorganic and Analytical Chemistry (Practical) — BP111P lab manual for B.Pharm Semester 1. Covers all 5 IP limit tests (Cl⁻, SO₄²⁻, Fe, Pb, As), 4 inorganic preparations, 3 purity tests, and volumetric assays with exact equivalence factors."
            quickAnswerHeading="What is inside the BP111P Inorganic & Analytical Chemistry Practical PDF?"
            quickAnswerBody="The BP111P Practical File PDF is a 40-page, print-ready A4 laboratory manual following the PCI B.Pharm 2026 NEP-2020 syllabus (1 credit, 45 hours, 50 marks). It includes all 5 IP limit tests, 4 inorganic preparations, 3 purity evaluations (bentonite, ANC, KI), 4 detailed assays with equivalence factors, and a one-page viva cheat sheet."
            tableHeading="Which experiments are included in BP111P Practical File?"
            tableLead="All 16 practicals across the four official PCI sections are laid out in 2-page spreads—principle, reaction equation, and flow diagram on the left; steps, observations, safety notes, and viva Q&As on the right."
            experiments={[
                { no: "1", name: "Limit Test for Chloride (IP) — AgNO₃ & Dil. HNO₃", co: "CO1", pages: "6–7" },
                { no: "2", name: "Limit Test for Sulphate (IP) — BaSO₄ Reagent", co: "CO1", pages: "8–9" },
                { no: "3", name: "Limit Test for Iron (IP) — Thioglycolic Acid", co: "CO1", pages: "10–11" },
                { no: "4", name: "Limit Test for Lead (IP) — Dithizone Extraction", co: "CO1", pages: "12–13" },
                { no: "5", name: "Limit Test for Arsenic (IP) — Gutzeit Apparatus", co: "CO1", pages: "14–15" },
                { no: "6", name: "Preparation of Aluminium Hydroxide Gel", co: "CO2", pages: "16–17" },
                { no: "7", name: "Preparation of Potash Alum Crystals", co: "CO2", pages: "18–19" },
                { no: "8", name: "Preparation of Ferrous Sulphate (Green Vitriol)", co: "CO2", pages: "20–21" },
                { no: "9", name: "Preparation of Magnesium Sulphate (Epsom Salt)", co: "CO2", pages: "22–23" },
                { no: "10", name: "Swelling Power of Bentonite (IP — ≥24 mL)", co: "CO3", pages: "24–25" },
                { no: "11", name: "Acid Neutralizing Capacity (ANC) of Al(OH)₃ Gel", co: "CO3", pages: "26–27" },
                { no: "12", name: "Purity Test: KIO₃ & Free I₂ in Potassium Iodide", co: "CO3", pages: "28–29" },
                { no: "13", name: "Assay of Ammonium Chloride (Formol Acid-Base)", co: "CO4", pages: "30–31" },
                { no: "14", name: "Assay of Ferrous Sulphate (Cerimetry — Ferroin)", co: "CO4", pages: "32–33" },
                { no: "15", name: "Assay of Copper Sulphate (Iodometry — Na₂S₂O₃)", co: "CO4", pages: "34–35" },
                { no: "16", name: "Assay of Calcium Gluconate (0.05 M EDTA)", co: "CO4", pages: "36–37" },
            ]}
            previews={[
                {
                    src: "/images/bp111p-preview/bp111p-inorganic-analytical-chemistry-practical-cover.webp",
                    alt: "BP111P Pharmaceutical Inorganic and Analytical Chemistry Practical File PDF cover page",
                    title: "Cover Page & Lab Manual Overview",
                    caption: "40-page full A4 handwritten-style manual aligned with PCI 2026 NEP-2020.",
                },
                {
                    src: "/images/bp111p-preview/bp111p-inorganic-chemistry-practical-index-16-experiments.webp",
                    alt: "BP111P practical index listing all 16 official PCI limit tests, preparations and assays",
                    title: "Master Index — All 16 Experiments",
                    caption: "Clickable index covering limit tests, inorganic preparations, purity tests & assays.",
                },
                {
                    src: "/images/bp111p-preview/bp111p-limit-test-for-chloride-ip-procedure-preview.webp",
                    alt: "IP limit test for chloride reaction, flow diagram and procedure in BP111P practical PDF",
                    title: "Limit Test for Chloride (Exp 1)",
                    caption: "Clear AgNO₃/HNO₃ reaction, Nessler cylinder workflow, pass rule & viva Q&As.",
                },
                {
                    src: "/images/bp111p-preview/bp111p-inorganic-chemistry-viva-cheat-sheet-preview.webp",
                    alt: "One-page BP111P viva cheat sheet covering limit tests, reagents and equivalence factors",
                    title: "One-Page Viva Cheat Sheet",
                    caption: "All 5 limit tests, equivalence factors, indicator colours & common salt names.",
                },
            ]}
            faqs={[
                {
                    q: "Is the BP111P Inorganic & Analytical Chemistry Practical PDF free?",
                    a: "Yes. The complete 40-page BP111P lab manual is 100% free to download directly on PharmaCode or preview on Google Drive without login or payment.",
                },
                {
                    q: "Why is lead acetate cotton wool used in the Arsenic limit test?",
                    a: "In the Gutzeit apparatus, lead acetate wool traps interfering hydrogen sulphide (H₂S) gas so it cannot turn the HgCl₂ paper black falsely; only arsine gas (AsH₃) reaches the paper.",
                },
                {
                    q: "What is the IP limit for swelling power of bentonite?",
                    a: "When 2.0 g of pharmaceutical bentonite is sprinkled slowly over 100 mL distilled water and allowed to stand undisturbed for 24 hours, the apparent gel volume must be at least 24 mL.",
                },
                {
                    q: "Why is starch indicator added near the endpoint in iodometry?",
                    a: "Adding starch at the start when iodine concentration is high creates an irreversible starch-iodine complex, leading to a fuzzy and inaccurate titration endpoint.",
                },
            ]}
            references={[
                "Bentley, R. and Driver, J., Bentley and Driver's Textbook of Pharmaceutical Chemistry, Oxford University Press.",
                "Vogel, A.I., Vogel's Textbook of Quantitative Chemical Analysis, Pearson Education.",
                "Beckett, A.H. and Stenlake, J.B., Practical Pharmaceutical Chemistry, Part I & II.",
                "Indian Pharmacopoeia Commission (IPC), Indian Pharmacopoeia, Ghaziabad, India.",
            ]}
            seoDescription={SEO_DESC}
            keywords={[
                "BP111P practical file PDF",
                "limit test for chloride sulphate iron lead arsenic IP",
                "inorganic chemistry practical manual B.Pharm",
                "assay of ferrous sulphate cerimetry",
                "calcium gluconate EDTA assay",
            ]}
            aboutTopics={[
                "BP111P Pharmaceutical Inorganic and Analytical Chemistry",
                "IP Limit Tests",
                "Volumetric Assays",
                "PCI NEP 2020 B.Pharm Semester 1",
            ]}
            citations={["https://pci.gov.in/documents/1455/B.Pharm_Syllabus_2026-_NEP2020_compressed.pdf"]}
        />
    );
}
