import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
test('every published semester 1 and 2 note has a distinct question and a 40–55 word answer', async () => {
  const { outputText } = ts.transpileModule(read('lib/unit-answers.ts'), { compilerOptions: { module: ts.ModuleKind.ESNext } });
  const { getUnitAnswer } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
  const units = [1, 2].flatMap(s => JSON.parse(read(`lib/sem${s}-notes-data.json`)));
  const entries = units.map(u => getUnitAnswer(u.code, u.unitNum));
  assert.equal(new Set(entries.map(e => e.question)).size, units.length);
  assert.equal(new Set(entries.map(e => e.answer)).size, units.length);
  assert.deepEqual(entries.filter(e => !e.question.endsWith('?') || !/^\S+(?:\s+\S+){39,54}$/.test(e.answer)).map(e => [e.question, e.answer.split(/\s+/).length]), []);
});
for (const semester of [1, 2]) test(`semester ${semester} shows the answer and full metadata`, () => {
  const page = read(`app/notes/semester-${semester}/[subjectCode]/[unitSlug]/page.tsx`);
  assert.match(page, /\{question\}\s*<\/h2>\s*<p className="answer-block[^>]*>\s*\{answer\}/);
  assert.doesNotMatch(page, /unitTitle\.slice|description\.slice|Reviewed by|Includes tables/);
  assert.match(page, /2026–27/);
});
