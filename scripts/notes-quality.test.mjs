import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import ts from 'typescript';
const read = path => readFileSync(new URL(`../${path}`, import.meta.url),'utf8');
async function loadTS(path) {
  const {outputText} = ts.transpileModule(read(path), {compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}});
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}
for (const n of [1,2]) {
  test(`Sem ${n} CDN fallback maps every unit to its own local PDF`, async () => {
    const {localNotePdf} = await loadTS('lib/note-pdf.ts');
    for (const {pdfPath} of JSON.parse(read(`lib/sem${n}-notes-data.json`))) {
      assert.equal(localNotePdf('https://cdn.pharmacode.in'+pdfPath), pdfPath);
      assert.ok(existsSync(new URL('../public'+pdfPath,import.meta.url)));
      assert.equal(localNotePdf(pdfPath),null);
      assert.equal(localNotePdf('https://example.org'+pdfPath),null);
    }
  });
  test(`Sem ${n} quizzes have balanced keys and distinct options`, async () => {
    const sets = (await loadTS(`lib/sem${n}-mcqs.ts`))[`SEM${n}_MCQ_SETS`];
    for (const {code,items} of sets) {
      const counts=[0,0,0,0];
      for (const item of items) {
        assert.equal(new Set(item.options).size,4,item.id);
        assert.ok(item.options[item.answerIndex] && item.explanation);
        counts[item.answerIndex]++;
      }
      assert.deepEqual(counts.sort(),[3,4,4,4],code);
    }
  });
}
test('separate illustration previews are not presented as PDF page numbers',()=>{
  assert.doesNotMatch(read('components/NotesPreviewSection.tsx'),/pdfPageNumber|totalUnitPages|handwritten/i);
});
test('reader fits its container after resizing and permits panning when zoomed',()=>{
  const reader=read('components/Sem1PdfReaderClient.tsx');
  assert.ok(reader.includes('width: `${zoom * 100}%`') && reader.includes('height: "auto"'));
  assert.ok(!reader.includes('canvas.style.width') && reader.includes('touch-auto'));
});
