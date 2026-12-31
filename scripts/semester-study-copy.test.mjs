import assert from 'node:assert/strict';
import test from 'node:test';
import { getAllSem1McqSets } from '../lib/sem1-mcqs.ts';
import { getAllSem2McqSets } from '../lib/sem2-mcqs.ts';
import { quizCopy, semesterFaqs } from '../lib/semester-study-copy.ts';

function checkAnswers(faqs) {
    for (const { q, a } of faqs) {
        const words = a.trim().split(/\s+/).length;
        assert.ok(q.endsWith('?') && words >= 40 && words <= 55, `${q}: ${words}`);
    }
}

for (const [semester, sets] of [[1, getAllSem1McqSets()], [2, getAllSem2McqSets()]]) {
    test(`Semester ${semester} study answers and search snippets`, () => {
        checkAnswers(semesterFaqs(semester, {subjectCount: sets.length, unitCount: 30}));
        for (const set of sets) {
            const {title, description, faqs} = quizCopy(semester, set);
            assert.ok(`${title} | PharmaCode`.length <= 60, title);
            assert.ok(description.length <= 158 && description.endsWith('.'), description);
            assert.ok(description.includes(`${set.items.length} `));
            checkAnswers(faqs);
        }
    });
}
