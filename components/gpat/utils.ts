import { GPAT_SECTIONS, QUESTION_MAP } from "@/lib/gpat";
import type { GpatSubjectId, QuestionStatus } from "@/lib/gpat/types";

export function getQuestionStatus(
    qId: number,
    answers: Record<number, number | null>,
    visited: Record<number, boolean>,
    marked: Record<number, boolean>
): QuestionStatus {
    const hasAnswer = answers[qId] !== undefined && answers[qId] !== null;
    const isMarked = Boolean(marked[qId]);
    const isVisited = Boolean(visited[qId]);

    if (hasAnswer && isMarked) return "answered-marked";
    if (isMarked) return "marked";
    if (hasAnswer) return "answered";
    if (isVisited) return "not-answered";
    return "not-visited";
}

export function formatTimer(totalSeconds: number): string {
    const clamped = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(clamped / 3600);
    const mins = Math.floor((clamped % 3600) / 60);
    const secs = clamped % 60;
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

export interface SectionResultStat {
    id: GpatSubjectId;
    label: string;
    total: number;
    attempted: number;
    correct: number;
    wrong: number;
    score: number;
    maxScore: number;
    accuracy: number;
}

export interface CbtResultSummary {
    totalQuestions: number;
    attempted: number;
    correct: number;
    wrong: number;
    unattempted: number;
    totalScore: number;
    maxScore: number;
    negativeMarks: number;
    accuracy: number;
    sectionStats: SectionResultStat[];
}

/**
 * Evaluates a completed GPAT CBT session using NBEMS +4 / -1 marking.
 * Both "answered" and "answered-marked" (Answered & Marked for Review) are counted,
 * matching official TCS iON / NTA / NBEMS evaluation rules.
 */
export function computeCbtResult(
    questionIds: number[],
    answers: Record<number, number | null>
): CbtResultSummary {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    const sectionBuckets: Record<
        GpatSubjectId,
        { total: number; attempted: number; correct: number; wrong: number }
    > = {
        "pharmaceutical-chemistry": { total: 0, attempted: 0, correct: 0, wrong: 0 },
        pharmaceutics: { total: 0, attempted: 0, correct: 0, wrong: 0 },
        pharmacology: { total: 0, attempted: 0, correct: 0, wrong: 0 },
        pharmacognosy: { total: 0, attempted: 0, correct: 0, wrong: 0 },
        allied: { total: 0, attempted: 0, correct: 0, wrong: 0 },
    };

    for (const id of questionIds) {
        const q = QUESTION_MAP[id];
        if (!q) continue;
        const bucket = sectionBuckets[q.subject];
        bucket.total += 1;

        const chosen = answers[id];
        if (chosen === undefined || chosen === null) {
            unattempted += 1;
        } else {
            bucket.attempted += 1;
            if (chosen === q.correctIndex) {
                correct += 1;
                bucket.correct += 1;
            } else {
                wrong += 1;
                bucket.wrong += 1;
            }
        }
    }

    const attempted = correct + wrong;
    const totalScore = correct * 4 - wrong * 1;
    const maxScore = questionIds.length * 4;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 1000) / 10 : 0;

    const sectionStats: SectionResultStat[] = GPAT_SECTIONS.map((sec) => {
        const b = sectionBuckets[sec.id];
        const secScore = b.correct * 4 - b.wrong;
        const secAcc = b.attempted > 0 ? Math.round((b.correct / b.attempted) * 1000) / 10 : 0;
        return {
            id: sec.id,
            label: sec.shortLabel,
            total: b.total,
            attempted: b.attempted,
            correct: b.correct,
            wrong: b.wrong,
            score: secScore,
            maxScore: b.total * 4,
            accuracy: secAcc,
        };
    }).filter((s) => s.total > 0);

    return {
        totalQuestions: questionIds.length,
        attempted,
        correct,
        wrong,
        unattempted,
        totalScore,
        maxScore,
        negativeMarks: wrong,
        accuracy,
        sectionStats,
    };
}
