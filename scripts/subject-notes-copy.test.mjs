import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getSubjectNotesCopy } from '../lib/subject-notes-copy.ts';

for (const semester of [1, 2]) {
  test(`Semester ${semester}: only complete theory sets advertise all five PDFs`, () => {
    const data = JSON.parse(readFileSync(new URL(`../lib/sem${semester}-notes-data.json`, import.meta.url)));
    const groups = Object.groupBy(data, unit => unit.code);
    assert.equal(Object.keys(groups).length, 6);
    for (const units of Object.values(groups)) {
      const { code, subjectName: name } = units[0];
      const subject = { code, name, type: 'T', units };
      const copy = getSubjectNotesCopy(semester, subject, units);
      assert.ok(copy.title.includes(code));
      assert.match(copy.title, /Notes PDF & Syllabus/);
      assert.ok(copy.description.includes(name));
      assert.match(copy.description, /all 5 units.*2026–27.*NEP/);
      assert.match(copy.answer, /without installing the app/);
      assert.equal(getSubjectNotesCopy(semester, subject, units.slice(1)), null);
      assert.equal(getSubjectNotesCopy(semester, {...subject, type: 'P'}, units), null);
      assert.equal(getSubjectNotesCopy(3, subject, units), null);
    }
  });
}
