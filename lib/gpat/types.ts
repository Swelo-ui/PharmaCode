export type GpatSubjectId =
    | "pharmaceutical-chemistry"
    | "pharmaceutics"
    | "pharmacology"
    | "pharmacognosy"
    | "allied";

export interface GpatQuestion {
    id: number;
    subject: GpatSubjectId;
    topic: string;
    year: number;
    question: string;
    options: [string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3;
    explanation: string;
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

export type CbtMode = "nbems-mock" | "pyq-200" | "subject-practice";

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
