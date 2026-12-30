// lib/affiliate-books.ts
// Single source of truth for recommended pharmacy textbooks, lab essentials & Amazon affiliate links.
// Store ID: pharmacode-21
// Course codes strictly aligned with PCI NEP 2020 syllabus in lib/syllabus.ts (Semesters 1–8).
// Compliance: Do not hardcode prices. Always render affiliate disclosure & rel="sponsored noopener noreferrer".

export type BookCategory =
    | "general-pharmacy"
    | "python"
    | "hap"
    | "biochemistry"
    | "pharmacognosy"
    | "chemistry"
    | "microbiology"
    | "pharmacology"
    | "biopharmaceutics"
    | "spectroscopy"
    | "jurisprudence"
    | "lab-essentials"
    | "gpat";

export interface AffiliateBook {
    id: string;
    title: string;
    author: string;
    editionNote: string;
    badge: string;
    url: string;
    categories: BookCategory[];
    subjectCodes: string[];
}

export const AFFILIATE_BOOKS: readonly AffiliateBook[] = [
    // ── Semester 1 & Core Pharmaceutics ─────────────────────────
    {
        id: "let-us-python",
        title: "Let Us Python (8th Edition)",
        author: "Yashavant Kanetkar & Aditya Kanetkar",
        editionNote: "Beginner-friendly Python textbook ideal for BP101T & pharmacy coding.",
        badge: "BP101T",
        url: "https://link.amazon/B05FQk0dt",
        categories: ["python"],
        subjectCodes: ["BP101T", "BP201T", "BP301T"],
    },
    {
        id: "cooper-gunn-dispensing",
        title: "Cooper & Gunn's Dispensing for Pharmaceutical Students",
        author: "S.J. Carter (CBS Publishers)",
        editionNote: "Standard B.Pharm reference for General Pharmacy & dispensing practicals.",
        badge: "BP102T",
        url: "https://link.amazon/B0aVmZYui",
        categories: ["general-pharmacy"],
        subjectCodes: ["BP102T", "BP107P"],
    },
    {
        id: "aultons-pharmaceutics",
        title: "Aulton's Pharmaceutics: The Design and Manufacture of Medicines",
        author: "M.E. Aulton & K.M.G. Taylor",
        editionNote: "Core textbook for dosage forms, preformulation & pharmaceutics.",
        badge: "Pharmaceutics",
        url: "https://link.amazon/B03BJemji",
        categories: ["general-pharmacy", "gpat"],
        subjectCodes: [
            "BP102T",
            "BP107P",
            "BP206T",
            "BP211P",
            "BP306T",
            "BP307T",
            "BP311P",
            "BP504T",
            "BP509P",
            "BP805T",
            "BP808P",
        ],
    },
    {
        id: "lachman-lieberman-industrial",
        title: "Lachman & Lieberman's The Theory and Practice of Industrial Pharmacy",
        author: "L. Lachman, H.A. Lieberman & J.L. Kanig",
        editionNote: "Essential for Industrial Pharmacy, dosage forms, NDDS & GPAT.",
        badge: "Industrial Pharmacy",
        url: "https://link.amazon/B0bJ4sN9j",
        categories: ["general-pharmacy", "gpat"],
        subjectCodes: [
            "BP102T",
            "BP306T",
            "BP307T",
            "BP504T",
            "BP509P",
            "BP803T",
            "BP805T",
            "BP808P",
        ],
    },
    {
        id: "martins-physical-pharmacy",
        title: "Martin's Physical Pharmacy and Pharmaceutical Sciences (8th Ed.)",
        author: "Patrick J. Sinko",
        editionNote: "Gold-standard textbook for Physical Pharmaceutics & solubility concepts.",
        badge: "BP206T",
        url: "https://link.amazon/B03RomRYO",
        categories: ["general-pharmacy", "gpat"],
        subjectCodes: ["BP206T", "BP211P", "BP306T", "BP602T"],
    },

    // ── Anatomy, Physiology & Biochemistry ──────────────────────
    {
        id: "tortora-anatomy-physiology",
        title: "Tortora's Principles of Anatomy and Physiology",
        author: "G.J. Tortora & B.H. Derrickson",
        editionNote: "Illustrated standard text for HAP-I, HAP-II & pathophysiology.",
        badge: "HAP I & II",
        url: "https://link.amazon/B0894Rxme",
        categories: ["hap"],
        subjectCodes: ["BP104T", "BP109P", "BP203T", "BP208P"],
    },
    {
        id: "ross-wilson-anatomy",
        title: "Ross & Wilson Anatomy and Physiology in Health and Illness",
        author: "A. Waugh & A. Grant",
        editionNote: "Student-friendly concise text for fast revision & university exams.",
        badge: "HAP I & II",
        url: "https://link.amazon/B0bjPHCme",
        categories: ["hap"],
        subjectCodes: ["BP104T", "BP109P", "BP203T", "BP208P"],
    },
    {
        id: "satyanarayana-biochemistry",
        title: "Biochemistry (6th Edition) + Review & Assessment Set",
        author: "U. Satyanarayana & U. Chakrapani (Elsevier)",
        editionNote: "Top choice for B.Pharm Biochemistry with MCQs & viva questions.",
        badge: "BP202T",
        url: "https://link.amazon/B06Gqc3Wl",
        categories: ["biochemistry", "gpat"],
        subjectCodes: ["BP202T", "BP207P", "BP403T"],
    },

    // ── Pharmacognosy ───────────────────────────────────────────
    {
        id: "kokate-pharmacognosy",
        title: "Pharmacognosy (58th Edition)",
        author: "C.K. Kokate, A.P. Purohit & S.B. Gokhale (Nirali Prakashan)",
        editionNote: "Essential B.Pharm textbook covering crude drugs, phytochemicals & GPAT.",
        badge: "Pharmacognosy",
        url: "https://link.amazon/B07guKLEX",
        categories: ["pharmacognosy", "gpat"],
        subjectCodes: [
            "BP105T",
            "BP110P",
            "BP205T",
            "BP210P",
            "BP401T",
            "BP406P",
            "BP502T",
            "BP508P",
            "BP601T",
        ],
    },

    // ── Chemistry, Analysis & Spectroscopy ──────────────────────
    {
        id: "vogels-quantitative-analysis",
        title: "Vogel's Textbook of Quantitative Chemical Analysis",
        author: "J. Mendham et al.",
        editionNote: "Gold-standard reference for titrations, limit tests & analytical chemistry.",
        badge: "Analysis",
        url: "https://link.amazon/B01ObxxGo",
        categories: ["chemistry", "spectroscopy", "gpat"],
        subjectCodes: [
            "BP106T",
            "BP111P",
            "BP505T",
            "BP605T",
            "BP609P",
            "BP704T",
            "BP709P",
        ],
    },
    {
        id: "pharmaceutical-inorganic-vol1",
        title: "Pharmaceutical Chemistry — Inorganic (Vol. 1)",
        author: "Standard Reference Edition",
        editionNote: "Covers pharmaceutical inorganic compounds, buffers, limit tests & assays.",
        badge: "BP106T",
        url: "https://link.amazon/B0cQ92IWx",
        categories: ["chemistry"],
        subjectCodes: ["BP106T", "BP111P"],
    },
    {
        id: "morrison-boyd-organic",
        title: "Organic Chemistry (7th Edition)",
        author: "R.T. Morrison, R.N. Boyd & S.K. Bhattacharjee (Pearson)",
        editionNote: "Classic textbook for reaction mechanisms, stereochemistry & heterocycles.",
        badge: "Organic Chem",
        url: "https://link.amazon/B01NGNbBZ",
        categories: ["chemistry", "gpat"],
        subjectCodes: ["BP204T", "BP209P", "BP305T", "BP310P"],
    },
    {
        id: "foyes-medicinal-chemistry",
        title: "Foye's Principles of Medicinal Chemistry (9th Edition)",
        author: "M.W. Harrold (LWW)",
        editionNote: "Premier textbook for SAR, drug design & medicinal chemistry.",
        badge: "Med Chem",
        url: "https://link.amazon/B0dPet3RW",
        categories: ["chemistry", "gpat"],
        subjectCodes: ["BP402T", "BP407P", "BP501T", "BP507P"],
    },
    {
        id: "pavia-spectroscopy",
        title: "Introduction to Spectroscopy",
        author: "Donald L. Pavia (Cengage)",
        editionNote: "Best textbook for UV-Vis, IR, NMR & Mass spectroscopy numericals.",
        badge: "Spectroscopy",
        url: "https://link.amazon/B00GfHOuK",
        categories: ["spectroscopy", "chemistry", "gpat"],
        subjectCodes: ["BP505T", "BP605T", "BP609P", "BP704T", "BP709P"],
    },

    // ── Microbiology & Biotechnology ────────────────────────────
    {
        id: "pelczar-microbiology",
        title: "Microbiology (7th Edition)",
        author: "M.J. Pelczar, E.C.S. Chan & N.R. Krieg",
        editionNote: "Comprehensive reference for Pharmaceutical Microbiology & sterilization.",
        badge: "BP308T",
        url: "https://link.amazon/B0e66haRX",
        categories: ["microbiology"],
        subjectCodes: ["BP308T", "BP403T", "BP408P"],
    },

    // ── Pharmacology & Clinical Pharmacy ────────────────────────
    {
        id: "kd-tripathi-pharmacology",
        title: "K.D. Tripathi's Essentials of Medical Pharmacology",
        author: "K.D. Tripathi",
        editionNote: "Must-have textbook for Pharmacology, drug classifications & GPAT.",
        badge: "Pharmacology",
        url: "https://link.amazon/B02mEIR4R",
        categories: ["pharmacology", "gpat"],
        subjectCodes: [
            "BP304T",
            "BP309P",
            "BP405T",
            "BP410P",
            "BP506T",
            "BP510P",
            "BP705T",
            "BP706T",
            "BP802T",
        ],
    },
    {
        id: "rang-dale-pharmacology",
        title: "Rang & Dale's Pharmacology (10th Edition)",
        author: "J.M. Ritter et al. (Elsevier)",
        editionNote: "Deep receptor mechanisms, molecular pharmacology & clinical concepts.",
        badge: "Pharmacology",
        url: "https://link.amazon/B0gcwJ21i",
        categories: ["pharmacology", "gpat"],
        subjectCodes: [
            "BP304T",
            "BP405T",
            "BP506T",
            "BP705T",
            "BP802T",
        ],
    },

    // ── Biopharmaceutics, Jurisprudence & GPAT ──────────────────
    {
        id: "brahmankar-biopharmaceutics",
        title: "Biopharmaceutics and Pharmacokinetics — A Treatise",
        author: "D.M. Brahmankar & S.B. Jaiswal",
        editionNote: "Most widely prescribed Indian text for PK models & bioavailability.",
        badge: "BP602T",
        url: "https://link.amazon/B0hYHN7GC",
        categories: ["biopharmaceutics", "gpat"],
        subjectCodes: ["BP602T", "BP608P", "BP805T"],
    },
    {
        id: "nk-jain-jurisprudence",
        title: "A Textbook of Pharmaceutical Jurisprudence",
        author: "N.K. Jain (Vallabh Prakashan)",
        editionNote: "Covers Drugs & Cosmetics Act, Pharmacy Act, NDPS & regulatory law.",
        badge: "BP606T",
        url: "https://link.amazon/B0eKmXU5Z",
        categories: ["jurisprudence", "gpat"],
        subjectCodes: ["BP606T", "BP707T"],
    },
    {
        id: "gpat-companion",
        title: "GPAT Companion (Solved Papers & Full-Length Tests)",
        author: "Competitive Pharmacy Exam Prep",
        editionNote: "Practice MCQs, topic-wise solutions & full-length mock sets.",
        badge: "GPAT",
        url: "https://link.amazon/B0g2PuKSH",
        categories: ["gpat"],
        subjectCodes: [],
    },

    // ── Lab & Exam Essentials (High-Converting) ─────────────────
    {
        id: "white-cotton-lab-coat",
        title: "Unisex White Cotton Lab Coat (Full Sleeves)",
        author: "N.S. Medical Apron",
        editionNote: "Breathable cotton lab coat required for pharmacy & chemistry practicals.",
        badge: "Lab Essential",
        url: "https://link.amazon/B05IPO1vV",
        categories: ["lab-essentials"],
        subjectCodes: ["BP107P", "BP109P", "BP110P", "BP111P", "BP207P", "BP209P", "BP210P", "BP211P"],
    },
    {
        id: "casio-fx-991cw-calculator",
        title: "Casio FX-991CW Classwiz Scientific Calculator",
        author: "Casio",
        editionNote: "Non-programmable exam-friendly calculator for chemistry & PK numericals.",
        badge: "Exam Essential",
        url: "https://link.amazon/B0dxymf0L",
        categories: ["lab-essentials", "spectroscopy"],
        subjectCodes: ["BP106T", "BP111P", "BP201T", "BP206T", "BP602T", "BP605T", "BP701T"],
    },
    {
        id: "classmate-practical-notebooks",
        title: "Classmate Hardcover Practical Notebooks (Pack of 6)",
        author: "ITC Classmate",
        editionNote: "28 × 22 cm hardbound single-line chemistry & pharmacy lab record books.",
        badge: "Practical File",
        url: "https://link.amazon/B0aoqzXhx",
        categories: ["lab-essentials"],
        subjectCodes: ["BP107P", "BP108P", "BP109P", "BP110P", "BP111P", "BP207P", "BP208P", "BP209P", "BP210P", "BP211P"],
    },
];

export function getBooksForSubject(subjectCode: string): AffiliateBook[] {
    const normalized = subjectCode.trim().toUpperCase();
    return AFFILIATE_BOOKS.filter((book) =>
        book.subjectCodes.includes(normalized)
    );
}

export function getBooksByCategories(categories: BookCategory[]): AffiliateBook[] {
    const seen = new Set<string>();
    const results: AffiliateBook[] = [];
    for (const book of AFFILIATE_BOOKS) {
        if (seen.has(book.id)) continue;
        if (book.categories.some((cat) => categories.includes(cat))) {
            seen.add(book.id);
            results.push(book);
        }
    }
    return results;
}

export function getAllAffiliateBooks(): readonly AffiliateBook[] {
    return AFFILIATE_BOOKS;
}
