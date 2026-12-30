// lib/affiliate-books.ts
// Single source of truth for recommended pharmacy textbooks, lab essentials & Amazon affiliate links.
// Store ID: pharmacode-21
// Course codes strictly aligned with PCI NEP 2020 syllabus in lib/syllabus.ts (Semesters 1–8).
// Compliance: Do not hardcode prices. Always render affiliate disclosure & rel="sponsored noopener noreferrer".

export const AMAZON_AFFILIATE_TAG = "pharmacode-21";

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

export type CoverVisualType = "book" | "labcoat" | "calculator" | "notebook";

export interface AffiliateBook {
    id: string;
    title: string;
    coverShortTitle: string;
    coverSubtitle: string;
    coverFrom: string;
    coverTo: string;
    coverAccent: string;
    coverType: CoverVisualType;
    author: string;
    editionNote: string;
    badge: string;
    url: string;
    categories: BookCategory[];
    subjectCodes: string[];
    matchKeywords: string[];
}

export const AFFILIATE_BOOKS: readonly AffiliateBook[] = [
    // ── Semester 1 & Core Pharmaceutics ─────────────────────────
    {
        id: "let-us-python",
        title: "Let Us Python (8th Edition)",
        coverShortTitle: "Let Us Python",
        coverSubtitle: "8th Edition",
        coverFrom: "#1E3A8A",
        coverTo: "#0F172A",
        coverAccent: "#38BDF8",
        coverType: "book",
        author: "Yashavant Kanetkar & Aditya Kanetkar",
        editionNote: "Beginner-friendly Python textbook ideal for BP101T & pharmacy coding.",
        badge: "BP101T",
        url: "https://link.amazon/B05FQk0dt",
        categories: ["python"],
        subjectCodes: ["BP101T", "BP201T", "BP301T"],
        matchKeywords: ["let us python", "kanetkar", "python programming"],
    },
    {
        id: "cooper-gunn-dispensing",
        title: "Cooper & Gunn's Dispensing for Pharmaceutical Students",
        coverShortTitle: "Cooper & Gunn's Dispensing",
        coverSubtitle: "CBS Edition",
        coverFrom: "#1A2B6B",
        coverTo: "#0F1D5C",
        coverAccent: "#60A5FA",
        coverType: "book",
        author: "S.J. Carter (CBS Publishers)",
        editionNote: "Standard B.Pharm reference for General Pharmacy & dispensing practicals.",
        badge: "BP102T",
        url: "https://link.amazon/B0aVmZYui",
        categories: ["general-pharmacy"],
        subjectCodes: ["BP102T", "BP107P"],
        matchKeywords: ["cooper and gunn", "cooper & gunn", "carter, s.j", "dispensing for pharmaceutical"],
    },
    {
        id: "aultons-pharmaceutics",
        title: "Aulton's Pharmaceutics: The Design and Manufacture of Medicines",
        coverShortTitle: "Aulton's Pharmaceutics",
        coverSubtitle: "Design & Manufacture",
        coverFrom: "#0C4A6E",
        coverTo: "#082F49",
        coverAccent: "#38BDF8",
        coverType: "book",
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
        matchKeywords: ["aulton"],
    },
    {
        id: "lachman-lieberman-industrial",
        title: "Lachman & Lieberman's The Theory and Practice of Industrial Pharmacy",
        coverShortTitle: "Industrial Pharmacy",
        coverSubtitle: "Lachman & Lieberman",
        coverFrom: "#1E1B4B",
        coverTo: "#312E81",
        coverAccent: "#A5B4FC",
        coverType: "book",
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
        matchKeywords: ["lachman", "lieberman"],
    },
    {
        id: "martins-physical-pharmacy",
        title: "Martin's Physical Pharmacy and Pharmaceutical Sciences (8th Ed.)",
        coverShortTitle: "Martin's Physical Pharmacy",
        coverSubtitle: "8th Edition",
        coverFrom: "#0F766E",
        coverTo: "#134E4A",
        coverAccent: "#5EEAD4",
        coverType: "book",
        author: "Patrick J. Sinko",
        editionNote: "Gold-standard textbook for Physical Pharmaceutics & solubility concepts.",
        badge: "BP206T",
        url: "https://link.amazon/B03RomRYO",
        categories: ["general-pharmacy", "gpat"],
        subjectCodes: ["BP206T", "BP211P", "BP306T", "BP602T"],
        matchKeywords: ["martin's physical pharmacy", "martin, a.", "sinko"],
    },

    // ── Anatomy, Physiology & Biochemistry ──────────────────────
    {
        id: "tortora-anatomy-physiology",
        title: "Tortora's Principles of Anatomy and Physiology",
        coverShortTitle: "Anatomy & Physiology",
        coverSubtitle: "Tortora & Derrickson",
        coverFrom: "#9D174D",
        coverTo: "#500724",
        coverAccent: "#F9A8D4",
        coverType: "book",
        author: "G.J. Tortora & B.H. Derrickson",
        editionNote: "Illustrated standard text for HAP-I, HAP-II & pathophysiology.",
        badge: "HAP I & II",
        url: "https://link.amazon/B0894Rxme",
        categories: ["hap"],
        subjectCodes: ["BP104T", "BP109P", "BP203T", "BP208P"],
        matchKeywords: ["tortora"],
    },
    {
        id: "ross-wilson-anatomy",
        title: "Ross & Wilson Anatomy and Physiology in Health and Illness",
        coverShortTitle: "Ross & Wilson Anatomy",
        coverSubtitle: "Health & Illness",
        coverFrom: "#BE123C",
        coverTo: "#4C0519",
        coverAccent: "#FDA4AF",
        coverType: "book",
        author: "A. Waugh & A. Grant",
        editionNote: "Student-friendly concise text for fast revision & university exams.",
        badge: "HAP I & II",
        url: "https://link.amazon/B0bjPHCme",
        categories: ["hap"],
        subjectCodes: ["BP104T", "BP109P", "BP203T", "BP208P"],
        matchKeywords: ["ross and wilson", "ross & wilson", "waugh", "grant"],
    },
    {
        id: "satyanarayana-biochemistry",
        title: "Biochemistry (6th Edition) + Review & Assessment Set",
        coverShortTitle: "Biochemistry + Review",
        coverSubtitle: "6th Edition Set",
        coverFrom: "#065F46",
        coverTo: "#022C22",
        coverAccent: "#6EE7B7",
        coverType: "book",
        author: "U. Satyanarayana & U. Chakrapani (Elsevier)",
        editionNote: "Top choice for B.Pharm Biochemistry with MCQs & viva questions.",
        badge: "BP202T",
        url: "https://link.amazon/B06Gqc3Wl",
        categories: ["biochemistry", "gpat"],
        subjectCodes: ["BP202T", "BP207P", "BP403T"],
        matchKeywords: ["satyanarayana", "chakrapani"],
    },

    // ── Pharmacognosy ───────────────────────────────────────────
    {
        id: "kokate-pharmacognosy",
        title: "Pharmacognosy (58th Edition)",
        coverShortTitle: "Pharmacognosy",
        coverSubtitle: "58th Edition · Nirali",
        coverFrom: "#15803D",
        coverTo: "#14532D",
        coverAccent: "#86EFAC",
        coverType: "book",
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
        matchKeywords: ["kokate", "purohit", "gokhale"],
    },

    // ── Chemistry, Analysis & Spectroscopy ──────────────────────
    {
        id: "vogels-quantitative-analysis",
        title: "Vogel's Textbook of Quantitative Chemical Analysis",
        coverShortTitle: "Vogel's Quantitative Analysis",
        coverSubtitle: "Chemical Analysis",
        coverFrom: "#1D4ED8",
        coverTo: "#1E3A8A",
        coverAccent: "#93C5FD",
        coverType: "book",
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
        matchKeywords: ["vogel", "mendham"],
    },
    {
        id: "pharmaceutical-inorganic-vol1",
        title: "Pharmaceutical Chemistry — Inorganic (Vol. 1)",
        coverShortTitle: "Inorganic Chemistry",
        coverSubtitle: "Vol. 1 Reference",
        coverFrom: "#0369A1",
        coverTo: "#0C4A6E",
        coverAccent: "#7DD3FC",
        coverType: "book",
        author: "Standard Reference Edition",
        editionNote: "Covers pharmaceutical inorganic compounds, buffers, limit tests & assays.",
        badge: "BP106T",
        url: "https://link.amazon/B0cQ92IWx",
        categories: ["chemistry"],
        subjectCodes: ["BP106T", "BP111P"],
        matchKeywords: ["chatwal", "inorganic chemistry"],
    },
    {
        id: "morrison-boyd-organic",
        title: "Organic Chemistry (7th Edition)",
        coverShortTitle: "Organic Chemistry",
        coverSubtitle: "Morrison & Boyd · 7e",
        coverFrom: "#4338CA",
        coverTo: "#1E1B4B",
        coverAccent: "#C4B5FD",
        coverType: "book",
        author: "R.T. Morrison, R.N. Boyd & S.K. Bhattacharjee (Pearson)",
        editionNote: "Classic textbook for reaction mechanisms, stereochemistry & heterocycles.",
        badge: "Organic Chem",
        url: "https://link.amazon/B01NGNbBZ",
        categories: ["chemistry", "gpat"],
        subjectCodes: ["BP204T", "BP209P", "BP305T", "BP310P"],
        matchKeywords: ["morrison", "boyd"],
    },
    {
        id: "foyes-medicinal-chemistry",
        title: "Foye's Principles of Medicinal Chemistry (9th Edition)",
        coverShortTitle: "Foye's Medicinal Chemistry",
        coverSubtitle: "9th Edition · LWW",
        coverFrom: "#5B21B6",
        coverTo: "#2E1065",
        coverAccent: "#DDD6FE",
        coverType: "book",
        author: "M.W. Harrold (LWW)",
        editionNote: "Premier textbook for SAR, drug design & medicinal chemistry.",
        badge: "Med Chem",
        url: "https://link.amazon/B0dPet3RW",
        categories: ["chemistry", "gpat"],
        subjectCodes: ["BP402T", "BP407P", "BP501T", "BP507P"],
        matchKeywords: ["foye", "harrold", "lemke"],
    },
    {
        id: "pavia-spectroscopy",
        title: "Introduction to Spectroscopy",
        coverShortTitle: "Introduction to Spectroscopy",
        coverSubtitle: "Pavia · Cengage",
        coverFrom: "#6D28D9",
        coverTo: "#3B0764",
        coverAccent: "#E9D5FF",
        coverType: "book",
        author: "Donald L. Pavia (Cengage)",
        editionNote: "Best textbook for UV-Vis, IR, NMR & Mass spectroscopy numericals.",
        badge: "Spectroscopy",
        url: "https://link.amazon/B00GfHOuK",
        categories: ["spectroscopy", "chemistry", "gpat"],
        subjectCodes: ["BP505T", "BP605T", "BP609P", "BP704T", "BP709P"],
        matchKeywords: ["pavia", "lampman", "kriz"],
    },

    // ── Microbiology & Biotechnology ────────────────────────────
    {
        id: "pelczar-microbiology",
        title: "Microbiology (7th Edition)",
        coverShortTitle: "Microbiology",
        coverSubtitle: "Pelczar · 7th Ed.",
        coverFrom: "#0E7490",
        coverTo: "#164E63",
        coverAccent: "#67E8F9",
        coverType: "book",
        author: "M.J. Pelczar, E.C.S. Chan & N.R. Krieg",
        editionNote: "Comprehensive reference for Pharmaceutical Microbiology & sterilization.",
        badge: "BP308T",
        url: "https://link.amazon/B0e66haRX",
        categories: ["microbiology"],
        subjectCodes: ["BP308T", "BP403T", "BP408P"],
        matchKeywords: ["pelczar", "ecs chan"],
    },

    // ── Pharmacology & Clinical Pharmacy ────────────────────────
    {
        id: "kd-tripathi-pharmacology",
        title: "K.D. Tripathi's Essentials of Medical Pharmacology",
        coverShortTitle: "Medical Pharmacology",
        coverSubtitle: "K.D. Tripathi",
        coverFrom: "#B91C1C",
        coverTo: "#7F1D1D",
        coverAccent: "#FCA5A5",
        coverType: "book",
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
        matchKeywords: ["tripathi", "kd tripathi"],
    },
    {
        id: "rang-dale-pharmacology",
        title: "Rang & Dale's Pharmacology (10th Edition)",
        coverShortTitle: "Rang & Dale's Pharmacology",
        coverSubtitle: "10th Edition",
        coverFrom: "#C2410C",
        coverTo: "#7C2D12",
        coverAccent: "#FDBA74",
        coverType: "book",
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
        matchKeywords: ["rang and dale", "rang & dale", "ritter"],
    },

    // ── Biopharmaceutics, Jurisprudence & GPAT ──────────────────
    {
        id: "brahmankar-biopharmaceutics",
        title: "Biopharmaceutics and Pharmacokinetics — A Treatise",
        coverShortTitle: "Biopharmaceutics & PK",
        coverSubtitle: "Brahmankar & Jaiswal",
        coverFrom: "#0F766E",
        coverTo: "#115E59",
        coverAccent: "#99F6E4",
        coverType: "book",
        author: "D.M. Brahmankar & S.B. Jaiswal",
        editionNote: "Most widely prescribed Indian text for PK models & bioavailability.",
        badge: "BP602T",
        url: "https://link.amazon/B0hYHN7GC",
        categories: ["biopharmaceutics", "gpat"],
        subjectCodes: ["BP602T", "BP608P", "BP805T"],
        matchKeywords: ["brahmankar", "jaiswal"],
    },
    {
        id: "nk-jain-jurisprudence",
        title: "A Textbook of Pharmaceutical Jurisprudence",
        coverShortTitle: "Forensic & Jurisprudence",
        coverSubtitle: "N.K. Jain",
        coverFrom: "#334155",
        coverTo: "#0F172A",
        coverAccent: "#CBD5E1",
        coverType: "book",
        author: "N.K. Jain (Vallabh Prakashan)",
        editionNote: "Covers Drugs & Cosmetics Act, Pharmacy Act, NDPS & regulatory law.",
        badge: "BP606T",
        url: "https://link.amazon/B0eKmXU5Z",
        categories: ["jurisprudence", "gpat"],
        subjectCodes: ["BP606T", "BP707T"],
        matchKeywords: ["n.k. jain", "nk jain", "forensic pharmacy", "jurisprudence"],
    },
    {
        id: "gpat-companion",
        title: "GPAT Companion (Solved Papers & Full-Length Tests)",
        coverShortTitle: "GPAT Companion",
        coverSubtitle: "Solved Papers & Tests",
        coverFrom: "#B45309",
        coverTo: "#78350F",
        coverAccent: "#FDE68A",
        coverType: "book",
        author: "Competitive Pharmacy Exam Prep",
        editionNote: "Practice MCQs, topic-wise solutions & full-length mock sets.",
        badge: "GPAT",
        url: "https://link.amazon/B0g2PuKSH",
        categories: ["gpat"],
        subjectCodes: [],
        matchKeywords: ["gpat companion", "pearson guide to gpat"],
    },

    // ── Lab & Exam Essentials (High-Converting) ─────────────────
    {
        id: "white-cotton-lab-coat",
        title: "Unisex White Cotton Lab Coat (Full Sleeves)",
        coverShortTitle: "White Lab Coat",
        coverSubtitle: "Unisex Cotton",
        coverFrom: "#E2E8F0",
        coverTo: "#94A3B8",
        coverAccent: "#4C6EF5",
        coverType: "labcoat",
        author: "N.S. Medical Apron",
        editionNote: "Breathable cotton lab coat required for pharmacy & chemistry practicals.",
        badge: "Lab Essential",
        url: "https://link.amazon/B05IPO1vV",
        categories: ["lab-essentials"],
        subjectCodes: ["BP107P", "BP109P", "BP110P", "BP111P", "BP207P", "BP209P", "BP210P", "BP211P"],
        matchKeywords: [],
    },
    {
        id: "casio-fx-991cw-calculator",
        title: "Casio FX-991CW Classwiz Scientific Calculator",
        coverShortTitle: "Casio FX-991CW",
        coverSubtitle: "Classwiz Calc",
        coverFrom: "#1E293B",
        coverTo: "#020617",
        coverAccent: "#F472B6",
        coverType: "calculator",
        author: "Casio",
        editionNote: "Non-programmable exam-friendly calculator for chemistry & PK numericals.",
        badge: "Exam Essential",
        url: "https://link.amazon/B0dxymf0L",
        categories: ["lab-essentials", "spectroscopy"],
        subjectCodes: ["BP106T", "BP111P", "BP201T", "BP206T", "BP602T", "BP605T", "BP701T"],
        matchKeywords: [],
    },
    {
        id: "classmate-practical-notebooks",
        title: "Classmate Hardcover Practical Notebooks (Pack of 6)",
        coverShortTitle: "Practical Notebooks",
        coverSubtitle: "Pack of 6 · A4",
        coverFrom: "#1D4ED8",
        coverTo: "#1E40AF",
        coverAccent: "#FACC15",
        coverType: "notebook",
        author: "ITC Classmate",
        editionNote: "28 × 22 cm hardbound single-line chemistry & pharmacy lab record books.",
        badge: "Practical File",
        url: "https://link.amazon/B0aoqzXhx",
        categories: ["lab-essentials"],
        subjectCodes: ["BP107P", "BP108P", "BP109P", "BP110P", "BP111P", "BP207P", "BP208P", "BP209P", "BP210P", "BP211P"],
        matchKeywords: [],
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

export interface ResolvedReferenceLink {
    url: string;
    isDirect: boolean;
}

/**
 * Turns any PCI syllabus textbook reference string into a clickable Amazon India affiliate link.
 * - Direct curated `https://link.amazon/...` short link when matched by author/title.
 * - Official tagged Amazon India search URL (`?k=...&tag=pharmacode-21`) for all other books.
 * - Returns null for non-book URL-only documentation entries.
 */
export function resolveReferenceAffiliateLink(rawRef: string): ResolvedReferenceLink | null {
    const cleaned = rawRef.trim();
    if (!cleaned) return null;

    // Skip plain URL entries (e.g., official web portals)
    if (/^https?:\/\//i.test(cleaned) || /^www\./i.test(cleaned)) {
        return null;
    }

    const lower = cleaned.toLowerCase();
    for (const book of AFFILIATE_BOOKS) {
        if (book.matchKeywords.some((kw) => lower.includes(kw))) {
            return { url: book.url, isDirect: true };
        }
    }

    // Build concise search query from reference text (strip publisher/city fluff after 2nd period)
    const stripped = cleaned
        .replace(/^\d+[\.\)]\s*/, "")
        .replace(/\(\d{4}\)/g, "")
        .replace(/\b\d+(st|nd|rd|th)\s+ed(ition|\.)?/gi, "")
        .replace(/\.?\s*(new delhi|mumbai|pune|london|new york|philadelphia|usa|uk|india|essex|palmetto|ga|cbs publishers|wiley|elsevier|pearson|springer|crc press|nip|nirali prakashan|jaypee brothers).*$/i, "")
        .replace(/\s+/g, " ")
        .trim();

    const query = stripped.slice(0, 90) || cleaned.slice(0, 90);
    return {
        url: `https://www.amazon.in/s?k=${encodeURIComponent(query)}&tag=${AMAZON_AFFILIATE_TAG}`,
        isDirect: false,
    };
}
