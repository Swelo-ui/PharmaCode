const test = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
require.extensions['.ts'] = (module, path) => module._compile(ts.transpileModule(fs.readFileSync(path, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText, path);
const { makeMap } = require('./map.ts');
const { readProgress } = require('./progress.ts');
const { SEMESTERS } = require('../../../lib/syllabus.ts');
const graph = makeMap(SEMESTERS);
test('preserves semester branches and unique progress keys', () => {
  const keys = [];
  graph.forEach((sem, i) => {
    assert.deepEqual(sem.subjects.map(s => s.code), SEMESTERS[i].subjects.map(s => s.code));
    sem.subjects.forEach((s, j) => {
      assert.equal(s.units.length, SEMESTERS[i].subjects[j].units.length);
      keys.push(...s.units.map(u => u.id));
    });
  });
  assert.equal(new Set(keys).size, keys.length);
});
test('restores only current unit ids and tolerates corrupt storage', () => {
  const id = graph[0].subjects[0].units[0].id;
  assert.deepEqual(readProgress(JSON.stringify([id,id,'old',null]), graph), [id]);
  for (const raw of [null, '{', '{}']) assert.deepEqual(readProgress(raw, graph), []);
});
test('links actual study resources only', () => {
  for (const sem of graph) {
    const notes = sem.subjects.flatMap(s => s.units.filter(u => u.notes));
    const quizzes = sem.subjects.filter(s => s.quiz);
    if (sem.num > 2) {
      assert.equal(notes.length + quizzes.length, 0);
      continue;
    }
    const source = require(`../../../lib/sem${sem.num}-notes-data.json`);
    assert.deepEqual(notes.map(u => u.notes).sort(), source.map(n => `/notes/semester-${sem.num}/${n.codeSlug}/${n.unitSlug}/`).sort());
    assert.ok(quizzes.length);
    for (const s of quizzes) assert.equal(s.quiz, `/notes/semester-${sem.num}/${s.code.toLowerCase()}/mcq/`);
  }
});
