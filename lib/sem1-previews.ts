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
                topic: "Unit I Roadmap and Chapter Overview",
                imageUrl: "/notes-preview/sem-1/bp101t/bp101t-unit-i-roadmap-and-chapter-overview-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 7,
                label: "Page 2",
                topic: "Applications of Python in Pharmacy and Healthcare",
                imageUrl: "/notes-preview/sem-1/bp101t/bp101t-applications-of-python-in-pharmacy-and-healthcare-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 11,
                label: "Page 3",
                topic: "Python IDE Setup and Installation Guide",
                imageUrl: "/notes-preview/sem-1/bp101t/bp101t-python-ide-setup-and-installation-guide-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 33,
                label: "Page 4",
                topic: "NumPy, Pandas and Matplotlib Libraries in Pharmacy",
                imageUrl: "/notes-preview/sem-1/bp101t/bp101t-numpy-pandas-and-matplotlib-libraries-in-pharmacy-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 36,
                label: "Page 5",
                topic: "Key Python Concepts and Exam Revision Summary",
                imageUrl: "/notes-preview/sem-1/bp101t/bp101t-key-python-concepts-and-exam-revision-summary-bpharm-sem-1-notes.webp",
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
                topic: "Unit I Syllabus and Profession of Pharmacy",
                imageUrl: "/notes-preview/sem-1/bp102t/bp102t-unit-i-syllabus-and-profession-of-pharmacy-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 11,
                label: "Page 2",
                topic: "History and Development of Pharmacy Organisations",
                imageUrl: "/notes-preview/sem-1/bp102t/bp102t-history-and-development-of-pharmacy-organisations-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 25,
                label: "Page 3",
                topic: "Prescription Parts, Dose and Route Handling",
                imageUrl: "/notes-preview/sem-1/bp102t/bp102t-prescription-parts-dose-and-route-handling-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 28,
                label: "Page 4",
                topic: "Latin Terminology and Abbreviations in Prescriptions",
                imageUrl: "/notes-preview/sem-1/bp102t/bp102t-latin-terminology-and-abbreviations-in-prescriptions-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 34,
                label: "Page 5",
                topic: "Standard Pharmacy Abbreviations Quick Table",
                imageUrl: "/notes-preview/sem-1/bp102t/bp102t-standard-pharmacy-abbreviations-quick-table-bpharm-sem-1-notes.webp",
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
                topic: "Scope of Healthcare Psychology and Psychotherapy",
                imageUrl: "/notes-preview/sem-1/bp103t/bp103t-scope-of-healthcare-psychology-and-psychotherapy-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 16,
                label: "Page 2",
                topic: "Piaget Cognitive Development Stages and Age Chart",
                imageUrl: "/notes-preview/sem-1/bp103t/bp103t-piaget-cognitive-development-stages-and-age-chart-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 31,
                label: "Page 3",
                topic: "Theories of Emotion (James-Lange and Cannon-Bard)",
                imageUrl: "/notes-preview/sem-1/bp103t/bp103t-theories-of-emotion-james-lange-and-cannon-bard-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 34,
                label: "Page 4",
                topic: "Motivation Theories: Maslow Hierarchy and Self-Determination",
                imageUrl: "/notes-preview/sem-1/bp103t/bp103t-motivation-theories-maslow-hierarchy-and-self-determinatio-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 38,
                label: "Page 5",
                topic: "Exam Summary and Key Psychology Terms",
                imageUrl: "/notes-preview/sem-1/bp103t/bp103t-exam-summary-and-key-psychology-terms-bpharm-sem-1-notes.webp",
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
                imageUrl: "/notes-preview/sem-1/bp104t/bp104t-levels-of-structural-organization-chemical-to-organismal-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 15,
                label: "Page 2",
                topic: "Plasma Membrane: Fluid Mosaic Model Diagram and Table",
                imageUrl: "/notes-preview/sem-1/bp104t/bp104t-plasma-membrane-fluid-mosaic-model-diagram-and-table-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 21,
                label: "Page 3",
                topic: "Cell Junctions Types, Structure and Functions",
                imageUrl: "/notes-preview/sem-1/bp104t/bp104t-cell-junctions-types-structure-and-functions-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 27,
                label: "Page 4",
                topic: "Epithelial and Connective Tissue Classification",
                imageUrl: "/notes-preview/sem-1/bp104t/bp104t-epithelial-and-connective-tissue-classification-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 39,
                label: "Page 5",
                topic: "Unit I Practice MCQs and Answer Key",
                imageUrl: "/notes-preview/sem-1/bp104t/bp104t-unit-i-practice-mcqs-and-answer-key-bpharm-sem-1-notes.webp",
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
                topic: "Pharmacognosy Key Numbers, Terms and Study Plan",
                imageUrl: "/notes-preview/sem-1/bp105t/bp105t-pharmacognosy-key-numbers-terms-and-study-plan-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 8,
                label: "Page 2",
                topic: "History, Development Through the Ages and Scope",
                imageUrl: "/notes-preview/sem-1/bp105t/bp105t-history-development-through-the-ages-and-scope-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 14,
                label: "Page 3",
                topic: "Sources of Crude Drugs (Plants, Animals and Minerals)",
                imageUrl: "/notes-preview/sem-1/bp105t/bp105t-sources-of-crude-drugs-plants-animals-and-minerals-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 17,
                label: "Page 4",
                topic: "Alphabetical, Morphological and Chemical Classification",
                imageUrl: "/notes-preview/sem-1/bp105t/bp105t-alphabetical-morphological-and-chemical-classification-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 27,
                label: "Page 5",
                topic: "Traditional Systems of Medicine Comparison Table",
                imageUrl: "/notes-preview/sem-1/bp105t/bp105t-traditional-systems-of-medicine-comparison-table-bpharm-sem-1-notes.webp",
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
                topic: "Errors in Pharmaceutical Analysis and Classification",
                imageUrl: "/notes-preview/sem-1/bp106t/bp106t-errors-in-pharmaceutical-analysis-and-classification-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 2,
                pdfPageNumber: 37,
                label: "Page 2",
                topic: "Sources of Impurities in Pharmaceutical Substances",
                imageUrl: "/notes-preview/sem-1/bp106t/bp106t-sources-of-impurities-in-pharmaceutical-substances-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 3,
                pdfPageNumber: 40,
                label: "Page 3",
                topic: "Principle of Limit Test and Nessler Cylinders Diagram",
                imageUrl: "/notes-preview/sem-1/bp106t/bp106t-principle-of-limit-test-and-nessler-cylinders-diagram-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 4,
                pdfPageNumber: 51,
                label: "Page 4",
                topic: "Limit Test for Heavy Metals and Arsenic (Gutzeit)",
                imageUrl: "/notes-preview/sem-1/bp106t/bp106t-limit-test-for-heavy-metals-and-arsenic-gutzeit-bpharm-sem-1-notes.webp",
            },
            {
                pageNumber: 5,
                pdfPageNumber: 56,
                label: "Page 5",
                topic: "Acid-Base Fundamentals and Volumetric Calculations",
                imageUrl: "/notes-preview/sem-1/bp106t/bp106t-acid-base-fundamentals-and-volumetric-calculations-bpharm-sem-1-notes.webp",
            },
        ],
    },
};
