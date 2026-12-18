export interface Sem1PreviewPage {
    pageNumber: number;
    pdfPageNumber: number;
    label: string;
    topic: string;
    imageUrl: string;
}

export interface Sem1SubjectPreview {
    subjectCode: string;
    unitLabel: string;
    unitTitle: string;
    totalUnitPages: number;
    totalSubjectPages: number;
    pages: Sem1PreviewPage[];
}

export const SEM1_PREVIEWS: Record<string, Sem1SubjectPreview> = {
    BP101T: {
        subjectCode: "BP101T",
        unitLabel: "Unit I",
        unitTitle: "Introduction to Python Programming",
        totalUnitPages: 40,
        totalSubjectPages: 251,
        pages: [
            {
                pageNumber: 1,
                pdfPageNumber: 4,
                label: "Page 1",
                topic: "Unit I Roadmap & Chapter Overview",
                imageUrl: "/notes-preview/sem-1/bp101t/page-1.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 7,
                label: "Page 2",
                topic: "Applications of Python in Pharmacy & Healthcare",
                imageUrl: "/notes-preview/sem-1/bp101t/page-2.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 11,
                label: "Page 3",
                topic: "Python IDE Setup & Installation Guide",
                imageUrl: "/notes-preview/sem-1/bp101t/page-3.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 33,
                label: "Page 4",
                topic: "NumPy, Pandas & Matplotlib Libraries in Pharmacy",
                imageUrl: "/notes-preview/sem-1/bp101t/page-4.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 36,
                label: "Page 5",
                topic: "Key Python Concepts & Exam Revision Summary",
                imageUrl: "/notes-preview/sem-1/bp101t/page-5.webp",
            },
        ],
    },
    BP102T: {
        subjectCode: "BP102T",
        unitLabel: "Unit I",
        unitTitle: "Introduction to the Profession of Pharmacy",
        totalUnitPages: 36,
        totalSubjectPages: 185,
        pages: [
            {
                pageNumber: 1,
                pdfPageNumber: 4,
                label: "Page 1",
                topic: "Unit I Syllabus & Profession of Pharmacy Overview",
                imageUrl: "/notes-preview/sem-1/bp102t/page-1.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 11,
                label: "Page 2",
                topic: "History & Development of Pharmacy Organisations",
                imageUrl: "/notes-preview/sem-1/bp102t/page-2.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 25,
                label: "Page 3",
                topic: "Prescription Parts, Dose & Route Handling",
                imageUrl: "/notes-preview/sem-1/bp102t/page-3.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 28,
                label: "Page 4",
                topic: "Latin Terminology & Abbreviations in Prescriptions",
                imageUrl: "/notes-preview/sem-1/bp102t/page-4.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 34,
                label: "Page 5",
                topic: "Standard Pharmacy Abbreviations & Quick Table",
                imageUrl: "/notes-preview/sem-1/bp102t/page-5.webp",
            },
        ],
    },
    BP103T: {
        subjectCode: "BP103T",
        unitLabel: "Unit I",
        unitTitle: "Foundations of Healthcare Psychology",
        totalUnitPages: 41,
        totalSubjectPages: 165,
        pages: [
            {
                pageNumber: 1,
                pdfPageNumber: 13,
                label: "Page 1",
                topic: "Scope of Healthcare Psychology & Psychotherapy",
                imageUrl: "/notes-preview/sem-1/bp103t/page-1.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 16,
                label: "Page 2",
                topic: "Piaget Cognitive Development Stages & Age Chart",
                imageUrl: "/notes-preview/sem-1/bp103t/page-2.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 31,
                label: "Page 3",
                topic: "Theories of Emotion (James-Lange & Cannon-Bard)",
                imageUrl: "/notes-preview/sem-1/bp103t/page-3.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 34,
                label: "Page 4",
                topic: "Motivation Theories: Maslow Hierarchy & Self-Determination",
                imageUrl: "/notes-preview/sem-1/bp103t/page-4.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 38,
                label: "Page 5",
                topic: "High-Yield Exam Summary & Key Terms",
                imageUrl: "/notes-preview/sem-1/bp103t/page-5.webp",
            },
        ],
    },
    BP104T: {
        subjectCode: "BP104T",
        unitLabel: "Unit I",
        unitTitle: "Introduction to Human Body & Cellular Organization",
        totalUnitPages: 42,
        totalSubjectPages: 210,
        pages: [
            {
                pageNumber: 1,
                pdfPageNumber: 8,
                label: "Page 1",
                topic: "Levels of Structural Organization (Chemical to Organismal)",
                imageUrl: "/notes-preview/sem-1/bp104t/page-1.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 15,
                label: "Page 2",
                topic: "Plasma Membrane – Fluid Mosaic Model Diagram & Table",
                imageUrl: "/notes-preview/sem-1/bp104t/page-2.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 21,
                label: "Page 3",
                topic: "Cell Junctions Types, Structure & Functions",
                imageUrl: "/notes-preview/sem-1/bp104t/page-3.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 27,
                label: "Page 4",
                topic: "Epithelial & Connective Tissue Classification",
                imageUrl: "/notes-preview/sem-1/bp104t/page-4.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 39,
                label: "Page 5",
                topic: "Unit I Practice MCQs & Answer Key",
                imageUrl: "/notes-preview/sem-1/bp104t/page-5.webp",
            },
        ],
    },
    BP105T: {
        subjectCode: "BP105T",
        unitLabel: "Unit I",
        unitTitle: "Introduction & Scope of Pharmacognosy",
        totalUnitPages: 33,
        totalSubjectPages: 175,
        pages: [
            {
                pageNumber: 1,
                pdfPageNumber: 5,
                label: "Page 1",
                topic: "Pharmacognosy Key Numbers, Terms & Study Plan",
                imageUrl: "/notes-preview/sem-1/bp105t/page-1.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 8,
                label: "Page 2",
                topic: "History, Development Through the Ages & Scope",
                imageUrl: "/notes-preview/sem-1/bp105t/page-2.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 14,
                label: "Page 3",
                topic: "Sources of Crude Drugs (Plants, Animals & Minerals)",
                imageUrl: "/notes-preview/sem-1/bp105t/page-3.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 17,
                label: "Page 4",
                topic: "Alphabetical, Morphological & Chemical Classification",
                imageUrl: "/notes-preview/sem-1/bp105t/page-4.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 27,
                label: "Page 5",
                topic: "Traditional Systems of Medicine Comparison Table",
                imageUrl: "/notes-preview/sem-1/bp105t/page-5.webp",
            },
        ],
    },
    BP106T: {
        subjectCode: "BP106T",
        unitLabel: "Unit I",
        unitTitle: "Impurities, Limit Tests & Acid-Base Fundamentals",
        totalUnitPages: 61,
        totalSubjectPages: 195,
        pages: [
            {
                pageNumber: 1,
                pdfPageNumber: 26,
                label: "Page 1",
                topic: "Errors in Pharmaceutical Analysis & Classification",
                imageUrl: "/notes-preview/sem-1/bp106t/page-1.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 37,
                label: "Page 2",
                topic: "Sources of Impurities in Pharmaceutical Substances",
                imageUrl: "/notes-preview/sem-1/bp106t/page-2.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 40,
                label: "Page 3",
                topic: "Principle of Limit Test & Nessler Cylinders Diagram",
                imageUrl: "/notes-preview/sem-1/bp106t/page-3.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 51,
                label: "Page 4",
                topic: "Limit Test for Heavy Metals & Arsenic (Gutzeit)",
                imageUrl: "/notes-preview/sem-1/bp106t/page-4.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 56,
                label: "Page 5",
                topic: "Acid-Base Fundamentals & Volumetric Calculations",
                imageUrl: "/notes-preview/sem-1/bp106t/page-5.webp",
            },
        ],
    },
};
