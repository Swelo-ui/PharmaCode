import rawData from "./sem2-notes-data.json";
import type { Sem1UnitNote, Sem1SubjectGroup } from "./sem1-notes";
import { R2_PDF_BASE } from "./sem1-notes";

export type Sem2UnitNote = Sem1UnitNote;
export type Sem2SubjectGroup = Sem1SubjectGroup;

const ALL_UNITS = rawData as Sem2UnitNote[];

export function getAllSem2Units(): Sem2UnitNote[] {
    return ALL_UNITS;
}

export function getSem2Unit(codeSlug: string, unitSlug: string): Sem2UnitNote | undefined {
    const c = codeSlug.toLowerCase();
    const u = unitSlug.toLowerCase();
    return ALL_UNITS.find((item) => item.codeSlug === c && item.unitSlug === u);
}

export function getSem2UnitsBySubject(code: string): Sem2UnitNote[] {
    const c = code.toUpperCase();
    return ALL_UNITS.filter((item) => item.code === c).sort((a, b) => a.unitNum - b.unitNum);
}

export function getSem2SubjectsGrouped(): Sem2SubjectGroup[] {
    const map = new Map<string, Sem2SubjectGroup>();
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

export function getSem2PdfUrl(pdfPath: string): string {
    if (/^https?:\/\//i.test(pdfPath)) return pdfPath;
    return `${R2_PDF_BASE}${pdfPath.startsWith("/") ? pdfPath : `/${pdfPath}`}`;
}

export function getSem2UnitPath(codeSlug: string, unitSlug: string): string {
    return `/notes/semester-2/${codeSlug.toLowerCase()}/${unitSlug.toLowerCase()}/`;
}

export function getAdjacentSem2Units(current: Sem2UnitNote): {
    prev: Sem2UnitNote | null;
    next: Sem2UnitNote | null;
} {
    const idx = ALL_UNITS.findIndex(
        (u) => u.codeSlug === current.codeSlug && u.unitSlug === current.unitSlug
    );
    return {
        prev: idx > 0 ? ALL_UNITS[idx - 1] : null,
        next: idx >= 0 && idx < ALL_UNITS.length - 1 ? ALL_UNITS[idx + 1] : null,
    };
}

export function getSem2Stats() {
    return {
        subjectCount: getSem2SubjectsGrouped().length,
        unitCount: ALL_UNITS.length,
        totalPages: ALL_UNITS.reduce((sum, u) => sum + u.pageCount, 0),
        totalWords: ALL_UNITS.reduce((sum, u) => sum + u.wordCount, 0),
    };
}
