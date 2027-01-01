import type { Semester } from '../../../lib/types';
import { getSem1UnitsBySubject, getSem1UnitPath } from '../../../lib/sem1-notes';
import { getSem2UnitsBySubject, getSem2UnitPath } from '../../../lib/sem2-notes';
import { getSem1McqSet, getSem1McqPath } from '../../../lib/sem1-mcqs';
import { getSem2McqSet, getSem2McqPath } from '../../../lib/sem2-mcqs';

const resources = new Map([
  [1, { notes: getSem1UnitsBySubject, path: getSem1UnitPath, quiz: getSem1McqSet, quizPath: getSem1McqPath }],
  [2, { notes: getSem2UnitsBySubject, path: getSem2UnitPath, quiz: getSem2McqSet, quizPath: getSem2McqPath }],
]);

export function makeMap(semesters: Semester[]) {
  return semesters.map(({ num, subjects, color }) => {
    const source = resources.get(num);
    return {
      num, color,
      subjects: subjects.map(({ code, name, slug, units }) => {
        const notes = source?.notes(code);
        const quiz = source?.quiz(code.toLowerCase());
        return {
          code, name, href: `/syllabus/semester-${num}/${slug}/`,
          quiz: source && quiz?.items.length ? source.quizPath(quiz.codeSlug) : null,
          units: units.map(unit => {
            const note = notes?.find(n => n.unitRoman === unit.num);
            return {
              id: `${num}:${code}:${unit.num}`, num: unit.num, title: unit.title,
              notes: source && note ? source.path(note.codeSlug, note.unitSlug) : null,
            };
          }),
        };
      }),
    };
  });
}

export type Graph = ReturnType<typeof makeMap>;
