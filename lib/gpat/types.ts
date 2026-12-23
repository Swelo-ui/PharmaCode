export type GpatSubjectId =
    | "pharmaceutical-chemistry"
    | "pharmaceutics"
    | "pharmacology"
    | "pharmacognosy"
    | "allied";

export interface GpatReferenceTable {
    caption: string;
    headers: string[];
    rows: string[][];
}

export type GpatQuestionBank = "gpat-pyq" | "pharmacist-pyq";

export interface GpatQuestion {
    id: number;
    subject: GpatSubjectId;
    topic: string;
    year: number;
    question: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
    /** Honest source attribution, e.g., "ESIC Pharmacist 2014" or "GPAT 2022" */
    sourceExam?: string;
    /** Distinguishes original 200 GPAT PYQs from verified Pharmacist Exam PYQs */
    questionBank?: GpatQuestionBank;
    /** True when the answer key was independently verified against official/textbook sources */
    verifiedKey?: boolean;
    /** Short verification note when cross-checked against printed book answer key */
    bookAnswerNote?: string;
    /** Optional textbook / regulatory source citation */
    reference?: string;
    /** Optional quick-revision comparison table shown in end-of-test review & practice mode */
    referenceTable?: GpatReferenceTable;
}

export interface GpatSectionMeta {
    id: GpatSubjectId;
    label: string;
    shortLabel: string;
    nbemsCount: number;
    color: string;
}

export type QuestionStatus =
    | "not-visited"
    | "not-answered"
    | "answered"
    | "marked"
    | "answered-marked";

export type CbtMode =
    | "nbems-mock"
    | "pyq-200"
    | "pharmacist-pyq"
    | "all-questions"
    | "subject-practice";

export interface CbtSessionState {
    mode: CbtMode;
    practiceMode: boolean;
    subjectFilter?: GpatSubjectId;
    questionIds: number[];
    currentIndex: number;
    answers: Record<number, number | null>;
    visited: Record<number, boolean>;
    marked: Record<number, boolean>;
    remainingSeconds: number;
    totalSeconds: number;
    startedAt: number;
    submitted: boolean;
}
