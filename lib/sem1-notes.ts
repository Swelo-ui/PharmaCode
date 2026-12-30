import rawData from "./sem1-notes-data.json";

export interface NoteTextBlock {
    type: "p" | "h3";
    text: string;
}

export interface NoteListBlock {
    type: "ul";
    items: string[];
}

export interface NoteTableBlock {
    type: "table";
    headers: string[];
    rows: string[][];
}

export type NoteBlock = NoteTextBlock | NoteListBlock | NoteTableBlock;

export interface NoteSection {
    pageNum: number;
    heading: string;
    blocks: NoteBlock[];
}

export interface ExamPractice {
    twoMarks: string[];
    fiveMarks: string[];
    tenMarks: string[];
}

export interface Sem1UnitNote {
    code: string;
    codeSlug: string;
    subjectName: string;
    subjectShortName: string;
    syllabusSlug: string;
    credits: number;
    practicalCode: string | null;
    practicalHref: string | null;
    unitNum: number;
    unitRoman: string;
    unitSlug: string;
    unitTitle: string;
    pdfPath: string;
    fileSize: string;
    fileSizeBytes: number;
    pageCount: number;
    wordCount: number;
    toc: string[];
    sections: NoteSection[];
    examPractice: ExamPractice;
}

export interface Sem1SubjectGroup {
    code: string;
    codeSlug: string;
    subjectName: string;
    subjectShortName: string;
    syllabusSlug: string;
    credits: number;
    practicalCode: string | null;
    practicalHref: string | null;
    units: Sem1UnitNote[];
    totalPages: number;
    totalWords: number;
}

const ALL_UNITS = rawData as Sem1UnitNote[];

export function getAllSem1Units(): Sem1UnitNote[] {
    return ALL_UNITS;
}

export function getSem1Unit(codeSlug: string, unitSlug: string): Sem1UnitNote | undefined {
    const c = codeSlug.toLowerCase();
    const u = unitSlug.toLowerCase();
    return ALL_UNITS.find((item) => item.codeSlug === c && item.unitSlug === u);
}

export function getSem1UnitsBySubject(code: string): Sem1UnitNote[] {
    const c = code.toUpperCase();
    return ALL_UNITS.filter((item) => item.code === c).sort((a, b) => a.unitNum - b.unitNum);
}

export function getSem1SubjectsGrouped(): Sem1SubjectGroup[] {
    const map = new Map<string, Sem1SubjectGroup>();
    for (const u of ALL_UNITS) {
        let group = map.get(u.code);
        if (!group) {
            group = {
                code: u.code,
                codeSlug: u.codeSlug,
                subjectName: u.subjectName,
                subjectShortName: u.subjectShortName,
                syllabusSlug: u.syllabusSlug,
                credits: u.credits,
                practicalCode: u.practicalCode,
                practicalHref: u.practicalHref,
                units: [],
                totalPages: 0,
                totalWords: 0,
            };
            map.set(u.code, group);
        }
        group.units.push(u);
        group.totalPages += u.pageCount;
        group.totalWords += u.wordCount;
    }
    return Array.from(map.values())
        .sort((a, b) => a.code.localeCompare(b.code))
        .map((g) => ({
            ...g,
            units: g.units.sort((a, b) => a.unitNum - b.unitNum),
        }));
}

export const R2_PDF_BASE = "https://pub-de1bbb62ef084ad481278bf22d924ada.r2.dev";

export function getSem1PdfUrl(pdfPath: string): string {
    if (/^https?:\/\//i.test(pdfPath)) return pdfPath;
    return `${R2_PDF_BASE}${pdfPath.startsWith("/") ? pdfPath : `/${pdfPath}`}`;
}

export function getSem1UnitPath(codeSlug: string, unitSlug: string): string {
    return `/notes/semester-1/${codeSlug.toLowerCase()}/${unitSlug.toLowerCase()}/`;
}

export function getAdjacentSem1Units(current: Sem1UnitNote): {
    prev: Sem1UnitNote | null;
    next: Sem1UnitNote | null;
} {
    const idx = ALL_UNITS.findIndex(
        (u) => u.codeSlug === current.codeSlug && u.unitSlug === current.unitSlug
    );
    return {
        prev: idx > 0 ? ALL_UNITS[idx - 1] : null,
        next: idx >= 0 && idx < ALL_UNITS.length - 1 ? ALL_UNITS[idx + 1] : null,
    };
}

export function getSem1Stats() {
    return {
        subjectCount: getSem1SubjectsGrouped().length,
        unitCount: ALL_UNITS.length,
        totalPages: ALL_UNITS.reduce((sum, u) => sum + u.pageCount, 0),
        totalWords: ALL_UNITS.reduce((sum, u) => sum + u.wordCount, 0),
    };
}
