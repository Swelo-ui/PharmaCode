import type { GpatQuestion, GpatSectionMeta, GpatSubjectId } from "./types";
import { CHEMISTRY_QUESTIONS } from "./questions-chemistry";
import { PHARMACEUTICS_QUESTIONS } from "./questions-pharmaceutics";
import { PHARMACOLOGY_QUESTIONS } from "./questions-pharmacology";
import { PHARMACOGNOSY_QUESTIONS } from "./questions-pharmacognosy";
import { ALLIED_QUESTIONS } from "./questions-allied";
import { PHARMACIST_PHARMACEUTICS_QUESTIONS } from "./questions-pharmacist-pharmaceutics";
import { PHARMACIST_OTHER_QUESTIONS } from "./questions-pharmacist-other";
import { VERIFIED_PHARMACEUTICS_QUESTIONS } from "./questions-verified-pharmaceutics";
import { VERIFIED_PHARMACOLOGY_QUESTIONS } from "./questions-verified-pharmacology";
import { VERIFIED_CHEMISTRY_QUESTIONS } from "./questions-verified-chemistry";
import { VERIFIED_PHARMACOGNOSY_QUESTIONS } from "./questions-verified-pharmacognosy";
import { VERIFIED_ALLIED_QUESTIONS } from "./questions-verified-allied";

export const GPAT_SECTIONS: GpatSectionMeta[] = [
    {
        id: "pharmaceutical-chemistry",
        label: "Pharmaceutical Chemistry & Allied",
        shortLabel: "Pharm. Chemistry",
        nbemsCount: 38,
        color: "#4C6EF5",
    },
    {
        id: "pharmaceutics",
        label: "Pharmaceutics & Allied",
        shortLabel: "Pharmaceutics",
        nbemsCount: 38,
        color: "#10B981",
    },
    {
        id: "pharmacology",
        label: "Pharmacology & Allied",
        shortLabel: "Pharmacology",
        nbemsCount: 28,
        color: "#F59E0B",
    },
    {
        id: "pharmacognosy",
        label: "Pharmacognosy & Allied",
        shortLabel: "Pharmacognosy",
        nbemsCount: 10,
        color: "#8B5CF6",
    },
    {
        id: "allied",
        label: "Other Subjects (Jurisprudence, Micro, Biotech)",
        shortLabel: "Allied Subjects",
        nbemsCount: 11,
        color: "#EC4899",
    },
];

export const GPAT_CORE_200: GpatQuestion[] = [
    ...CHEMISTRY_QUESTIONS,
    ...PHARMACEUTICS_QUESTIONS,
    ...PHARMACOLOGY_QUESTIONS,
    ...PHARMACOGNOSY_QUESTIONS,
    ...ALLIED_QUESTIONS,
];

export const PHARMACIST_PYQ_QUESTIONS: GpatQuestion[] = [
    ...PHARMACIST_PHARMACEUTICS_QUESTIONS,
    ...PHARMACIST_OTHER_QUESTIONS,
    ...VERIFIED_CHEMISTRY_QUESTIONS,
    ...VERIFIED_PHARMACEUTICS_QUESTIONS,
    ...VERIFIED_PHARMACOLOGY_QUESTIONS,
    ...VERIFIED_PHARMACOGNOSY_QUESTIONS,
    ...VERIFIED_ALLIED_QUESTIONS,
];

export const GPAT_QUESTIONS: GpatQuestion[] = [
    ...GPAT_CORE_200,
    ...PHARMACIST_PYQ_QUESTIONS,
];

export const QUESTION_MAP: Record<number, GpatQuestion> = Object.fromEntries(
    GPAT_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsBySubject(subject: GpatSubjectId): GpatQuestion[] {
    return GPAT_QUESTIONS.filter((q) => q.subject === subject);
}

/**
 * Builds an exact 125-MCQ NBEMS GPAT mock paper following the official
 * 38 / 38 / 28 / 10 / 11 subject-wise distribution.
 */
export function buildNbemsMockIds(): number[] {
    const ids: number[] = [];
    for (const sec of GPAT_SECTIONS) {
        const pool = getQuestionsBySubject(sec.id).slice(0, sec.nbemsCount);
        ids.push(...pool.map((q) => q.id));
    }
    return ids;
}

export function buildAll200Ids(): number[] {
    return GPAT_CORE_200.map((q) => q.id);
}

export function buildPharmacistPyqIds(): number[] {
    return PHARMACIST_PYQ_QUESTIONS.map((q) => q.id);
}

export function buildAllQuestionsIds(): number[] {
    return GPAT_QUESTIONS.map((q) => q.id);
}
